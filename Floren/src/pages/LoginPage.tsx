import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, ArrowLeft, Info } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useStore } from '../context/StoreContext';

export const LoginPage: React.FC = () => {
  const { login, showToast } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showForgotInfo, setShowForgotInfo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }
    const res = login(email, password);
    if (!res.ok || !res.user) {
      setError(res.error || 'Unable to log in. Please check your credentials.');
      return;
    }
    navigate(res.user.role === 'seller' ? '/seller/dashboard' : '/buyer/dashboard');
  };

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password123');
    setError('');
    showToast('Demo credentials filled. Click Login to continue.', 'info');
  };

  return (
    <div className="min-h-screen bg-ivory-100 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Botanical Panel */}
      <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-forest-900 flex-col justify-between p-10 text-ivory-50">
        <img
          src="/images/white-roses.jpg"
          alt="Fresh ivory white roses in wholesale greenhouse buckets"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-900/70 to-forest-900/60" />

        <div className="relative">
          <Logo variant="light" to="/" size="md" />
        </div>

        <div className="relative max-w-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-200">
            Floriculture Trade Portal
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug">
            Direct connections between growers and flower buyers.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-sage-100/85">
            Access live wholesale availability, manage farm listings, and track orders from
            inquiry to completion in one unified workspace.
          </p>
        </div>

        <p className="relative text-xs text-sage-300/80">
          © {new Date().getFullYear()} FLORÉN Marketplace · College Innovation Prototype
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between mb-8">
            <div className="lg:hidden">
              <Logo to="/" size="sm" />
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-500 hover:text-forest-800 transition-colors ml-auto lg:ml-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
          </div>

          <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
            Sign in to FLORÉN
          </h1>
          <p className="mt-2 text-sm text-charcoal-500">
            Enter your email and password to access your buyer or seller dashboard.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-petal-200 bg-petal-50 px-4 py-3 text-sm text-petal-500">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="label-text">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotInfo((v) => !v)}
                  className="text-xs font-medium text-forest-700 hover:text-forest-900"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-forest-800 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            {showForgotInfo && (
              <div className="flex items-start gap-2.5 rounded-xl border border-sage-200 bg-sage-50 px-4 py-3 text-xs leading-relaxed text-forest-800">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-forest-700" />
                <span>
                  This college prototype stores accounts locally in your browser. Please use one of
                  the demo accounts below (password: <strong>password123</strong>) or create a new
                  account.
                </span>
              </div>
            )}

            <button type="submit" className="btn-primary w-full py-3">
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-charcoal-500">
            New to FLORÉN?{' '}
            <Link to="/register" className="font-semibold text-forest-800 hover:underline">
              Create an account
            </Link>
          </p>

          {/* Subtle prototype demo access helper */}
          <div className="mt-8 rounded-xl border border-ivory-300 bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
              Prototype Demo Accounts
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => fillDemo('ananya@kamatflorals.in')}
                className="rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-left hover:border-sage-300 hover:bg-sage-50 transition-colors"
              >
                <span className="block text-xs font-semibold text-forest-800">Buyer Demo</span>
                <span className="block truncate text-[11px] text-charcoal-500">
                  ananya@kamatflorals.in
                </span>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('ramesh@greenvalleynursery.in')}
                className="rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-left hover:border-sage-300 hover:bg-sage-50 transition-colors"
              >
                <span className="block text-xs font-semibold text-forest-800">Seller Demo</span>
                <span className="block truncate text-[11px] text-charcoal-500">
                  ramesh@greenvalleynursery.in
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
