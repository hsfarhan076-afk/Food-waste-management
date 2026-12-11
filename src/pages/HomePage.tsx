import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, HeartHandshake, PackageCheck, Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { APP_IMAGES } from '../data/seedData';
import {
  computeDashboardMetrics,
  computeWasteReport,
  formatDisplayDate,
  getExpiryLabel,
  getExpiryStatus,
} from '../utils/foodLogic';
import { FoodImage } from '../components/FoodImage';
import { StatusBadge } from '../components/StatusBadge';

export function HomePage() {
  const { foodItems, donations } = useApp();
  const metrics = computeDashboardMetrics(foodItems);
  const report = computeWasteReport(foodItems, donations);

  const attentionItems = foodItems
    .filter((i) => i.lifecycle === 'available')
    .filter((i) => getExpiryStatus(i.expiryDate) !== 'fresh')
    .slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-[#E2EBE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#15803D] mb-4">
                Food Waste Reduction &amp; Expiry Management
              </p>
              <h1
                className="text-[#0F2E1D] font-bold tracking-tight leading-[1.1] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Reduce Food Waste, Save Resources.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#445C4E] leading-relaxed max-w-xl">
                Track every ingredient from purchase to table, receive timely alerts before food
                spoils, and connect surplus items with local community pantries—all in one clear
                workspace.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/inventory"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <span>Explore Food</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F2E1D] bg-white hover:bg-[#F3FAF5] border border-[#C6DCD0] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <span>Manage Inventory</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#E2EBE5] bg-[#EFF6F1]">
                <FoodImage
                  src={APP_IMAGES.hero}
                  alt="Fresh organic vegetables, herbs, tomatoes, and pantry jars arranged neatly on a bright kitchen counter"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column Food Waste Reduction Statistics Strip */}
          <div className="mt-12 pt-10 border-t border-[#E2EBE5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5]">
              <p className="text-sm font-medium text-[#445C4E]">Total Food Saved</p>
              <p className="mt-2 text-3xl font-bold text-[#0F2E1D] tabular-nums font-mono">
                {report.totalSavedKg} kg
              </p>
              <p className="mt-1 text-xs text-[#546E5F]">
                Rescued through consumption &amp; sharing
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5]">
              <p className="text-sm font-medium text-[#445C4E]">Waste Reduction Rate</p>
              <p className="mt-2 text-3xl font-bold text-[#15803D] tabular-nums font-mono">
                {report.wasteReductionRate}%
              </p>
              <p className="mt-1 text-xs text-[#546E5F]">
                Of tracked stock used before expiry
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5]">
              <p className="text-sm font-medium text-[#445C4E]">Donations Completed</p>
              <p className="mt-2 text-3xl font-bold text-[#0F2E1D] tabular-nums font-mono">
                {report.donationsCompleted}
              </p>
              <p className="mt-1 text-xs text-[#546E5F]">
                Surplus batches shared locally
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5]">
              <p className="text-sm font-medium text-[#445C4E]">CO₂ Emissions Avoided</p>
              <p className="mt-2 text-3xl font-bold text-[#0F2E1D] tabular-nums font-mono">
                {report.co2AvoidedKg} kg
              </p>
              <p className="mt-1 text-xs text-[#546E5F]">
                Estimated landfill methane prevented
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Workflows Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight text-balance">
            Built for everyday freshness and zero guesswork
          </h2>
          <p className="mt-3 text-base text-[#445C4E] leading-relaxed">
            Keep kitchens, households, and local food teams organized with clear expiry dates,
            actionable alerts, and direct donation workflows.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-[#E2EBE5] p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center mb-5">
                <PackageCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-[#0F2E1D]">
                01. Structured Food Inventory
              </h3>
              <p className="mt-2.5 text-sm text-[#445C4E] leading-relaxed">
                Catalog produce, dairy, bakery, and pantry staples with purchase dates, quantities,
                and photos. Search and filter your stock in seconds.
              </p>
            </div>
            <Link
              to="/inventory"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534]"
            >
              <span>Open Inventory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-[#E2EBE5] p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center mb-5">
                <CalendarClock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-[#0F2E1D]">
                02. Proactive Expiry Alerts
              </h3>
              <p className="mt-2.5 text-sm text-[#445C4E] leading-relaxed">
                Automatically prioritize items nearing expiry with clear status labels and
                notifications so fresh ingredients are used before they spoil.
              </p>
            </div>
            <Link
              to="/expiry"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534]"
            >
              <span>Review Expiry Queue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-[#E2EBE5] p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center mb-5">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-[#0F2E1D]">
                03. Community Food Donations
              </h3>
              <p className="mt-2.5 text-sm text-[#445C4E] leading-relaxed">
                List wholesome surplus food with pickup windows and locations so local shelters and
                community kitchens can claim it while fresh.
              </p>
            </div>
            <Link
              to="/donations"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534]"
            >
              <span>View Donations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Expiry Snapshot & Quick Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2EBE5]">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F2E1D]">
                Items Needing Attention Today
              </h2>
              <p className="mt-1 text-sm text-[#445C4E]">
                {metrics.expiringSoon} expiring soon · {metrics.expiredItems} expired ·{' '}
                {metrics.availableFood} currently available in stock
              </p>
            </div>
            <Link
              to="/add-food"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Add Food Item
            </Link>
          </div>

          {attentionItems.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {attentionItems.map((item) => {
                const status = getExpiryStatus(item.expiryDate);
                return (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[#E2EBE5] bg-[#F7FAF8] overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-[#EFF6F1]">
                      <FoodImage
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-[#0F2E1D]">{item.name}</h3>
                        <p className="mt-1 text-xs text-[#4B6355]">
                          {item.category} · {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2EBE5]">
                        <span className="text-xs font-mono tabular-nums text-[#445C4E]">
                          Exp: {formatDisplayDate(item.expiryDate)}
                        </span>
                        <StatusBadge status={status} label={getExpiryLabel(item.expiryDate)} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-[#445C4E]">
              All items in your pantry are currently fresh.
            </div>
          )}

          {/* Secondary Sustainability Band */}
          <div className="mt-8 pt-6 border-t border-[#E2EBE5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center shrink-0">
                <Sprout className="w-5 h-5" aria-hidden="true" />
              </span>
              <p className="text-sm text-[#2A4235]">
                Want to learn about our sustainability mission or partner your community pantry?
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <Link
                to="/about"
                className="text-sm font-semibold text-[#15803D] hover:text-[#166534] whitespace-nowrap"
              >
                About Us
              </Link>
              <span aria-hidden="true" className="text-[#C6DCD0]">
                ·
              </span>
              <Link
                to="/contact"
                className="text-sm font-semibold text-[#0F2E1D] hover:text-[#15803D] whitespace-nowrap"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
