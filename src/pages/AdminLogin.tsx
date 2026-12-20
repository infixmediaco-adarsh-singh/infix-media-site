import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { loginAdmin } from '@/lib/api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginAdmin(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      const res = (err as { response?: { status?: number; data?: { message?: string } } }).response;
      setError(
        res?.status === 429
          ? 'Too many attempts. Try again in a few minutes.'
          : res?.data?.message || 'Login failed. Check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-midnight px-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.2),transparent_60%)]" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md rounded-3xl glass p-9"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-ink-dim hover:text-white">
          <ArrowLeft size={14} /> Back to site
        </Link>
        <div className="mt-6">
          <span className="font-display text-2xl font-bold tracking-widest text-white">
            INFIX MEDIA
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-white">Admin login</h1>
          <p className="mt-1 text-sm text-agency-body">Enquiries, stats and exports live here.</p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wider text-ink-dim">
              Email
            </label>
            <div className="relative">
              <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-dim" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@infixmedia.com"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder:text-ink-dim focus:border-violet-neon/70 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wider text-ink-dim">
              Password
            </label>
            <div className="relative">
              <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-dim" />
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder:text-ink-dim focus:border-violet-neon/70 focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200" role="alert">
              <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-electric to-violet-neon py-3.5 font-display text-sm font-bold text-white shadow-[0_10px_40px_rgba(124,58,237,0.4)] transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : 'Sign in'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
