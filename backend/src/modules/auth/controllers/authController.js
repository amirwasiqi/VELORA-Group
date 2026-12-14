import * as authService from '../services/authService.js';
import { success, created } from '../../../utils/apiResponse.js';
import config from '../../../config/index.js';

function setAuthCookies(res, accessToken, refreshToken) {
  const cookieOpts = {
    httpOnly: true,
    secure: config.cookie.secure,
    sameSite: config.cookie.sameSite,
    path: '/',
  };
  res.cookie('access_token', accessToken, { ...cookieOpts, maxAge: 15 * 60 * 1000 });
  res.cookie('refresh_token', refreshToken, { ...cookieOpts, maxAge: 7 * 24 * 60 * 60 * 1000 });
}

export async function register(req, res, next) {
  try {
    const user = await authService.register(req.body);
    return created(res, { user }, 'Registration successful');
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const meta = {
      ip: req.ip || req.headers['x-forwarded-for'],
      userAgent: req.headers['user-agent'],
    };
    const result = await authService.login(req.body, meta);
    setAuthCookies(res, result.accessToken, result.refreshToken);
    return success(res, {
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    }, 'Login successful');
  } catch (err) {
    next(err);
  }
}

export async function refresh(req, res, next) {
  try {
    const token = req.body.refreshToken || req.cookies?.refresh_token;
    const tokens = await authService.refresh(token);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);
    return success(res, tokens, 'Token refreshed');
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res, next) {
  try {
    const token = req.body.refreshToken || req.cookies?.refresh_token;
    await authService.logout(token);
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');
    return success(res, null, 'Logged out');
  } catch (err) {
    next(err);
  }
}

export async function me(req, res, next) {
  try {
    const user = await authService.getMe(req.user.id);
    return success(res, user);
  } catch (err) {
    next(err);
  }
}
