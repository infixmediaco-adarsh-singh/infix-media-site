export const config = {
  env: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '12h',
  clientUrl: process.env.CLIENT_URL || '',
  clientUrls: (process.env.CLIENT_URLS || '').split(',').map((url) => url.trim().replace(/\/$/, '')).filter(Boolean),
  cookieName: 'infix_token',
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@infixmedia.com',
    password: process.env.ADMIN_PASSWORD,
    name: process.env.ADMIN_NAME || 'Infix Admin',
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    fromName: process.env.SMTP_FROM_NAME || 'Infix Media',
  },
  agencyEmail: process.env.AGENCY_EMAIL || process.env.ADMIN_EMAIL || 'infixmedia.co@gmail.com',
};
