import React, { useState } from 'react';
import { User as UserIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { useStore } from '../../context/StoreContext';

export const BuyerProfilePage: React.FC = () => {
  const { currentUser, updateProfile } = useStore();
  if (!currentUser) return null;

  const [form, setForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
    location: currentUser.location,
  });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.location.trim()) {
      setError('All fields are required.');
      return;
    }
    const res = updateProfile(form);
    if (!res.ok) {
      setError(res.error || 'Failed to update profile.');
      return;
    }
    setSaved(true);
  };

  return (
    <AppShell
      pageTitle="Buyer Profile"
      pageSubtitle="Keep your contact details and location up to date for smooth order coordination."
    >
      <div className="max-w-2xl animate-fade-in">
        <div className="surface-card p-6 sm:p-8">
          <div className="flex items-center gap-4 pb-6 border-b border-ivory-200">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-100 text-forest-800">
              <UserIcon className="h-7 w-7" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                {currentUser.name}
              </h2>
              <span className="mt-1 inline-flex items-center rounded-full bg-forest-50 border border-forest-200 px-2.5 py-0.5 text-xs font-medium text-forest-800">
                Buyer Account
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-petal-200 bg-petal-50 px-4 py-3 text-sm text-petal-500">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            {saved && (
              <div className="flex items-start gap-2.5 rounded-xl border border-forest-200 bg-forest-50 px-4 py-3 text-sm text-forest-800">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>Profile details saved successfully.</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="buyer-name" className="label-text">
                  Full Name
                </label>
                <input
                  id="buyer-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, name: e.target.value }));
                    setSaved(false);
                  }}
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="buyer-phone" className="label-text">
                  Phone Number
                </label>
                <input
                  id="buyer-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, phone: e.target.value }));
                    setSaved(false);
                  }}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label htmlFor="buyer-email" className="label-text">
                Email Address
              </label>
              <input
                id="buyer-email"
                type="email"
                value={form.email}
                onChange={(e) => {
                  setForm((p) => ({ ...p, email: e.target.value }));
                  setSaved(false);
                }}
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="buyer-location" className="label-text">
                Location
              </label>
              <input
                id="buyer-location"
                type="text"
                value={form.location}
                onChange={(e) => {
                  setForm((p) => ({ ...p, location: e.target.value }));
                  setSaved(false);
                }}
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Account Type</label>
              <input
                type="text"
                value="Buyer"
                disabled
                className="input-field"
              />
            </div>

            <div className="pt-2">
              <button type="submit" className="btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppShell>
  );
};
