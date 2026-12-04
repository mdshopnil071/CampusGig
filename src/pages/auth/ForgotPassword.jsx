import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../../api/authApi';
import { getErrorMessage } from '../../api/errors';
import { FiMail, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    try {
      setLoading(true);
      await authApi.forgotPassword(trimmed);
      setSentTo(trimmed);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not send the reset link. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 p-8 bg-base-100 rounded-3xl border border-base-200 shadow-xl space-y-6">
      <div className="text-center space-y-2">
        <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-2xl mx-auto border border-amber-200">
          🔑
        </span>
        <h2 className="text-2xl font-black text-neutral tracking-tight">
          Forgot Password
        </h2>
        <p className="text-xs text-base-content/70">
          Enter the email you signed up with and we'll send you a link to reset your password.
        </p>
      </div>

      {sentTo ? (
        <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3 text-center" role="status">
          <FiCheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
          <p className="text-sm font-bold text-emerald-900">Check your inbox</p>
          <p className="text-xs text-emerald-800 leading-relaxed">
            If an account exists for <span className="font-semibold break-all">{sentTo}</span>, a reset
            link is on its way. It works once and expires in 15 minutes. Check your spam folder if you
            don't see it.
          </p>
          <button
            type="button"
            onClick={() => setSentTo('')}
            className="btn btn-ghost btn-xs text-emerald-800 hover:bg-emerald-100"
          >
            Use a different email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="forgot-email" className="block text-xs font-bold text-base-content/70 uppercase mb-1">
              Registered Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
              <input
                id="forgot-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu"
                className="input input-bordered w-full pl-10 rounded-xl text-xs bg-base-200/40 focus:bg-base-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full rounded-xl text-white font-bold gap-2 shadow-md hover:shadow-lg"
          >
            {loading ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              <>
                Send Reset Link <FiArrowRight />
              </>
            )}
          </button>
        </form>
      )}

      <div className="text-center text-xs text-base-content/70 pt-2 border-t border-base-200">
        Remembered your password?{' '}
        <Link to="/login" className="font-bold text-primary hover:underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
};
