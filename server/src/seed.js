import bcrypt from 'bcryptjs';
import Admin from './models/Admin.js';
import { config } from './config/env.js';

export async function seedAdmin() {
  const existing = await Admin.countDocuments();
  if (existing > 0) return;
  const passwordHash = await bcrypt.hash(config.admin.password, 12);
  await Admin.create({ email: config.admin.email, passwordHash, name: config.admin.name });
  console.log(`[seed] admin created: ${config.admin.email}`);
}
