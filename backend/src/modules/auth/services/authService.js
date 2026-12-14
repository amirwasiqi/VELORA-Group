import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { query, withTransaction } from '../../../config/database.js';
import config from '../../../config/index.js';
import {
  UnauthorizedError,
  ValidationError,
  ConflictError,
  ForbiddenError,
} from '../../../utils/AppError.js';
import logger from '../../../utils/logger.js';
import fs from 'fs';
import path from 'path';

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function generateTokens(userId) {
  const accessToken = jwt.sign(
    { sub: userId, type: 'access' },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
  const refreshToken = jwt.sign(
    { sub: userId, type: 'refresh' },
    config.jwt.secret,
    { expiresIn: config.jwt.refreshExpiresIn }
  );
  return { accessToken, refreshToken };
}

export async function register({ email, password, first_name, last_name, organization_id }) {
  if (!email || !password || password.length < 8) {
    throw new ValidationError('Email and password (min 8 chars) are required');
  }

  const existing = await query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
  if (existing.rows[0]) {
    throw new ConflictError('Email already registered');
  }

  const password_hash = await bcrypt.hash(password, config.bcryptRounds);

  const result = await query(
    `INSERT INTO users (email, password_hash, first_name, last_name, organization_id, status, email_verified_at)
     VALUES ($1, $2, $3, $4, $5, 'active', NOW())
     RETURNING id, email, first_name, last_name, organization_id, status`,
    [email.toLowerCase(), password_hash, first_name || null, last_name || null, organization_id || null]
  );

  return result.rows[0];
}

export async function login({ email, password }, meta = {}) {
  const result = await query(
    `SELECT id, email, password_hash, first_name, last_name, status, organization_id,
            failed_login_attempts, locked_until, mfa_enabled
     FROM users WHERE email = $1`,
    [email.toLowerCase()]
  );

  const user = result.rows[0];
  if (!user) {
    throw new UnauthorizedError('Invalid email or password');
  }

  if (user.locked_until && new Date(user.locked_until) > new Date()) {
    throw new ForbiddenError('Account is temporarily locked. Try again later.');
  }

  if (user.status !== 'active') {
    throw new ForbiddenError('Account is not active');
  }

  const valid = await bcrypt.compare(password, user.password_hash || '');
  if (!valid) {
    await query(
      `UPDATE users SET failed_login_attempts = failed_login_attempts + 1,
       locked_until = CASE WHEN failed_login_attempts + 1 >= 5 THEN NOW() + INTERVAL '15 minutes' ELSE locked_until END
       WHERE id = $1`,
      [user.id]
    );
    throw new UnauthorizedError('Invalid email or password');
  }

  // Reset failed attempts
  await query(
    `UPDATE users SET failed_login_attempts = 0, locked_until = NULL, last_login_at = NOW() WHERE id = $1`,
    [user.id]
  );

  // First-login record
  await recordFirstLogin(user, meta);

  const tokens = generateTokens(user.id);
  const tokenHash = hashToken(tokens.refreshToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at, user_agent, ip_address)
     VALUES ($1, $2, $3, $4, $5)`,
    [user.id, tokenHash, expiresAt, meta.userAgent || null, meta.ip || null]
  );

  // Load roles
  const rolesRes = await query(
    `SELECT r.slug, r.name FROM user_roles ur JOIN roles r ON r.id = ur.role_id WHERE ur.user_id = $1`,
    [user.id]
  );

  return {
    user: {
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      organization_id: user.organization_id,
      mfa_enabled: user.mfa_enabled,
      roles: rolesRes.rows,
    },
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  };
}

async function recordFirstLogin(user, meta) {
  try {
    const existing = await query(
      'SELECT id FROM first_login_records WHERE user_id = $1',
      [user.id]
    );
    if (existing.rows[0]) return;

    await query(
      `INSERT INTO first_login_records (user_id, email, full_name, account_type, ip_address, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (user_id) DO NOTHING`,
      [
        user.id,
        user.email,
        [user.first_name, user.last_name].filter(Boolean).join(' ') || null,
        'internal',
        meta.ip || null,
        meta.userAgent || null,
      ]
    );

    // Also write protected file record (as required by master prompt)
    const dir = path.resolve(config.firstLoginRecordsPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const record = {
      user_id: user.id,
      email: user.email,
      full_name: [user.first_name, user.last_name].filter(Boolean).join(' '),
      recorded_at: new Date().toISOString(),
    };
    fs.writeFileSync(
      path.join(dir, `${user.id}.json`),
      JSON.stringify(record, null, 2)
    );
  } catch (err) {
    logger.warn('First-login record failed', { error: err.message });
  }
}

export async function refresh(refreshToken) {
  if (!refreshToken) throw new UnauthorizedError('Refresh token required');

  let payload;
  try {
    payload = jwt.verify(refreshToken, config.jwt.secret);
  } catch {
    throw new UnauthorizedError('Invalid refresh token');
  }

  if (payload.type !== 'refresh') throw new UnauthorizedError('Invalid token type');

  const tokenHash = hashToken(refreshToken);
  const stored = await query(
    `SELECT id, user_id, expires_at, revoked_at FROM refresh_tokens
     WHERE token_hash = $1`,
    [tokenHash]
  );

  const row = stored.rows[0];
  if (!row || row.revoked_at || new Date(row.expires_at) < new Date()) {
    throw new UnauthorizedError('Refresh token expired or revoked');
  }

  // Rotate: revoke old, issue new
  await query('UPDATE refresh_tokens SET revoked_at = NOW() WHERE id = $1', [row.id]);

  const tokens = generateTokens(row.user_id);
  const newHash = hashToken(tokens.refreshToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)`,
    [row.user_id, newHash, expiresAt]
  );

  return tokens;
}

export async function logout(refreshToken) {
  if (!refreshToken) return;
  const tokenHash = hashToken(refreshToken);
  await query(
    `UPDATE refresh_tokens SET revoked_at = NOW() WHERE token_hash = $1 AND revoked_at IS NULL`,
    [tokenHash]
  );
}

export async function getMe(userId) {
  const result = await query(
    `SELECT id, email, first_name, last_name, phone, status, organization_id, mfa_enabled, last_login_at, created_at
     FROM users WHERE id = $1`,
    [userId]
  );
  if (!result.rows[0]) throw new UnauthorizedError('User not found');

  const rolesRes = await query(
    `SELECT r.slug, r.name FROM user_roles ur JOIN roles r ON r.id = ur.role_id WHERE ur.user_id = $1`,
    [userId]
  );

  return { ...result.rows[0], roles: rolesRes.rows };
}
