import { Router } from 'express';
import {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
  exportCsv,
} from '../controllers/enquiryController.js';
import { login, logout, me } from '../controllers/authController.js';
import { getStats } from '../controllers/statsController.js';
import { protect } from '../middleware/auth.js';
import { enquiryLimiter, loginLimiter } from '../middleware/rateLimiters.js';

const router = Router();

// ── Auth ──
router.post('/auth/login', loginLimiter, login);
router.post('/auth/logout', logout);
router.get('/auth/me', protect, me);

// ── Enquiries (public create, admin rest) ──
router.post('/enquiries', enquiryLimiter, createEnquiry);
router.get('/enquiries', protect, getEnquiries);
router.get('/enquiries/export/csv', protect, exportCsv);
router.get('/enquiries/:id', protect, getEnquiryById);
router.patch('/enquiries/:id', protect, updateEnquiry);
router.delete('/enquiries/:id', protect, deleteEnquiry);

// ── Stats ──
router.get('/stats', protect, getStats);

export default router;
