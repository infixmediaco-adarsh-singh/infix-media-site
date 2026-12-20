import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '';

export const api = axios.create({
  baseURL: baseURL || undefined,
  withCredentials: true,
  timeout: 20000,
});

// attach bearer token if the admin stored one (httpOnly cookie is preferred)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('infix_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// on 401, clear stale admin state
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('infix_admin_token');
    }
    return Promise.reject(error);
  }
);

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  jobTitle?: string;
  websiteOrSocial?: string;
  services: string[];
  projectType?: 'new' | 'existing';
  description: string;
  budgetRange?: string;
  startDate?: string | null;
  deadline?: string | null;
  referralSource?: string;
  contactMethod?: 'call' | 'whatsapp' | 'email';
  bestTime?: string;
  briefLink?: string;
  consent: true;
}

export async function submitEnquiry(payload: EnquiryPayload) {
  const res = await api.post('/api/enquiries', payload);
  return res.data;
}

export async function loginAdmin(email: string, password: string) {
  const res = await api.post('/api/auth/login', { email, password });
  const { token, data } = res.data;
  if (token) localStorage.setItem('infix_admin_token', token);
  return data as { id: string; email: string; name: string };
}

export async function logoutAdmin() {
  try {
    await api.post('/api/auth/logout');
  } finally {
    localStorage.removeItem('infix_admin_token');
  }
}

export interface EnquiryRecord {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  jobTitle?: string;
  websiteOrSocial?: string;
  services: string[];
  projectType?: string;
  description: string;
  budgetRange?: string;
  startDate?: string | null;
  deadline?: string | null;
  referralSource?: string;
  contactMethod?: string;
  bestTime?: string;
  briefLink?: string;
  status: 'New' | 'Contacted' | 'In Discussion' | 'Won' | 'Lost';
  notes?: { text: string; author?: string; createdAt: string }[];
  createdAt: string;
  updatedAt?: string;
}

export interface EnquiryListResponse {
  success: boolean;
  data: EnquiryRecord[];
  meta: { page: number; limit: number; total: number; pages: number };
}

export async function fetchEnquiries(params: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sort?: string;
}) {
  const res = await api.get<EnquiryListResponse>('/api/enquiries', { params });
  return res.data;
}

export async function fetchEnquiry(id: string) {
  const res = await api.get(`/api/enquiries/${id}`);
  return res.data.data as EnquiryRecord;
}

export async function updateEnquiry(
  id: string,
  body: { status?: string; note?: string }
) {
  const res = await api.patch(`/api/enquiries/${id}`, body);
  return res.data.data as EnquiryRecord;
}

export async function deleteEnquiry(id: string) {
  const res = await api.delete(`/api/enquiries/${id}`);
  return res.data;
}

export function exportCsvUrl() {
  return `${baseURL}/api/enquiries/export/csv`;
}

export interface StatsResponse {
  success: boolean;
  data: {
    total: number;
    newThisWeek: number;
    won: number;
    conversionRate: number;
    byStatus: Record<string, number>;
    daily: { date: string; count: number }[];
  };
}

export async function fetchStats() {
  const res = await api.get<StatsResponse>('/api/stats');
  return res.data.data;
}
