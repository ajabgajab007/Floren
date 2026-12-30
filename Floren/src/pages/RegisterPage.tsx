import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShoppingBag,
  Sprout,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  Check,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useStore } from '../context/StoreContext';
import { UserRole } from '../types';

export const RegisterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const initialRole: UserRole | null =
    initialRoleParam === 'buyer' || initialRoleParam === 'seller' ? initialRoleParam : null;

  const [role, setRole] = useState<UserRole | null>(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    businessName: '',
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    location: '',
    businessDescription: '',
  });

  const { register } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (initialRoleParam === 'buyer' || initialRoleParam === 'seller') {
      setRole(initialRoleParam);
    }
  }, [initialRoleParam]);

  const updateField = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;
    setError('');

    if (role === 'seller' && !form.businessName.trim()) {
      setError('Please enter your seller, farm, or nursery name.');
      return;
    }
    if (!form.name.trim()) {
      setError(
        role === 'seller'
          ? "Please enter the contact person's name."
          : 'Please enter your full name.'
      );
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!form.location.trim()) {
      setError('Please enter your city and state location.');
      return;
    }

    const res = register({
      role,
      name: form.name,
      businessName: role === 'seller' ? form.businessName : undefined,
      email: form.email,
      phone: form.phone,
      password: form.password,
      location: form.location,
      businessDescription: role === 'seller' ? form.businessDescription : undefined,
    });

    if (!res.ok) {
      setError(res.error || 'Registration failed.');
      return;
    }

    navigate(role === 'seller' ? '/seller/dashboard' : '/buyer/dashboard');
  };

  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col">
      <header className="border-b border-ivory-300/80 bg-ivory-50/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-4 sm:px-6">
          <Logo to="/" size="md" />
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden sm:inline text-charcoal-500">Already have an account?</span>
            <Link to="/login" className="font-semibold text-forest-800 hover:underline">
              Login
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-3xl">
          {!role ? (
            /* Step 1: Role Selection */
            <div className="animate-fade-in">
              <div className="text-center max-w-xl mx-auto">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
                  Create Account · Step 1 of 2
                </p>
                <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-900">
                  How would you like to use FLORÉN?
                </h1>
                <p className="mt-3 text-sm text-charcoal-500">
                  Choose the account type that matches how you participate in the flower trade.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  className="group surface-card p-8 text-left transition-all duration-200 hover:border-forest-700 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-forest-800/30"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-forest-800 transition-colors group-hover:bg-forest-800 group-hover:text-ivory-50">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-sage-600">
                    BUYER
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-charcoal-900">
                    Source Fresh Flowers
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                    Discover available flowers and connect with sellers.
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-charcoal-500">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-forest-700" />
                      Compare transparent INR prices per unit
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-forest-700" />
                      Send direct order requests to growers
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-forest-700" />
                      Track orders from pending to completed
                    </li>
                  </ul>
                  <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800">
                    Continue as Buyer
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('seller')}
                  className="group surface-card p-8 text-left transition-all duration-200 hover:border-forest-700 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-forest-800/30"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-800 text-ivory-50 transition-colors group-hover:bg-forest-700">
                    <Sprout className="h-6 w-6" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-sage-600">
                    SELLER
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-charcoal-900">
                    List Your Harvest
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                    Showcase your flowers and reach potential buyers.
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-charcoal-500">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-forest-700" />
                      Publish lots with photos, grade & quantity
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-forest-700" />
                      Update availability and pricing anytime
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-forest-700" />
                      Accept, reject & fulfill incoming orders
                    </li>
                  </ul>
                  <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800">
                    Continue as Seller
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              </div>
            </div>
          ) : (
            /* Step 2: Registration Form */
            <div className="mx-auto max-w-xl animate-fade-in">
              <button
                type="button"
                onClick={() => {
                  setRole(null);
                  setError('');
                }}
                className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-500 hover:text-forest-800 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Change account type
              </button>

              <div className="surface-card p-6 sm:p-9">
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-ivory-200">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
                      {role === 'seller' ? 'Seller Registration' : 'Buyer Registration'} · Step 2 of 2
                    </p>
                    <h1 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-charcoal-900">
                      {role === 'seller' ? 'Create your farm or nursery account' : 'Create your buyer account'}
                    </h1>
                  </div>
                  <span className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                    {role === 'seller' ? <Sprout className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {error && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-petal-200 bg-petal-50 px-4 py-3 text-sm text-petal-500">
                      <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  {role === 'seller' && (
                    <div>
                      <label htmlFor="reg-business" className="label-text">
                        Seller or Business Name *
                      </label>
                      <input
                        id="reg-business"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => updateField('businessName', e.target.value)}
                        placeholder="e.g., Green Valley Nursery"
                        className="input-field"
                        required
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="reg-name" className="label-text">
                        {role === 'seller' ? "Contact Person's Name *" : 'Full Name *'}
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder={role === 'seller' ? 'e.g., Ramesh Shetty' : 'e.g., Ananya Rao'}
                        className="input-field"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="reg-phone" className="label-text">
                        Phone Number *
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98450 00000"
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="label-text">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-location" className="label-text">
                      {role === 'seller' ? 'Business or Farm Location *' : 'Location *'}
                    </label>
                    <input
                      id="reg-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="e.g., Mangalore, Karnataka"
                      className="input-field"
                      required
                    />
                  </div>

                  {role === 'seller' && (
                    <div>
                      <label htmlFor="reg-desc" className="label-text">
                        Short Business Description (Optional)
                      </label>
                      <textarea
                        id="reg-desc"
                        rows={2}
                        value={form.businessDescription}
                        onChange={(e) => updateField('businessDescription', e.target.value)}
                        placeholder="Describe the flowers you grow and your harvest schedule..."
                        className="input-field resize-none"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="reg-password" className="label-text">
                        Password *
                      </label>
                      <div className="relative">
                        <input
                          id="reg-password"
                          type={showPassword ? 'text' : 'password'}
                          value={form.password}
                          onChange={(e) => updateField('password', e.target.value)}
                          placeholder="Min. 6 characters"
                          className="input-field pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-forest-800"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="reg-confirm" className="label-text">
                        Confirm Password *
                      </label>
                      <input
                        id="reg-confirm"
                        type={showPassword ? 'text' : 'password'}
                        value={form.confirmPassword}
                        onChange={(e) => updateField('confirmPassword', e.target.value)}
                        placeholder="Re-enter password"
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full py-3 mt-2">
                    {role === 'seller' ? 'Create Seller Account' : 'Create Buyer Account'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
