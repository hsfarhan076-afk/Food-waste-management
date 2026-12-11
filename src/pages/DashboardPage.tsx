import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Package,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  computeDashboardMetrics,
  formatDisplayDate,
  getExpiryLabel,
  getExpiryStatus,
} from '../utils/foodLogic';
import { FoodImage } from '../components/FoodImage';
import { StatusBadge } from '../components/StatusBadge';

export function DashboardPage() {
  const { foodItems, donations, currentUser } = useApp();
  const metrics = computeDashboardMetrics(foodItems);
  const activeDonations = donations.filter((d) => d.status === 'available').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2EBE5]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight">
            {currentUser ? `Welcome back, ${currentUser.fullName.split(' ')[0]}` : 'Inventory Dashboard'}
          </h1>
          <p className="mt-1.5 text-sm text-[#445C4E]">
            Live overview of stocked food items, upcoming expiry dates, and recent additions.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/add-food"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Food</span>
          </Link>
        </div>
      </div>

      {/* 4 Core KPI Cards */}
      <section aria-label="Inventory Summary Metrics" className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Total Food Items</span>
            <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center">
              <Package className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="metric-total-items"
            className="mt-4 text-3xl font-bold text-[#0F2E1D] font-mono tabular-nums"
          >
            {metrics.totalFoodItems}
          </p>
          <p className="mt-1.5 text-xs text-[#546E5F]">Active entries currently tracked</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Expiring Soon</span>
            <span className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="metric-expiring-soon"
            className="mt-4 text-3xl font-bold text-amber-700 font-mono tabular-nums"
          >
            {metrics.expiringSoon}
          </p>
          <Link
            to="/expiry"
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:text-[#166534]"
          >
            <span>Within next 3 days</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Expired Items</span>
            <span className="w-9 h-9 rounded-lg bg-red-50 text-red-700 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="metric-expired-items"
            className="mt-4 text-3xl font-bold text-red-700 font-mono tabular-nums"
          >
            {metrics.expiredItems}
          </p>
          <Link
            to="/expiry"
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800"
          >
            <span>Needs review &amp; disposal</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Available Food</span>
            <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="metric-available-food"
            className="mt-4 text-3xl font-bold text-[#15803D] font-mono tabular-nums"
          >
            {metrics.availableFood}
          </p>
          <Link
            to="/inventory"
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:text-[#166534]"
          >
            <span>Ready to use or share</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Recently Added Food + Quick Actions Grid */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-8 bg-white rounded-xl border border-[#E2EBE5] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E2EBE5] flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#0F2E1D]">Recently Added Food</h2>
              <p className="text-xs text-[#546E5F] mt-0.5">
                Latest logged items across your pantry and cold storage
              </p>
            </div>
            <Link
              to="/inventory"
              className="text-sm font-semibold text-[#15803D] hover:text-[#166534] whitespace-nowrap"
            >
              View All Inventory
            </Link>
          </div>

          {metrics.recentlyAdded.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm text-[#445C4E]">No food items logged yet.</p>
              <Link
                to="/add-food"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#15803D] rounded-lg"
              >
                Add First Item
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2EBE5] bg-[#F7FAF8] text-xs font-semibold text-[#445C4E]">
                    <th className="py-3 px-6">Food Item</th>
                    <th className="py-3 px-4">Quantity</th>
                    <th className="py-3 px-4">Expiry Date</th>
                    <th className="py-3 px-6 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2EBE5] text-sm">
                  {metrics.recentlyAdded.map((item) => {
                    const expStatus = getExpiryStatus(item.expiryDate);
                    return (
                      <tr key={item.id} className="hover:bg-[#F7FAF8]/70 transition-colors">
                        <td className="py-3.5 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-lg overflow-hidden border border-[#E2EBE5] shrink-0 bg-[#EFF6F1]">
                              <FoodImage
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-[#0F2E1D] truncate">{item.name}</p>
                              <p className="text-xs text-[#546E5F]">
                                {item.category} · Added {formatDisplayDate(item.purchaseDate)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-[#2A4235] font-mono tabular-nums whitespace-nowrap">
                          {item.quantity}
                        </td>
                        <td className="py-3.5 px-4 text-[#2A4235] font-mono tabular-nums whitespace-nowrap">
                          {formatDisplayDate(item.expiryDate)}
                        </td>
                        <td className="py-3.5 px-6 text-right">
                          {item.lifecycle === 'available' ? (
                            <StatusBadge
                              status={expStatus}
                              label={getExpiryLabel(item.expiryDate)}
                            />
                          ) : (
                            <span className="text-xs font-semibold capitalize text-[#15803D]">
                              {item.lifecycle}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Quick Operational Links */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
            <h2 className="text-base font-bold text-[#0F2E1D]">Quick Actions</h2>
            <p className="mt-1 text-xs text-[#546E5F]">
              Jump directly to daily waste-prevention tasks.
            </p>
            <div className="mt-5 space-y-3">
              <Link
                to="/expiry"
                className="flex items-center justify-between p-3.5 rounded-lg border border-[#E2EBE5] hover:border-[#15803D]/40 hover:bg-[#F7FAF8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F2E1D]">Expiry Management</p>
                    <p className="text-xs text-[#546E5F]">
                      {metrics.expiringSoon + metrics.expiredItems} items need review
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#546E5F]" aria-hidden="true" />
              </Link>

              <Link
                to="/donations"
                className="flex items-center justify-between p-3.5 rounded-lg border border-[#E2EBE5] hover:border-[#15803D]/40 hover:bg-[#F7FAF8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <HeartHandshake className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F2E1D]">Food Donation</p>
                    <p className="text-xs text-[#546E5F]">
                      {activeDonations} open community listings
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#546E5F]" aria-hidden="true" />
              </Link>

              <Link
                to="/reports"
                className="flex items-center justify-between p-3.5 rounded-lg border border-[#E2EBE5] hover:border-[#15803D]/40 hover:bg-[#F7FAF8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F2E1D]">Waste Reports</p>
                    <p className="text-xs text-[#546E5F]">Review monthly savings &amp; charts</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#546E5F]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="bg-[#0F2E1D] text-white rounded-xl p-6">
            <h3 className="text-base font-bold">First-In, First-Out Tip</h3>
            <p className="mt-2 text-sm text-[#C3DACB] leading-relaxed">
              Place newly purchased dairy and leafy greens behind older stock in your fridge. Using
              items expiring within 72 hours first cuts household spoilage by up to 40%.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
