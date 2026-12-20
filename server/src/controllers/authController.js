import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import { asyncHandler, HttpError } from '../utils/asyncHandler.js';
import { loginSchema } from '../validators/enquiryValidators.js';
import { zodErrors } from '../utils/zodErrors.js';
import { signToken } from '../utils/jwt.js';
import { config } from '../config/env.js';

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new HttpError(400, 'Validation failed', zodErrors(parsed.error));
  }

  const { email, password } = parsed.data;
  const admin = await Admin.findOne({ email });
  if (!admin) throw new HttpError(401, 'Invalid email or password');

  const match = await bcrypt.compare(password, admin.passwordHash);
  if (!match) throw new HttpError(401, 'Invalid email or password');

  const token = signToken({ id: admin._id.toString(), email: admin.email });

  res
    .cookie(config.cookieName, token, {
      httpOnly: true,
      secure: config.env === 'production',
      sameSite: config.env === 'production' ? 'none' : 'lax',
      maxAge: 12 * 60 * 60 * 1000,
    })
    .json({ success: true, token, data: { id: admin._id, email: admin.email, name: admin.name } });
});

// POST /api/auth/logout
export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie(config.cookieName).json({ success: true, message: 'Logged out' });
});

// GET /api/auth/me
export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.admin });
});
