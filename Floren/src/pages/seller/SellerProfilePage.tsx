import React, { useState } from 'react';
import { Store, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { useStore } from '../../context/StoreContext';

export const SellerProfilePage: React.FC = () => {
  const { currentUser, updateProfile } = useStore();
  if (!currentUser) return null;

  const [form, setForm] = useState({
    businessName: currentUser.businessName || '',
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
    location: currentUser.location,
    businessDescription: currentUser.businessDescription || '',
  });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    if (
      !form.businessName.trim() ||
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.location.trim()
    ) {
      setError('Business name, contact person, email, phone, and location are required.');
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
      pageTitle="Seller Profile"
      pageSubtitle="Your farm and nursery details are displayed to buyers alongside your flower listings."
    >
      <div className="max-w-2xl animate-fade-in">
        <div className="surface-card p-6 sm:p-8">
          <div className="flex items-center gap-4 pb-6 border-b border-ivory-200">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-800 text-ivory-50">
              <Store className="h-7 w-7" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                {currentUser.businessName || currentUser.name}
              </h2>
              <span className="mt-1 inline-flex items-center rounded-full bg-forest-50 border border-forest-200 px-2.5 py-0.5 text-xs font-medium text-forest-800">
                Seller Account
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
                <span>Seller profile updated across your listings.</span>
              </div>
            )}

            <div>
              <label htmlFor="seller-business" className="label-text">
                Business or Farm Name
              </label>
              <input
                id="seller-business"
                type="text"
                value={form.businessName}
                onChange={(e) => {
                  setForm((p) => ({ ...p, businessName: e.target.value }));
                  setSaved(false);
                }}
                className="input-field"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="seller-contact" className="label-text">
                  Contact Person
                </label>
                <input
                  id="seller-contact"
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
                <label htmlFor="seller-phone" className="label-text">
                  Phone Number
                </label>
                <input
                  id="seller-phone"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="seller-email" className="label-text">
                  Email Address
                </label>
                <input
                  id="seller-email"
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
                <label htmlFor="seller-location" className="label-text">
                  Location
                </label>
                <input
                  id="seller-location"
                  type="text"
                  value={form.location}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, location: e.target.value }));
                    setSaved(false);
                  }}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label htmlFor="seller-desc" className="label-text">
                Description of the Business
              </label>
              <textarea
                id="seller-desc"
                rows={4}
                value={form.businessDescription}
                onChange={(e) => {
                  setForm((p) => ({ ...p, businessDescription: e.target.value }));
                  setSaved(false);
                }}
                placeholder="Tell buyers about your farm, cultivation methods, specialties, and typical harvest timings..."
                className="input-field resize-none"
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
