import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, HeartHandshake, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOD_CATEGORIES } from '../types/food';
import {
  filterFoodItems,
  formatDisplayDate,
  getExpiryLabel,
  getExpiryStatus,
} from '../utils/foodLogic';
import { FoodImage } from '../components/FoodImage';
import { StatusBadge } from '../components/StatusBadge';

export function InventoryPage() {
  const { foodItems, updateFoodLifecycle, deleteFoodItem, donateFromInventory } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredItems = filterFoodItems(foodItems, search, selectedCategory, statusFilter);

  const handleMarkUsed = (id: string, name: string) => {
    updateFoodLifecycle(id, 'consumed');
    setFeedback(`Marked "${name}" as used and added to your saved food report.`);
  };

  const handleQuickDonate = (id: string, name: string) => {
    donateFromInventory(id, 'Local Community Pantry Drop-Off', 'Today, 4:00 PM – 6:30 PM');
    setFeedback(`Listed "${name}" on the Food Donation board for community pickup.`);
  };

  const handleDelete = (id: string, name: string) => {
    deleteFoodItem(id);
    setFeedback(`Removed "${name}" from your inventory.`);
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setStatusFilter('all');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2EBE5]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight">
            Food Inventory
          </h1>
          <p className="mt-1.5 text-sm text-[#445C4E]">
            Browse all active food items, filter by category, and track purchase and expiry dates.
          </p>
        </div>
        <Link
          to="/add-food"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Food</span>
        </Link>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between gap-4 px-4 py-3 rounded-lg bg-[#EFF6F1] border border-[#B8D9C3] text-sm text-[#0F2E1D]"
        >
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Search and Category Filters */}
      <div className="mt-6 bg-white rounded-xl border border-[#E2EBE5] p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8">
            <label htmlFor="inventory-search" className="sr-only">
              Search food items
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#546E5F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="inventory-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by food name, category, or storage location..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] placeholder:text-[#6B8275] focus:outline-none focus:border-[#15803D] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="inventory-status-filter" className="sr-only">
              Filter by expiry status
            </label>
            <select
              id="inventory-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg text-[#0F2E1D] focus:outline-none focus:border-[#15803D] focus:bg-white transition-colors"
            >
              <option value="all">All Expiry Statuses</option>
              <option value="fresh">Fresh (4+ days)</option>
              <option value="expiring_soon">Expiring Soon (0–3 days)</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>

        {/* Category Segmented Controls */}
        <div
          role="group"
          aria-label="Filter by food category"
          className="flex flex-wrap items-center gap-2 pt-1"
        >
          {['All', ...FOOD_CATEGORIES].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#F3FAF5] text-[#2A4235] hover:bg-[#E4F2E8]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#546E5F]">
        <p data-testid="inventory-count">
          Showing <strong className="text-[#0F2E1D] tabular-nums">{filteredItems.length}</strong>{' '}
          food {filteredItems.length === 1 ? 'item' : 'items'}
        </p>
        {(search || selectedCategory !== 'All' || statusFilter !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Inventory Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-6 bg-white rounded-xl border border-[#E2EBE5] p-12 text-center">
          <h2 className="text-lg font-semibold text-[#0F2E1D]">No matching food items found</h2>
          <p className="mt-1.5 text-sm text-[#445C4E]">
            Try adjusting your search query or category filter, or add a new item to your stock.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-semibold text-[#0F2E1D] bg-[#EFF6F1] hover:bg-[#DFEEE4] rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
            <Link
              to="/add-food"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg"
            >
              Add Food Item
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const expStatus = getExpiryStatus(item.expiryDate);
            return (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-[#E2EBE5] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#EFF6F1] overflow-hidden">
                  <FoodImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-base font-bold text-[#0F2E1D] leading-snug">
                        {item.name}
                      </h2>
                      <StatusBadge status={expStatus} label={getExpiryLabel(item.expiryDate)} />
                    </div>
                    <p className="mt-1.5 text-xs text-[#546E5F]">
                      {item.category}
                      {item.storageLocation ? ` · ${item.storageLocation}` : ''}
                    </p>

                    <dl className="mt-4 pt-3 border-t border-[#EDF3EF] grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <dt className="text-[#6B8275]">Quantity</dt>
                        <dd className="mt-0.5 font-semibold text-[#0F2E1D] tabular-nums">
                          {item.quantity}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6B8275]">Added</dt>
                        <dd className="mt-0.5 font-mono text-[#2A4235] tabular-nums">
                          {formatDisplayDate(item.purchaseDate)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6B8275]">Expiry</dt>
                        <dd className="mt-0.5 font-mono font-semibold text-[#0F2E1D] tabular-nums">
                          {formatDisplayDate(item.expiryDate)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-3 border-t border-[#EDF3EF] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleMarkUsed(item.id, item.name)}
                        aria-label={`Mark ${item.name} as used`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#15803D] bg-[#EFF6F1] hover:bg-[#DFEEE4] rounded-lg transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Mark Used</span>
                      </button>

                      {expStatus !== 'expired' && (
                        <button
                          type="button"
                          onClick={() => handleQuickDonate(item.id, item.name)}
                          aria-label={`Donate ${item.name}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2E1D] bg-white hover:bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg transition-colors cursor-pointer"
                        >
                          <HeartHandshake className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                          <span>Donate</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.name)}
                      aria-label={`Delete ${item.name}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#6B8275] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
