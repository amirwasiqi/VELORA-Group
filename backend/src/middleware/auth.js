import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import { query } from '../config/database.js';
import { UnauthorizedError, ForbiddenError } from '../utils/AppError.js';

export function authenticate(required = true) {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      let token = null;

      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.slice(7);
      } else if (req.cookies?.access_token) {
        token = req.cookies.access_token;
      }

      if (!token) {
        if (required) {
          throw new UnauthorizedError('Authentication required');
        }
        return next();
      }

      const payload = jwt.verify(token, config.jwt.secret);
      const result = await query(
        `SELECT id, email, first_name, last_name, status, organization_id, mfa_enabled
         FROM users WHERE id = $1`,
        [payload.sub]
      );

      if (!result.rows[0] || result.rows[0].status !== 'active') {
        throw new UnauthorizedError('User not found or inactive');
      }

      req.user = result.rows[0];
      req.tokenPayload = payload;
      next();
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return next(new UnauthorizedError('Token expired'));
      }
      if (err.name === 'JsonWebTokenError') {
        return next(new UnauthorizedError('Invalid token'));
      }
      next(err);
    }
  };
}

export function requireRoles(...allowedSlugs) {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        throw new UnauthorizedError('Authentication required');
      }

      const result = await query(
        `SELECT r.slug
         FROM user_roles ur
         JOIN roles r ON r.id = ur.role_id
         WHERE ur.user_id = $1`,
        [req.user.id]
      );

      const userRoles = result.rows.map((r) => r.slug);
      const hasRole = allowedSlugs.some((slug) => userRoles.includes(slug));

      if (!hasRole && !userRoles.includes('super-admin') && !userRoles.includes('company-admin')) {
        throw new ForbiddenError('Insufficient permissions');
      }

      req.userRoles = userRoles;
      next();
    } catch (err) {
      next(err);
    }
  };
}

export function optionalAuth(req, res, next) {
  return authenticate(false)(req, res, next);
}
