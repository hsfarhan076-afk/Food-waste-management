import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, Lock, Mail, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { validateSignupForm } from '../utils/foodLogic';

export function SignUpPage() {
  const { registerUser } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateSignupForm({
      fullName,
      email,
      password,
      confirmPassword,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const result = registerUser(fullName, email, password);
    if (!result.ok) {
      setSubmitError(result.error || 'Could not create account.');
      return;
    }

    navigate('/dashboard');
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

        <h1 className="text-2xl font-bold text-[#0F2E1D] tracking-tight">Create Your Account</h1>
        <p className="mt-1.5 text-sm text-[#445C4E]">
          Start organizing your food inventory and tracking waste reduction progress.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {submitError && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
            >
              {submitError}
            </div>
          )}

          <div>
            <label htmlFor="signup-name" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-[#6B8275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Rivera"
                aria-invalid={Boolean(errors.fullName)}
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
            </div>
            {errors.fullName && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="signup-email" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-[#6B8275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@example.com"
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
            <label htmlFor="signup-password" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[#6B8275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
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

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="block text-sm font-semibold text-[#0F2E1D] mb-1.5"
            >
              Confirm Password
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[#6B8275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="signup-confirm-password"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                aria-invalid={Boolean(errors.confirmPassword)}
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
            </div>
            {errors.confirmPassword && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
          >
            Register
          </button>

          <p className="pt-3 border-t border-[#E2EBE5] text-center text-xs text-[#445C4E]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#15803D] hover:text-[#166534]">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
