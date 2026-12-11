import React, { useState } from 'react';
import { CheckCircle2, Clock, HeartHandshake, MapPin, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOD_CATEGORIES, FoodCategory } from '../types/food';
import { addDaysToDate, formatDisplayDate, validateDonationForm } from '../utils/foodLogic';
import { FoodImage } from '../components/FoodImage';

export function DonationPage() {
  const { donations, currentUser, createDonationListing, claimOrCompleteDonation } = useApp();

  const [tab, setTab] = useState<'available' | 'completed'>('available');
  const [foodName, setFoodName] = useState('');
  const [category, setCategory] = useState<FoodCategory>('Produce');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [expiryDate, setExpiryDate] = useState(addDaysToDate(new Date(), 3));
  const [pickupWindow, setPickupWindow] = useState('Today, 4:00 PM – 6:30 PM');
  const [donorName, setDonorName] = useState(currentUser?.fullName || '');
  const [recipientOrg, setRecipientOrg] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [claimOrgName, setClaimOrgName] = useState('');

  const availableDonations = donations.filter((d) => d.status === 'available');
  const completedDonations = donations.filter((d) => d.status === 'completed');
  const visibleListings = tab === 'available' ? availableDonations : completedDonations;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateDonationForm({
      foodName,
      category,
      quantity,
      location,
      expiryDate,
      pickupWindow,
      donorName,
      recipientOrg,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage(null);
      return;
    }

    const created = createDonationListing({
      foodName,
      category,
      quantity,
      location,
      expiryDate,
      pickupWindow,
      donorName,
      recipientOrg,
    });

    setErrors({});
    setSuccessMessage(
      `Donation offer for "${created.foodName}" (${created.quantity}) is now listed for pickup at ${created.location}.`,
    );
    setFoodName('');
    setQuantity('');
    setLocation('');
    setRecipientOrg('');
    setTab('available');
  };

  const handleConfirmClaim = (donationId: string, itemTitle: string) => {
    const org = claimOrgName.trim() || 'Community Food Partner';
    claimOrCompleteDonation(donationId, org);
    setClaimingId(null);
    setClaimOrgName('');
    setSuccessMessage(`Donation of "${itemTitle}" confirmed for ${org} and logged in Waste Reports.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2EBE5]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight">
            Food Donation
          </h1>
          <p className="mt-1.5 text-sm text-[#445C4E]">
            Share wholesome surplus food with nearby shelters, food banks, and community kitchens.
          </p>
        </div>
        <a
          href="#donation-request-form"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <HeartHandshake className="w-4 h-4" aria-hidden="true" />
          <span>Donate Food</span>
        </a>
      </div>

      {successMessage && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl bg-[#EFF6F1] border border-[#B8D9C3] text-sm text-[#0F2E1D]"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="text-xs font-semibold text-[#15803D] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Split: Listings + Request Form */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Available & Completed Donations */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div role="tablist" aria-label="Donation Listings View" className="inline-flex gap-1.5 p-1 bg-white border border-[#E2EBE5] rounded-lg">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'available'}
                onClick={() => setTab('available')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'available'
                    ? 'bg-[#15803D] text-white'
                    : 'text-[#445C4E] hover:text-[#0F2E1D]'
                }`}
              >
                Available for Donation ({availableDonations.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'completed'}
                onClick={() => setTab('completed')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'completed'
                    ? 'bg-[#15803D] text-white'
                    : 'text-[#445C4E] hover:text-[#0F2E1D]'
                }`}
              >
                Completed ({completedDonations.length})
              </button>
            </div>
          </div>

          {visibleListings.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#E2EBE5] p-10 text-center text-sm text-[#445C4E]">
              No donations in this list yet. Use the form on the right to submit a food donation.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleListings.map((listing) => (
                <article
                  key={listing.id}
                  className="bg-white rounded-xl border border-[#E2EBE5] overflow-hidden flex flex-col sm:flex-row"
                >
                  <div className="sm:w-44 h-44 sm:h-auto shrink-0 bg-[#EFF6F1]">
                    <FoodImage
                      src={listing.imageUrl}
                      alt={listing.foodName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="text-base font-bold text-[#0F2E1D]">{listing.foodName}</h2>
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-md border whitespace-nowrap shrink-0 ${
                            listing.status === 'completed'
                              ? 'bg-[#F0FAF3] text-[#166534] border-emerald-200'
                              : 'bg-[#EFF6F1] text-[#0F2E1D] border-[#CFE0D5]'
                          }`}
                        >
                          {listing.status === 'completed' ? 'Completed' : 'Ready for Pickup'}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#546E5F]">
                        {listing.category} · Quantity: <strong className="text-[#0F2E1D]">{listing.quantity}</strong> ·
                        Best before{' '}
                        <span className="font-mono tabular-nums">
                          {formatDisplayDate(listing.expiryDate)}
                        </span>
                      </p>

                      <div className="mt-3 space-y-1.5 text-xs text-[#445C4E]">
                        <p className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
                          <span>{listing.location}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
                          <span>{listing.pickupWindow}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
                          <span>
                            Donor: {listing.donorName}
                            {listing.recipientOrg ? ` · Claimed by ${listing.recipientOrg}` : ''}
                          </span>
                        </p>
                      </div>
                    </div>

                    {listing.status === 'available' && (
                      <div className="pt-3 border-t border-[#EDF3EF]">
                        {claimingId === listing.id ? (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={claimOrgName}
                              onChange={(e) => setClaimOrgName(e.target.value)}
                              placeholder="Recipient pantry or volunteer name"
                              aria-label="Recipient pantry or volunteer name"
                              className="flex-1 px-3 py-1.5 text-xs bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D]"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleConfirmClaim(listing.id, listing.foodName)}
                                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg cursor-pointer whitespace-nowrap"
                              >
                                Confirm Pickup
                              </button>
                              <button
                                type="button"
                                onClick={() => setClaimingId(null)}
                                className="px-2.5 py-1.5 text-xs font-medium text-[#546E5F] hover:text-[#0F2E1D] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setClaimingId(listing.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
                          >
                            <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Donate / Complete Pickup</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Right: Donation Request Form */}
        <aside id="donation-request-form" className="lg:col-span-5 bg-white rounded-xl border border-[#E2EBE5] p-6">
          <h2 className="text-lg font-bold text-[#0F2E1D]">Donation Request Form</h2>
          <p className="mt-1 text-xs text-[#445C4E]">
            Post surplus food for pickup or submit a community transfer request.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="don-food-name" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                Food Name <span className="text-red-600">*</span>
              </label>
              <input
                id="don-food-name"
                type="text"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                placeholder="e.g., Surplus Whole Wheat Bread"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.foodName && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.foodName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="don-category" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                  Category <span className="text-red-600">*</span>
                </label>
                <select
                  id="don-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as FoodCategory)}
                  className="w-full px-3 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                >
                  {FOOD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="don-quantity" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                  Quantity <span className="text-red-600">*</span>
                </label>
                <input
                  id="don-quantity"
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 5 kg, 8 loaves"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                />
                {errors.quantity && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.quantity}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="don-location" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                Pickup Location <span className="text-red-600">*</span>
              </label>
              <input
                id="don-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Street address or community pantry name"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.location && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.location}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="don-expiry" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                  Best Before Date <span className="text-red-600">*</span>
                </label>
                <input
                  id="don-expiry"
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm font-mono bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                />
                {errors.expiryDate && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.expiryDate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="don-window" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                  Pickup Window <span className="text-red-600">*</span>
                </label>
                <input
                  id="don-window"
                  type="text"
                  value={pickupWindow}
                  onChange={(e) => setPickupWindow(e.target.value)}
                  placeholder="e.g., Today 3 PM - 6 PM"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                />
                {errors.pickupWindow && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.pickupWindow}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="don-donor" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                Donor Name / Organization <span className="text-red-600">*</span>
              </label>
              <input
                id="don-donor"
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Your name, household, or store"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.donorName && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.donorName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="don-recipient" className="block text-xs font-semibold text-[#0F2E1D] mb-1">
                Preferred Recipient (Optional)
              </label>
              <input
                id="don-recipient"
                type="text"
                value={recipientOrg}
                onChange={(e) => setRecipientOrg(e.target.value)}
                placeholder="e.g., Riverfront Community Kitchen"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
            >
              Submit Donation Request
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
