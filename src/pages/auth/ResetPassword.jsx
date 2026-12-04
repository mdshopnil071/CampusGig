import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '../../api/authApi';
import { getErrorMessage } from '../../api/errors';
import { FiLock, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const MIN_PASSWORD_LENGTH = 8;

export const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const resetToken = (searchParams.get('token') || '').trim();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      toast.error(`New password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      const res = await authApi.resetPassword(resetToken, newPassword);
      toast.success(res.message || 'Password reset successfully! You can now log in.');
      navigate('/login', { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'This reset link is invalid or has expired.'));
    } finally {
      setLoading(false);
    }
  };

  if (!resetToken) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-base-100 rounded-3xl border border-base-200 shadow-xl space-y-5 text-center">
        <FiAlertTriangle className="w-10 h-10 text-warning mx-auto" />
        <h2 className="text-2xl font-black text-neutral tracking-tight">Reset link missing</h2>
        <p className="text-xs text-base-content/70">
          Open the password reset link from your email, or request a new one.
        </p>
        <Link to="/forgot-password" className="btn btn-primary btn-sm rounded-xl text-white font-bold">
          Request a reset link
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-12 p-8 bg-base-100 rounded-3xl border border-base-200 shadow-xl space-y-6">
      <div className="text-center space-y-2">
        <span className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto">
          🔒
        </span>
        <h2 className="text-2xl font-black text-neutral tracking-tight">
          Set New Password
        </h2>
        <p className="text-xs text-base-content/70">
          Choose a new password for your CampusGig account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="new-password" className="block text-xs font-bold text-base-content/70 uppercase mb-1">
            New Password (min {MIN_PASSWORD_LENGTH} chars)
          </label>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
            <input
              id="new-password"
              type="password"
              required
              minLength={MIN_PASSWORD_LENGTH}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="input input-bordered w-full pl-10 rounded-xl text-xs bg-base-200/40 focus:bg-base-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="confirm-password" className="block text-xs font-bold text-base-content/70 uppercase mb-1">
            Confirm New Password
          </label>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
            <input
              id="confirm-password"
              type="password"
              required
              minLength={MIN_PASSWORD_LENGTH}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="input input-bordered w-full pl-10 rounded-xl text-xs bg-base-200/40 focus:bg-base-100"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full rounded-xl text-white font-bold gap-2 shadow-md hover:shadow-lg mt-2"
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            <>
              <FiCheckCircle /> Reset Password
            </>
          )}
        </button>
      </form>

      <div className="text-center text-xs text-base-content/70 pt-2 border-t border-base-200">
        Link expired?{' '}
        <Link to="/forgot-password" className="font-bold text-primary hover:underline">
          Request a new one
        </Link>
      </div>
    </div>
  );
};
