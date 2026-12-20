import { verifyToken } from '../utils/jwt.js';
import { config } from '../config/env.js';
import { HttpError } from '../utils/asyncHandler.js';

function extractToken(req) {
  const header = req.headers.authorization;
  if (header?.startsWith('Bearer ')) return header.slice(7);
  if (req.cookies?.[config.cookieName]) return req.cookies[config.cookieName];
  return null;
}

export function protect(req, _res, next) {
  const token = extractToken(req);
  if (!token) return next(new HttpError(401, 'Not authorized, no token'));
  try {
    const decoded = verifyToken(token);
    req.admin = { id: decoded.id, email: decoded.email };
    next();
  } catch {
    next(new HttpError(401, 'Not authorized, token invalid or expired'));
  }
}
