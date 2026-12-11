import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MailCheck } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });

    setBusy(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }

    // Keep the response generic so this page does not reveal whether an
    // address is registered with the admin account.
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white p-4 gap-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 bg-gray-900 p-6 rounded-2xl">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">Account recovery</p>
          <h1 className="text-xl font-bold">Reset your password</h1>
          <p className="text-sm leading-6 text-gray-400">
            Enter the email for your admin account and we’ll send you a secure reset link.
          </p>
        </div>

        <label className="sr-only" htmlFor="recovery-email">Email</label>
        <input
          id="recovery-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-gray-800 outline-none focus:ring-2 focus:ring-purple-400"
        />

        {error && <p className="text-red-400 text-sm" role="alert">{error}</p>}
        {sent && (
          <p className="text-emerald-300 text-sm leading-6" role="status">
            If an account uses that email, a reset link is on its way. Check your inbox and spam folder.
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg bg-brand-purple font-bold disabled:opacity-50"
        >
          {sent ? <MailCheck size={17} aria-hidden="true" /> : null}
          {busy ? 'Sending…' : sent ? 'Send another link' : 'Send reset link'}
        </button>
      </form>

      <Link
        to="/admin/login"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        Back to admin login
      </Link>
    </div>
  );
};

export default ForgotPasswordPage;
