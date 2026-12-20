import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Inbox, CalendarPlus, TrendingUp, Download, Search, LogOut, X, Phone, Mail,
  MessageCircle, Loader2, Trash2, StickyNote, ArrowLeft,
} from 'lucide-react';
import {
  fetchEnquiries, fetchStats, updateEnquiry, deleteEnquiry, exportCsvUrl, logoutAdmin,
  type EnquiryRecord, type StatsResponse,
} from '@/lib/api';

const STATUSES = ['New', 'Contacted', 'In Discussion', 'Won', 'Lost'] as const;

const STATUS_STYLES: Record<string, string> = {
  New: 'bg-violet-electric/20 text-violet-soft border-violet-neon/40',
  Contacted: 'bg-sky-400/15 text-sky-300 border-sky-400/40',
  'In Discussion': 'bg-amber-400/15 text-amber-300 border-amber-400/40',
  Won: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/40',
  Lost: 'bg-red-400/15 text-red-300 border-red-400/40',
};

function Sparkline({ data }: { data: { date: string; count: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <div className="flex h-16 items-end gap-1">
      {data.length === 0 && <span className="text-xs text-ink-dim">No enquiries in the last 30 days.</span>}
      {data.slice(-30).map((d) => (
        <div
          key={d.date}
          title={`${d.date}: ${d.count}`}
          className="w-2 flex-1 rounded-t bg-gradient-to-t from-violet-electric to-violet-neon"
          style={{ height: `${(d.count / max) * 100}%`, minHeight: 3 }}
        />
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [stats, setStats] = useState<StatsResponse['data'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortKey, setSortKey] = useState<'createdAt' | 'name' | 'budgetRange'>('createdAt');
  const [sortAsc, setSortAsc] = useState(false);
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [note, setNote] = useState('');
  const navigate = useNavigate();

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [list, s] = await Promise.all([
        fetchEnquiries({ status: statusFilter, search, limit: 100 }),
        fetchStats(),
      ]);
      setEnquiries(list.data);
      setStats(s);
    } catch (err) {
      const status = (err as { response?: { status?: number } }).response?.status;
      if (status === 401) {
        navigate('/admin');
        return;
      }
      setError('Could not load enquiries. Is the API server running?');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, navigate]);

  useEffect(() => {
    const id = window.setTimeout(load, search ? 350 : 0);
    return () => window.clearTimeout(id);
  }, [load, search]);

  const sorted = useMemo(() => {
    const arr = [...enquiries];
    arr.sort((a, b) => {
      const va = String(a[sortKey] ?? '');
      const vb = String(b[sortKey] ?? '');
      return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
    });
    return arr;
  }, [enquiries, sortKey, sortAsc]);

  const changeStatus = async (record: EnquiryRecord, status: string) => {
    try {
      const updated = await updateEnquiry(record._id, { status });
      setEnquiries((prev) => prev.map((e) => (e._id === updated._id ? updated : e)));
      if (selected?._id === updated._id) setSelected(updated);
    } catch {
      setError('Could not update status.');
    }
  };

  const addNote = async () => {
    if (!selected || note.trim().length < 2) return;
    try {
      const updated = await updateEnquiry(selected._id, { note: note.trim() });
      setSelected(updated);
      setNote('');
    } catch {
      setError('Could not add note.');
    }
  };

  const remove = async (id: string) => {
    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((e) => e._id !== id));
      setSelected(null);
    } catch {
      setError('Could not delete enquiry.');
    }
  };

  const doLogout = async () => {
    await logoutAdmin();
    navigate('/admin');
  };

  const sortBy = (key: typeof sortKey) => {
    if (sortKey === key) setSortAsc((a) => !a);
    else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  return (
    <div className="min-h-screen bg-midnight px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-display text-xl font-bold tracking-widest text-white">
              INFIX Admin
            </span>
            <p className="text-sm text-ink-dim">Enquiries at a glance</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={exportCsvUrl()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-agency-body transition-colors hover:border-violet-neon/50 hover:text-white"
            >
              <Download size={15} /> Export CSV
            </a>
            <button
              onClick={doLogout}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-agency-body transition-colors hover:border-red-400/50 hover:text-red-300"
            >
              <LogOut size={15} /> Log out
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Inbox, label: 'Total enquiries', value: stats?.total ?? '—' },
            { icon: CalendarPlus, label: 'New this week', value: stats?.newThisWeek ?? '—' },
            { icon: TrendingUp, label: 'Conversion rate', value: stats ? `${stats.conversionRate}%` : '—' },
            { icon: MessageCircle, label: 'Won deals', value: stats?.won ?? '—' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl glass p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-dim">{label}</span>
                <Icon size={16} className="text-violet-soft" />
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-white">{value}</div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="mt-6 rounded-2xl glass p-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">
            Enquiries — last 30 days
          </h2>
          <div className="mt-4">
            <Sparkline data={stats?.daily ?? []} />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:max-w-xs">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-dim" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, company…"
              className="w-full rounded-full border border-white/15 bg-white/[0.04] py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-ink-dim focus:border-violet-neon/70 focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-full border border-white/15 bg-midnight-card px-4 py-2.5 text-sm text-white focus:border-violet-neon/70 focus:outline-none"
          >
            <option value="all">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="mt-4 overflow-x-auto rounded-2xl glass">
          {loading ? (
            <div className="flex items-center justify-center gap-3 py-16 text-agency-body">
              <Loader2 size={18} className="animate-spin" /> Loading enquiries…
            </div>
          ) : sorted.length === 0 ? (
            <div className="py-16 text-center text-sm text-ink-dim">
              No enquiries match. New ones from the site form will appear here.
            </div>
          ) : (
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-ink-dim">
                  {[
                    ['Name', 'name'],
                    ['Email', null],
                    ['Phone', null],
                    ['Company', null],
                    ['Services', null],
                    ['Budget', 'budgetRange'],
                    ['Date', 'createdAt'],
                    ['Status', null],
                  ].map(([label, key]) => (
                    <th key={label as string} className="px-4 py-3 font-semibold">
                      {key ? (
                        <button onClick={() => sortBy(key as typeof sortKey)} className="hover:text-white">
                          {label} {sortKey === key ? (sortAsc ? '↑' : '↓') : ''}
                        </button>
                      ) : (
                        label
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((e) => (
                  <tr
                    key={e._id}
                    onClick={() => setSelected(e)}
                    className="cursor-pointer border-b border-white/5 transition-colors hover:bg-white/[0.04]"
                  >
                    <td className="px-4 py-3 font-semibold text-white">{e.name}</td>
                    <td className="px-4 py-3 text-agency-body">{e.email}</td>
                    <td className="px-4 py-3 text-agency-body">{e.phone}</td>
                    <td className="px-4 py-3 text-agency-body">{e.company || '—'}</td>
                    <td className="px-4 py-3 text-agency-body">{e.services.slice(0, 2).join(', ')}{e.services.length > 2 ? ` +${e.services.length - 2}` : ''}</td>
                    <td className="px-4 py-3 text-agency-body">{e.budgetRange || '—'}</td>
                    <td className="px-4 py-3 text-agency-body">
                      {new Date(e.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${STATUS_STYLES[e.status]}`}>
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Detail drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[80] bg-midnight/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 h-full w-full max-w-lg overflow-y-auto border-l border-white/10 bg-midnight-soft p-7"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Enquiry details"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">{selected.name}</h2>
                  <p className="text-sm text-ink-dim">
                    {selected.company || 'Independent'} · {new Date(selected.createdAt).toLocaleString('en-IN')}
                  </p>
                </div>
                <button onClick={() => setSelected(null)} aria-label="Close" className="text-ink-dim hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={`tel:${selected.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:border-violet-neon/60"
                >
                  <Phone size={13} /> Call
                </a>
                <a
                  href={`https://wa.me/${selected.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:border-[#25D366]/60"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
                <a
                  href={`mailto:${selected.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:border-violet-neon/60"
                >
                  <Mail size={13} /> Email
                </a>
              </div>

              <div className="mt-6">
                <label className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wider text-ink-dim">
                  Status
                </label>
                <select
                  value={selected.status}
                  onChange={(e) => changeStatus(selected, e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-midnight-card px-4 py-3 text-sm text-white focus:border-violet-neon/70 focus:outline-none"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <dl className="mt-6 space-y-3 text-sm">
                {[
                  ['Email', selected.email],
                  ['Phone', selected.phone],
                  ['Services', selected.services.join(', ')],
                  ['Project type', selected.projectType === 'existing' ? 'Existing brand' : 'New project'],
                  ['Budget', selected.budgetRange || '—'],
                  ['Start date', selected.startDate ? new Date(selected.startDate).toLocaleDateString('en-IN') : '—'],
                  ['Deadline', selected.deadline ? new Date(selected.deadline).toLocaleDateString('en-IN') : '—'],
                  ['Contact via', selected.contactMethod],
                  ['Best time', selected.bestTime || '—'],
                  ['Referral', selected.referralSource || '—'],
                  ['Website', selected.websiteOrSocial || '—'],
                  ['Brief link', selected.briefLink || '—'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[120px_1fr] gap-3">
                    <dt className="text-xs uppercase tracking-wider text-ink-dim">{k}</dt>
                    <dd className="break-words text-agency-body">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-ink-dim">
                  Project description
                </h3>
                <p className="mt-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-agency-body">
                  {selected.description}
                </p>
              </div>

              {/* Notes */}
              <div className="mt-6">
                <h3 className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-ink-dim">
                  <StickyNote size={13} /> Internal notes
                </h3>
                <div className="mt-3 space-y-2">
                  {(selected.notes ?? []).map((n, i) => (
                    <div key={i} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-agency-body">
                      {n.text}
                      <div className="mt-1 text-[11px] text-ink-dim">
                        {n.author} · {new Date(n.createdAt).toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))}
                  {(selected.notes ?? []).length === 0 && (
                    <p className="text-xs text-ink-dim">No notes yet.</p>
                  )}
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add an internal note…"
                    className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-ink-dim focus:border-violet-neon/70 focus:outline-none"
                  />
                  <button
                    onClick={addNote}
                    className="rounded-xl bg-gradient-to-r from-violet-electric to-violet-neon px-4 text-sm font-semibold text-white"
                  >
                    Add
                  </button>
                </div>
              </div>

              <button
                onClick={() => remove(selected._id)}
                className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-red-300/80 hover:text-red-300"
              >
                <Trash2 size={13} /> Delete this enquiry
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto mt-10 max-w-7xl">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs text-ink-dim hover:text-white"
        >
          <ArrowLeft size={13} /> Back to website
        </button>
      </div>
    </div>
  );
}
