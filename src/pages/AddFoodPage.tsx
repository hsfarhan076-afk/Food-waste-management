import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOD_CATEGORIES, FoodCategory } from '../types/food';
import { APP_IMAGES, getDefaultImageForCategory } from '../data/seedData';
import {
  addDaysToDate,
  formatDisplayDate,
  formatISODate,
  getExpiryLabel,
  getExpiryStatus,
  validateFoodForm,
} from '../utils/foodLogic';
import { FoodImage } from '../components/FoodImage';
import { StatusBadge } from '../components/StatusBadge';

const PRESET_PHOTOS = [
  { label: 'Leafy Greens', url: APP_IMAGES.greens },
  { label: 'Bakery & Bread', url: APP_IMAGES.bread },
  { label: 'Milk & Dairy', url: APP_IMAGES.dairy },
  { label: 'Fruit & Produce', url: APP_IMAGES.berries },
];

export function AddFoodPage() {
  const { addFoodItem } = useApp();
  const todayISO = formatISODate(new Date());

  const [name, setName] = useState('');
  const [category, setCategory] = useState<FoodCategory>('Produce');
  const [quantity, setQuantity] = useState('');
  const [purchaseDate, setPurchaseDate] = useState(todayISO);
  const [expiryDate, setExpiryDate] = useState(addDaysToDate(new Date(), 5));
  const [storageLocation, setStorageLocation] = useState('Refrigerator');
  const [imageUrl, setImageUrl] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedItemName, setSavedItemName] = useState<string | null>(null);

  const previewImage = imageUrl || getDefaultImageForCategory(category);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, image: 'Please select a valid image file (JPG, PNG, WebP).' }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: 'Image must be smaller than 5 MB.' }));
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.image;
      return next;
    });
    setUploadedFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateFoodForm({
      name,
      category,
      quantity,
      purchaseDate,
      expiryDate,
      storageLocation,
      imageUrl,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSavedItemName(null);
      return;
    }

    const created = addFoodItem({
      name,
      category,
      quantity,
      purchaseDate,
      expiryDate,
      storageLocation,
      imageUrl: previewImage,
    });

    setSavedItemName(created.name);
    setErrors({});
    setName('');
    setQuantity('');
    setPurchaseDate(todayISO);
    setExpiryDate(addDaysToDate(new Date(), 5));
    setImageUrl('');
    setUploadedFileName('');
  };

  const previewStatus = expiryDate ? getExpiryStatus(expiryDate) : 'fresh';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="pb-8 border-b border-[#E2EBE5]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight">
          Add Food Item
        </h1>
        <p className="mt-1.5 text-sm text-[#445C4E]">
          Log newly purchased groceries or kitchen stock with purchase and expiry dates so you never
          miss a freshness window.
        </p>
      </div>

      {savedItemName && (
        <div
          role="status"
          className="mt-6 p-4 rounded-xl bg-[#EFF6F1] border border-[#B8D9C3] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 text-sm text-[#0F2E1D]">
            <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
            <span>
              <strong>{savedItemName}</strong> has been saved to your food inventory.
            </span>
          </div>
          <Link
            to="/inventory"
            className="text-sm font-semibold text-[#15803D] hover:text-[#166534] whitespace-nowrap"
          >
            View in Inventory
          </Link>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white rounded-xl border border-[#E2EBE5] p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label htmlFor="food-name" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Food Name <span className="text-red-600">*</span>
              </label>
              <input
                id="food-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Fresh Strawberries, Organic Whole Milk"
                aria-invalid={Boolean(errors.name)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="food-category" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Category <span className="text-red-600">*</span>
              </label>
              <select
                id="food-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as FoodCategory)}
                aria-invalid={Boolean(errors.category)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] focus:outline-none focus:border-[#15803D] focus:bg-white"
              >
                {FOOD_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="food-quantity" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Quantity <span className="text-red-600">*</span>
              </label>
              <input
                id="food-quantity"
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 2 packs, 500 g, 1 L"
                aria-invalid={Boolean(errors.quantity)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.quantity && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.quantity}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="purchase-date" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Purchase Date <span className="text-red-600">*</span>
              </label>
              <input
                id="purchase-date"
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                aria-invalid={Boolean(errors.purchaseDate)}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.purchaseDate && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.purchaseDate}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="expiry-date" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Expiry Date <span className="text-red-600">*</span>
              </label>
              <input
                id="expiry-date"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                aria-invalid={Boolean(errors.expiryDate)}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.expiryDate && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.expiryDate}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="storage-location" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Storage Location
              </label>
              <input
                id="storage-location"
                type="text"
                value={storageLocation}
                onChange={(e) => setStorageLocation(e.target.value)}
                placeholder="e.g., Crisper Drawer, Pantry Shelf, Freezer"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
            </div>

            {/* Image Upload */}
            <div className="sm:col-span-2">
              <label htmlFor="food-image-upload" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Upload Food Image
              </label>
              <div className="rounded-lg border border-dashed border-[#B4CFBE] bg-[#F7FAF8] p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-sm text-[#445C4E]">
                    <Upload className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                    <span>
                      {uploadedFileName
                        ? `Selected: ${uploadedFileName}`
                        : 'Choose a photo from your device (JPG, PNG, WebP)'}
                    </span>
                  </div>
                  <label
                    htmlFor="food-image-upload"
                    className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-[#0F2E1D] bg-white hover:bg-[#EFF6F1] border border-[#CFE0D5] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Browse Image
                  </label>
                  <input
                    id="food-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </div>

                {/* Quick sample photo selector */}
                <div className="mt-4 pt-3 border-t border-[#E2EBE5]">
                  <p className="text-xs text-[#546E5F] mb-2">Or select a quick catalog photo:</p>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_PHOTOS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setImageUrl(preset.url);
                          setUploadedFileName('');
                        }}
                        className={`px-3 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          imageUrl === preset.url
                            ? 'bg-[#15803D] text-white border-[#15803D]'
                            : 'bg-white text-[#2A4235] border-[#CFE0D5] hover:bg-[#EFF6F1]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              {errors.image && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.image}
                </p>
              )}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Save Food
            </button>
            <Link
              to="/inventory"
              className="px-5 py-2.5 text-sm font-semibold text-[#2A4235] hover:text-[#0F2E1D] rounded-lg"
            >
              Cancel
            </Link>
          </div>
        </form>

        {/* Live Card Preview */}
        <aside className="lg:col-span-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#445C4E]">Live Inventory Card Preview</h2>
          <div className="bg-white rounded-xl border border-[#E2EBE5] overflow-hidden">
            <div className="aspect-[4/3] bg-[#EFF6F1]">
              <FoodImage
                src={previewImage}
                alt={name || 'Food item preview'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-[#0F2E1D]">
                  {name.trim() || 'Your Food Item Name'}
                </h3>
                <StatusBadge
                  status={previewStatus}
                  label={expiryDate ? getExpiryLabel(expiryDate) : 'Fresh'}
                />
              </div>
              <p className="mt-1.5 text-xs text-[#546E5F]">
                {category}
                {storageLocation ? ` · ${storageLocation}` : ''}
              </p>

              <dl className="mt-4 pt-3 border-t border-[#EDF3EF] grid grid-cols-3 gap-2 text-xs">
                <div>
                  <dt className="text-[#6B8275]">Quantity</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F2E1D]">
                    {quantity.trim() || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B8275]">Purchase</dt>
                  <dd className="mt-0.5 font-mono text-[#2A4235] tabular-nums">
                    {formatDisplayDate(purchaseDate)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B8275]">Expiry</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#0F2E1D] tabular-nums">
                    {formatDisplayDate(expiryDate)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
