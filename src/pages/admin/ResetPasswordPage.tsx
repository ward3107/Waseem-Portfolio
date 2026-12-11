import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [recoveryReady, setRecoveryReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const cameFromRecovery =
      params.has('code') ||
      params.get('type') === 'recovery' ||
      hashParams.get('type') === 'recovery';

    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (active && event === 'PASSWORD_RECOVERY') setRecoveryReady(true);
    });

    // Supabase can process the link before this route mounts, so also check
    // for a recovery URL and the session already established by the client.
    if (cameFromRecovery) {
      supabase.auth.getSession().then(({ data }) => {
        if (active && data.session) setRecoveryReady(true);
      });
    }

    const recoveryError = params.get('error_description') || hashParams.get('error_description');
    if (recoveryError) setError(recoveryError);

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Choose a password with at least 8 characters.');
      return;
    }
    if (!recoveryReady) {
      setError('Open this page from the reset link in your email. If the link expired, request a new one.');
      return;
    }

    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setBusy(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }
    setComplete(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white p-4 gap-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 bg-gray-900 p-6 rounded-2xl">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">Account recovery</p>
          <h1 className="text-xl font-bold">Choose a new password</h1>
          <p className="text-sm leading-6 text-gray-400">
            Use at least 8 characters, then enter it again to confirm.
          </p>
        </div>

        {!complete ? (
          <>
            <label className="sr-only" htmlFor="new-password">New password</label>
            <input
              id="new-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="New password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-gray-800 outline-none focus:ring-2 focus:ring-purple-400"
            />
            <label className="sr-only" htmlFor="confirm-password">Confirm new password</label>
            <input
              id="confirm-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-gray-800 outline-none focus:ring-2 focus:ring-purple-400"
            />
            {error && <p className="text-red-400 text-sm leading-6" role="alert">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full py-2 rounded-lg bg-brand-purple font-bold disabled:opacity-50"
            >
              {busy ? 'Saving…' : 'Save new password'}
            </button>
          </>
        ) : (
          <div className="space-y-4" role="status">
            <p className="flex items-center gap-2 text-sm text-emerald-300">
              <CheckCircle2 size={18} aria-hidden="true" />
              Your password has been updated.
            </p>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="w-full py-2 rounded-lg bg-brand-purple font-bold"
            >
              Continue to admin
            </button>
          </div>
        )}
      </form>

      {!complete && (
        <Link
          to="/admin/forgot-password"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Request a fresh reset link
        </Link>
      )}
    </div>
  );
};

export default ResetPasswordPage;
