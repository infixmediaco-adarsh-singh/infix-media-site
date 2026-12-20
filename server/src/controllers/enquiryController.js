import Enquiry from '../models/Enquiry.js';
import { asyncHandler, HttpError } from '../utils/asyncHandler.js';
import { enquirySchema, updateEnquirySchema } from '../validators/enquiryValidators.js';
import { zodErrors } from '../utils/zodErrors.js';
import { sendEnquiryEmails } from '../services/mailer.js';

// POST /api/enquiries — public
export const createEnquiry = asyncHandler(async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    throw new HttpError(400, 'Validation failed', zodErrors(parsed.error));
  }

  const data = parsed.data;
  const enquiry = await Enquiry.create({
    ...data,
    startDate: data.startDate ? new Date(data.startDate) : null,
    deadline: data.deadline ? new Date(data.deadline) : null,
  });

  // fire-and-forget: never block the response on SMTP
  sendEnquiryEmails(enquiry).catch((err) => console.error('[mail] failed:', err.message));

  res.status(201).json({
    success: true,
    message: 'Enquiry received. Our team will reach out within 24 hours.',
    data: { id: enquiry._id },
  });
});

// GET /api/enquiries — admin only
export const getEnquiries = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
  const { status, search, sort } = req.query;

  const filter = {};
  if (status && status !== 'all') filter.status = status;
  if (search) {
    const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: rx }, { email: rx }, { company: rx }, { phone: rx }];
  }

  const sortMap = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    name: { name: 1 },
    budget: { budgetRange: 1 },
  };
  const sortOpt = sortMap[sort] || sortMap.newest;

  const [items, total] = await Promise.all([
    Enquiry.find(filter)
      .sort(sortOpt)
      .skip((page - 1) * limit)
      .limit(limit)
      .select('-notes'),
    Enquiry.countDocuments(filter),
  ]);

  res.json({ success: true, data: items, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
});

// GET /api/enquiries/:id — admin only
export const getEnquiryById = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) throw new HttpError(404, 'Enquiry not found');
  res.json({ success: true, data: enquiry });
});

// PATCH /api/enquiries/:id — admin only (status + notes)
export const updateEnquiry = asyncHandler(async (req, res) => {
  const parsed = updateEnquirySchema.safeParse(req.body);
  if (!parsed.success) {
    throw new HttpError(400, 'Validation failed', zodErrors(parsed.error));
  }

  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) throw new HttpError(404, 'Enquiry not found');

  const { status, note } = parsed.data;
  if (status) enquiry.status = status;
  if (note) enquiry.notes.unshift({ text: note, author: req.admin?.email || 'Admin' });

  await enquiry.save();
  res.json({ success: true, data: enquiry });
});

// DELETE /api/enquiries/:id — admin only
export const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) throw new HttpError(404, 'Enquiry not found');
  res.json({ success: true, message: 'Enquiry deleted' });
});

// GET /api/enquiries/export/csv — admin only
export const exportCsv = asyncHandler(async (_req, res) => {
  const enquiries = await Enquiry.find({}).sort({ createdAt: -1 }).lean();

  const headers = [
    'id', 'name', 'email', 'phone', 'company', 'jobTitle', 'websiteOrSocial',
    'services', 'projectType', 'description', 'budgetRange', 'startDate', 'deadline',
    'referralSource', 'contactMethod', 'bestTime', 'briefLink', 'status', 'notesCount', 'createdAt',
  ];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;

  const rows = enquiries.map((e) =>
    [
      e._id, e.name, e.email, e.phone, e.company, e.jobTitle, e.websiteOrSocial,
      (e.services || []).join(' | '), e.projectType, e.description, e.budgetRange,
      e.startDate ? new Date(e.startDate).toISOString().slice(0, 10) : '',
      e.deadline ? new Date(e.deadline).toISOString().slice(0, 10) : '',
      e.referralSource, e.contactMethod, e.bestTime, e.briefLink, e.status,
      e.notes?.length || 0, new Date(e.createdAt).toISOString(),
    ].map(esc).join(',')
  );

  const csv = [headers.join(','), ...rows].join('\r\n');
  const date = new Date().toISOString().slice(0, 10);

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="infix-enquiries-${date}.csv"`);
  res.send('\ufeff' + csv);
});
