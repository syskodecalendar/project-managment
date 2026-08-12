import React, { useState } from 'react';
import { Building2, Database, LockKeyhole, Mail } from 'lucide-react';
import { authService } from '../../services/authService';

interface LoginScreenProps {
  onLoggedIn: () => Promise<void> | void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoggedIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await authService.login(email.trim(), password);
      await onLoggedIn();
    } catch (err: any) {
      setError(err?.message || 'Login failed. Check your email and password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center p-5">
      <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/80 p-7 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 border border-blue-500/20 mb-5">
          <Building2 className="h-6 w-6 text-blue-400" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Syskode Project Hub</h1>
        <p className="mt-1 text-sm text-zinc-400">Sign in with your Syskode account to access the live shared database.</p>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-900/60 bg-emerald-950/25 px-3 py-2 text-xs text-emerald-300">
          <Database className="h-4 w-4" />
          Supabase PostgreSQL + secure authenticated session
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-zinc-300">Email</span>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@syskode.com"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-zinc-300">Password</span>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </label>

          {error && <div className="rounded-xl border border-rose-900 bg-rose-950/30 p-3 text-xs text-rose-300">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign in to Dashboard'}
          </button>
        </form>

        <p className="mt-5 text-[11px] leading-relaxed text-zinc-500">
          User accounts are created in Supabase Authentication. Roles are controlled from the profiles table and cannot be escalated from the browser.
        </p>
      </div>
    </div>
  );
};
