import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Leaf, Lock, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { validateLoginForm } from '../utils/foodLogic';

export function LoginPage() {
  const { loginUser, loginDemoUser } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState<string | null>(null);

  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const validationErrors = validateLoginForm({ email, password });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const result = loginUser(email, password);
    if (!result.ok) {
      setAuthError(result.error || 'Unable to sign in.');
      return;
    }
    navigate('/dashboard');
  };

  const handleDemoLogin = () => {
    loginDemoUser();
    navigate('/dashboard');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setResetStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setResetStatus({
      type: 'success',
      text: `Password reset instructions have been prepared for ${resetEmail.trim()}.`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-md mx-auto bg-white rounded-xl border border-[#E2EBE5] p-8">
        <div className="flex items-center gap-2.5 mb-6">
          <span className="w-9 h-9 rounded-lg bg-[#15803D] text-white flex items-center justify-center">
            <Leaf className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold text-[#0F2E1D]">FreshGuard</span>
        </div>

        <h1 className="text-2xl font-bold text-[#0F2E1D] tracking-tight">
          {showForgot ? 'Reset Your Password' : 'Sign In to Your Account'}
        </h1>
        <p className="mt-1.5 text-sm text-[#445C4E]">
          {showForgot
            ? 'Enter the email associated with your account to request a reset link.'
            : 'Access your food inventory, expiry notifications, and donation records.'}
        </p>

        {showForgot ? (
          <form onSubmit={handleForgotSubmit} noValidate className="mt-6 space-y-4">
            {resetStatus && (
              <div
                role={resetStatus.type === 'error' ? 'alert' : 'status'}
                className={`p-3.5 rounded-lg border text-xs font-medium flex items-start gap-2 ${
                  resetStatus.type === 'success'
                    ? 'bg-[#EFF6F1] border-[#B8D9C3] text-[#0F2E1D]'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {resetStatus.type === 'success' && (
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{resetStatus.text}</span>
              </div>
            )}

            <div>
              <label htmlFor="reset-email" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
            >
              Send Reset Instructions
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForgot(false);
                setResetStatus(null);
              }}
              className="w-full py-2 text-xs font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer"
            >
              Back to Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {authError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
              >
                {authError}
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-[#6B8275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@freshguard.org"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                />
              </div>
              {errors.email && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="block text-sm font-semibold text-[#0F2E1D]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgot(true)}
                  className="text-xs font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-[#6B8275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                />
              </div>
              {errors.password && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
            >
              Login
            </button>

            <div className="pt-4 border-t border-[#E2EBE5] space-y-3">
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full py-2.5 px-4 text-xs font-semibold text-[#0F2E1D] bg-[#EFF6F1] hover:bg-[#DFEEE4] border border-[#CFE0D5] rounded-lg transition-colors cursor-pointer"
              >
                Continue with Demo Account (claire@freshguard.org)
              </button>

              <p className="text-center text-xs text-[#445C4E]">
                New to FreshGuard?{' '}
                <Link to="/signup" className="font-semibold text-[#15803D] hover:text-[#166534]">
                  Create an account
                </Link>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
