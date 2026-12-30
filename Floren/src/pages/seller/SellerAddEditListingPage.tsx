import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Upload,
  X,
  AlertCircle,
  Image as ImageIcon,
} from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { useStore } from '../../context/StoreContext';
import {
  DELIVERY_OPTIONS,
  DeliveryOption,
  FLOWER_CATEGORIES,
  FlowerCategory,
  ListingStatus,
  QUALITY_GRADES,
  QualityGrade,
  SELLING_UNITS,
  SellingUnit,
} from '../../types';
import { toRelativeDateOffset } from '../../utils/format';

const QUICK_SAMPLE_PHOTOS = [
  { label: 'Jasmine', src: '/images/jasmine.jpg' },
  { label: 'Marigold', src: '/images/marigold.jpg' },
  { label: 'Red Roses', src: '/images/red-roses.jpg' },
  { label: 'Orchids', src: '/images/orchids.jpg' },
  { label: 'Chrysanthemums', src: '/images/chrysanthemums.jpg' },
  { label: 'Gerbera', src: '/images/gerbera.jpg' },
  { label: 'Tuberose', src: '/images/tuberose.jpg' },
  { label: 'White Roses', src: '/images/white-roses.jpg' },
];

export const SellerAddEditListingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);

  const { currentUser, listings, createListing, updateListing, showToast } = useStore();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const existingListing = isEditing
    ? listings.find((l) => l.id === id && l.sellerId === currentUser?.id)
    : undefined;

  const defaultCityState = (currentUser?.location || '').split(',').map((s) => s.trim());

  const [form, setForm] = useState({
    name: '',
    category: 'Roses' as FlowerCategory,
    variety: '',
    description: '',
    price: '',
    unit: 'bunch' as SellingUnit,
    availableQuantity: '',
    minOrderQuantity: '1',
    harvestDate: toRelativeDateOffset(0),
    availableUntil: toRelativeDateOffset(5),
    grade: 'Grade A' as QualityGrade,
    city: defaultCityState[0] || '',
    state: defaultCityState[1] || '',
    deliveryOption: 'Delivery & Pickup' as DeliveryOption,
  });

  const [images, setImages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEditing && existingListing) {
      setForm({
        name: existingListing.name,
        category: existingListing.category,
        variety: existingListing.variety,
        description: existingListing.description,
        price: String(existingListing.price),
        unit: existingListing.unit,
        availableQuantity: String(existingListing.availableQuantity),
        minOrderQuantity: String(existingListing.minOrderQuantity),
        harvestDate: existingListing.harvestDate,
        availableUntil: existingListing.availableUntil,
        grade: existingListing.grade,
        city: existingListing.city,
        state: existingListing.state,
        deliveryOption: existingListing.deliveryOption,
      });
      setImages(existingListing.images);
    }
  }, [isEditing, existingListing?.id]);

  if (!currentUser) return null;

  if (isEditing && !existingListing) {
    return (
      <AppShell pageTitle="Edit Listing">
        <div className="surface-card py-16 px-6 text-center">
          <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
            Listing not found
          </h2>
          <p className="mt-2 text-sm text-charcoal-500">
            This listing does not exist or belongs to another seller account.
          </p>
          <Link to="/seller/listings" className="btn-primary mt-6">
            Back to My Listings
          </Link>
        </div>
      </AppShell>
    );
  }

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    files.slice(0, 5 - images.length).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        showToast('Please select valid image files (JPG, PNG, WebP).', 'error');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        showToast(`${file.name} is larger than 2 MB. Please choose a smaller image.`, 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setImages((prev) => (prev.length >= 5 ? prev : [...prev, dataUrl]));
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const toggleSamplePhoto = (src: string) => {
    setImages((prev) =>
      prev.includes(src) ? prev.filter((item) => item !== src) : prev.length < 5 ? [...prev, src] : prev
    );
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Flower name is required.';
    if (!form.variety.trim()) next.variety = 'Variety or cultivar is required.';
    if (!form.description.trim()) next.description = 'Please add a short lot description.';

    const price = Number(form.price);
    if (!Number.isFinite(price) || price <= 0) next.price = 'Enter a valid INR price above 0.';

    const qty = Number(form.availableQuantity);
    if (!Number.isFinite(qty) || qty < 0) next.availableQuantity = 'Enter a valid quantity.';

    const minQty = Number(form.minOrderQuantity);
    if (!Number.isFinite(minQty) || minQty <= 0)
      next.minOrderQuantity = 'Minimum order must be at least 1.';
    else if (Number.isFinite(qty) && qty > 0 && minQty > qty)
      next.minOrderQuantity = 'Minimum order cannot exceed available quantity.';

    if (!form.harvestDate) next.harvestDate = 'Harvest date is required.';
    if (!form.availableUntil) next.availableUntil = 'Availability end date is required.';
    else if (form.harvestDate && form.availableUntil < form.harvestDate)
      next.availableUntil = 'End date must be on or after the harvest date.';

    if (!form.city.trim()) next.city = 'City or district is required.';
    if (!form.state.trim()) next.state = 'State is required.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitListing = (targetStatus: ListingStatus) => {
    if (!validate()) {
      showToast('Please correct the highlighted fields.', 'error');
      return;
    }

    const payload = {
      name: form.name,
      category: form.category,
      variety: form.variety,
      description: form.description,
      images: images.length > 0 ? images : ['/images/hero-flowers.jpg'],
      price: Number(form.price),
      unit: form.unit,
      availableQuantity: Number(form.availableQuantity),
      minOrderQuantity: Number(form.minOrderQuantity),
      harvestDate: form.harvestDate,
      availableUntil: form.availableUntil,
      grade: form.grade,
      city: form.city,
      state: form.state,
      deliveryOption: form.deliveryOption,
      status:
        targetStatus === 'active' && Number(form.availableQuantity) === 0
          ? 'sold_out'
          : targetStatus,
    };

    if (isEditing && existingListing) {
      const res = updateListing(existingListing.id, payload);
      if (res.ok) navigate('/seller/listings');
    } else {
      const res = createListing(payload);
      if (res.ok) navigate('/seller/listings');
    }
  };

  return (
    <AppShell
      pageTitle={isEditing ? `Edit ${existingListing?.name}` : 'Add New Flowers'}
      pageSubtitle={
        isEditing
          ? 'Updates appear immediately across your inventory and the buyer marketplace.'
          : 'Publish a wholesale flower lot with transparent INR pricing and live quantity.'
      }
    >
      <div className="max-w-4xl space-y-6 animate-fade-in">
        <Link
          to="/seller/listings"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-500 hover:text-forest-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Listings
        </Link>

        {/* Flower Information */}
        <section className="surface-card p-6 sm:p-7 space-y-5">
          <h2 className="font-serif text-xl font-semibold text-charcoal-900 pb-3 border-b border-ivory-200">
            Flower Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="flr-name" className="label-text">
                Flower Name *
              </label>
              <input
                id="flr-name"
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g., Jasmine, Red Roses, Marigold"
                className={`input-field ${errors.name ? 'border-petal-400' : ''}`}
              />
              {errors.name && (
                <p className="mt-1 flex items-center gap-1 text-xs text-petal-500">
                  <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="flr-cat" className="label-text">
                Flower Category *
              </label>
              <select
                id="flr-cat"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value as FlowerCategory)}
                className="input-field"
              >
                {FLOWER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="flr-variety" className="label-text">
              Flower Variety *
            </label>
            <input
              id="flr-variety"
              type="text"
              value={form.variety}
              onChange={(e) => updateField('variety', e.target.value)}
              placeholder="e.g., Mysore Mallige, Taj Mahal (60 cm), African Saffron"
              className={`input-field ${errors.variety ? 'border-petal-400' : ''}`}
            />
            {errors.variety && (
              <p className="mt-1 flex items-center gap-1 text-xs text-petal-500">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.variety}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="flr-desc" className="label-text">
              Description *
            </label>
            <textarea
              id="flr-desc"
              rows={3}
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Share harvest freshness, stem length, packaging style (crates, baskets, kraft sleeves), and ideal wholesale use..."
              className={`input-field resize-none ${errors.description ? 'border-petal-400' : ''}`}
            />
            {errors.description && (
              <p className="mt-1 flex items-center gap-1 text-xs text-petal-500">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.description}
              </p>
            )}
          </div>

          {/* Photo Upload + Preview */}
          <div className="space-y-3">
            <label className="label-text">Upload Flower Photographs (Up to 5)</label>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl border border-ivory-300 bg-sage-50 group"
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute right-1.5 top-1.5 rounded-full bg-forest-950/75 p-1 text-white hover:bg-petal-500 transition-colors"
                    aria-label="Remove photograph"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  {idx === 0 && (
                    <span className="absolute bottom-1.5 left-1.5 rounded bg-forest-900/80 px-1.5 py-0.5 text-[10px] font-medium text-ivory-50">
                      Cover
                    </span>
                  )}
                </div>
              ))}

              {images.length < 5 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-sage-300 bg-sage-50/60 text-forest-800 transition-colors hover:border-forest-600 hover:bg-sage-50"
                >
                  <Upload className="h-5 w-5" />
                  <span className="text-[11px] font-medium">Upload Photo</span>
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Helpful sample gallery picker for easy prototype demonstration */}
            <div className="rounded-xl border border-ivory-200 bg-ivory-50 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-500 mb-2">
                <ImageIcon className="h-3.5 w-3.5" />
                Or quick-select a demo flower photograph
              </p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap">
                {QUICK_SAMPLE_PHOTOS.map((sample) => {
                  const selected = images.includes(sample.src);
                  return (
                    <button
                      key={sample.src}
                      type="button"
                      onClick={() => toggleSamplePhoto(sample.src)}
                      className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                        selected
                          ? 'border-forest-700 bg-forest-50 text-forest-900 font-medium'
                          : 'border-ivory-300 bg-white text-charcoal-700 hover:border-sage-400'
                      }`}
                    >
                      <img
                        src={sample.src}
                        alt=""
                        className="h-5 w-5 rounded object-cover"
                      />
                      {sample.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Information */}
        <section className="surface-card p-6 sm:p-7 space-y-5">
          <h2 className="font-serif text-xl font-semibold text-charcoal-900 pb-3 border-b border-ivory-200">
            Pricing Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="flr-price" className="label-text">
                Price (₹) *
              </label>
              <input
                id="flr-price"
                type="number"
                min="1"
                step="any"
                value={form.price}
                onChange={(e) => updateField('price', e.target.value)}
                placeholder="e.g., 350"
                className={`input-field tabular ${errors.price ? 'border-petal-400' : ''}`}
              />
              {errors.price && (
                <p className="mt-1 flex items-center gap-1 text-xs text-petal-500">
                  <AlertCircle className="h-3.5 w-3.5" /> {errors.price}
                </p>
              )}
            </div>

            <div>
              <label className="label-text">Currency</label>
              <input type="text" value="INR (₹)" disabled className="input-field" />
            </div>

            <div>
              <label htmlFor="flr-unit" className="label-text">
                Selling Unit *
              </label>
              <select
                id="flr-unit"
                value={form.unit}
                onChange={(e) => updateField('unit', e.target.value as SellingUnit)}
                className="input-field"
              >
                {SELLING_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Availability Information */}
        <section className="surface-card p-6 sm:p-7 space-y-5">
          <h2 className="font-serif text-xl font-semibold text-charcoal-900 pb-3 border-b border-ivory-200">
            Availability Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="flr-qty" className="label-text">
                Available Quantity ({form.unit}) *
              </label>
              <input
                id="flr-qty"
                type="number"
                min="0"
                value={form.availableQuantity}
                onChange={(e) => updateField('availableQuantity', e.target.value)}
                placeholder="e.g., 40"
                className={`input-field tabular ${errors.availableQuantity ? 'border-petal-400' : ''}`}
              />
              {errors.availableQuantity && (
                <p className="mt-1 flex items-center gap-1 text-xs text-petal-500">
                  <AlertCircle className="h-3.5 w-3.5" /> {errors.availableQuantity}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="flr-min-qty" className="label-text">
                Minimum Order ({form.unit}) *
              </label>
              <input
                id="flr-min-qty"
                type="number"
                min="1"
                value={form.minOrderQuantity}
                onChange={(e) => updateField('minOrderQuantity', e.target.value)}
                placeholder="e.g., 5"
                className={`input-field tabular ${errors.minOrderQuantity ? 'border-petal-400' : ''}`}
              />
              {errors.minOrderQuantity && (
                <p className="mt-1 flex items-center gap-1 text-xs text-petal-500">
                  <AlertCircle className="h-3.5 w-3.5" /> {errors.minOrderQuantity}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="flr-grade" className="label-text">
                Quality or Grade *
              </label>
              <select
                id="flr-grade"
                value={form.grade}
                onChange={(e) => updateField('grade', e.target.value as QualityGrade)}
                className="input-field"
              >
                {QUALITY_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="flr-harvest" className="label-text">
                Harvest Date *
              </label>
              <input
                id="flr-harvest"
                type="date"
                value={form.harvestDate}
                onChange={(e) => updateField('harvestDate', e.target.value)}
                className={`input-field ${errors.harvestDate ? 'border-petal-400' : ''}`}
              />
              {errors.harvestDate && (
                <p className="mt-1 text-xs text-petal-500">{errors.harvestDate}</p>
              )}
            </div>

            <div>
              <label htmlFor="flr-until" className="label-text">
                Available Until *
              </label>
              <input
                id="flr-until"
                type="date"
                value={form.availableUntil}
                onChange={(e) => updateField('availableUntil', e.target.value)}
                className={`input-field ${errors.availableUntil ? 'border-petal-400' : ''}`}
              />
              {errors.availableUntil && (
                <p className="mt-1 text-xs text-petal-500">{errors.availableUntil}</p>
              )}
            </div>
          </div>
        </section>

        {/* Location & Delivery */}
        <section className="surface-card p-6 sm:p-7 space-y-5">
          <h2 className="font-serif text-xl font-semibold text-charcoal-900 pb-3 border-b border-ivory-200">
            Location and Delivery
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="flr-city" className="label-text">
                District or City *
              </label>
              <input
                id="flr-city"
                type="text"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="e.g., Mangalore"
                className={`input-field ${errors.city ? 'border-petal-400' : ''}`}
              />
              {errors.city && (
                <p className="mt-1 text-xs text-petal-500">{errors.city}</p>
              )}
            </div>

            <div>
              <label htmlFor="flr-state" className="label-text">
                State *
              </label>
              <input
                id="flr-state"
                type="text"
                value={form.state}
                onChange={(e) => updateField('state', e.target.value)}
                placeholder="e.g., Karnataka"
                className={`input-field ${errors.state ? 'border-petal-400' : ''}`}
              />
              {errors.state && (
                <p className="mt-1 text-xs text-petal-500">{errors.state}</p>
              )}
            </div>

            <div>
              <label htmlFor="flr-delivery" className="label-text">
                Delivery Option *
              </label>
              <select
                id="flr-delivery"
                value={form.deliveryOption}
                onChange={(e) => updateField('deliveryOption', e.target.value as DeliveryOption)}
                className="input-field"
              >
                {DELIVERY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 sm:gap-3 pt-2">
          <Link to="/seller/listings" className="btn-secondary w-full sm:w-auto">
            Cancel
          </Link>
          <button
            type="button"
            onClick={() => submitListing('draft')}
            className="btn-subtle w-full sm:w-auto py-2.5 px-5"
          >
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => submitListing('active')}
            className="btn-primary w-full sm:w-auto py-2.5 px-6"
          >
            {isEditing ? 'Save & Publish Changes' : 'Publish Listing'}
          </button>
        </div>
      </div>
    </AppShell>
  );
};
