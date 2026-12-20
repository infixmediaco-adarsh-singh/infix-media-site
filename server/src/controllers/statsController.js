import Enquiry from '../models/Enquiry.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// GET /api/stats — admin only
export const getStats = asyncHandler(async (_req, res) => {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [total, newThisWeek, won, statusCounts, daily] = await Promise.all([
    Enquiry.countDocuments({}),
    Enquiry.countDocuments({ createdAt: { $gte: weekAgo } }),
    Enquiry.countDocuments({ status: 'Won' }),
    Enquiry.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Enquiry.aggregate([
      { $match: { createdAt: { $gte: monthAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
  ]);

  const conversion = total > 0 ? Math.round((won / total) * 1000) / 10 : 0;

  res.json({
    success: true,
    data: {
      total,
      newThisWeek,
      won,
      conversionRate: conversion,
      byStatus: statusCounts.reduce((acc, s) => ({ ...acc, [s._id]: s.count }), {}),
      daily: daily.map((d) => ({ date: d._id, count: d.count })),
    },
  });
});
