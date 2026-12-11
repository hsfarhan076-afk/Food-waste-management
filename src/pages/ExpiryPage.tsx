import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Bell,
  Check,
  Clock,
  HeartHandshake,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatDisplayDate,
  generateExpiryNotifications,
  getDaysUntilExpiry,
  getExpiryLabel,
  getExpiryStatus,
} from '../utils/foodLogic';
import { FoodImage } from '../components/FoodImage';
import { StatusBadge } from '../components/StatusBadge';

type ExpiryTab = 'attention' | 'expiring_soon' | 'expired' | 'fresh';

export function ExpiryPage() {
  const {
    foodItems,
    dismissedNotifications,
    dismissNotification,
    restoreNotifications,
    updateFoodLifecycle,
    donateFromInventory,
  } = useApp();

  const [activeTab, setActiveTab] = useState<ExpiryTab>('attention');
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [showAllNotifications, setShowAllNotifications] = useState(false);

  const activeItems = foodItems
    .filter((item) => item.lifecycle === 'available')
    .sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate));

  const expiredItems = activeItems.filter((i) => getExpiryStatus(i.expiryDate) === 'expired');
  const expiringSoonItems = activeItems.filter(
    (i) => getExpiryStatus(i.expiryDate) === 'expiring_soon',
  );
  const freshItems = activeItems.filter((i) => getExpiryStatus(i.expiryDate) === 'fresh');

  const allNotifications = generateExpiryNotifications(foodItems);
  const visibleNotifications = allNotifications.filter(
    (n) => !dismissedNotifications.includes(n.id),
  );

  const displayedItems =
    activeTab === 'expired'
      ? expiredItems
      : activeTab === 'expiring_soon'
        ? expiringSoonItems
        : activeTab === 'fresh'
          ? freshItems
          : [...expiredItems, ...expiringSoonItems];

  const handleMarkConsumed = (id: string, name: string) => {
    updateFoodLifecycle(id, 'consumed');
    setActionMessage(`Logged "${name}" as consumed before spoilage.`);
  };

  const handleLogExpiredWaste = (id: string, name: string) => {
    updateFoodLifecycle(id, 'wasted');
    setActionMessage(`Recorded "${name}" as composted/disposed in Waste Reports.`);
  };

  const handleDonate = (id: string, name: string) => {
    donateFromInventory(id, 'Neighborhood Food Hub, Main St', 'Today, 4:00 PM – 6:00 PM');
    setActionMessage(`Shared "${name}" to the Food Donation page while still fresh.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2EBE5]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight">
            Expiry Management
          </h1>
          <p className="mt-1.5 text-sm text-[#445C4E]">
            Monitor upcoming expiry dates, address expired items, and review freshness alerts.
          </p>
        </div>
        <Link
          to="/add-food"
          className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Log New Item
        </Link>
      </div>

      {/* Action Feedback */}
      {actionMessage && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between gap-4 px-4 py-3 rounded-lg bg-[#EFF6F1] border border-[#B8D9C3] text-sm text-[#0F2E1D]"
        >
          <span>{actionMessage}</span>
          <button
            type="button"
            onClick={() => setActionMessage(null)}
            className="text-xs font-semibold text-[#15803D] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Upcoming Expiry Notifications Panel */}
      <section aria-label="Upcoming Expiry Notifications" className="mt-8 bg-white rounded-xl border border-[#E2EBE5] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2EBE5]">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center">
              <Bell className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-bold text-[#0F2E1D]">
                Expiry Notifications ({visibleNotifications.length})
              </h2>
              <p className="text-xs text-[#546E5F]">
                Automated reminders for expired stock and items expiring within 3 days
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {visibleNotifications.length > 2 && (
              <button
                type="button"
                onClick={() => setShowAllNotifications((v) => !v)}
                className="text-xs font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer whitespace-nowrap"
              >
                {showAllNotifications
                  ? 'Show fewer alerts'
                  : `Show all alerts (${visibleNotifications.length})`}
              </button>
            )}
            {dismissedNotifications.length > 0 && (
              <button
                type="button"
                onClick={restoreNotifications}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:text-[#166534] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restore Dismissed ({dismissedNotifications.length})</span>
              </button>
            )}
          </div>
        </div>

        {visibleNotifications.length === 0 ? (
          <p className="pt-4 text-sm text-[#445C4E]">
            No unread expiry notifications. Your monitored items are up to date.
          </p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {(showAllNotifications ? visibleNotifications : visibleNotifications.slice(0, 2)).map(
              (notif) => (
                <li
                  key={notif.id}
                  className={`flex items-start justify-between gap-3 p-3.5 rounded-lg border text-sm ${
                    notif.severity === 'expired'
                      ? 'bg-red-50/70 border-red-200 text-red-950'
                      : 'bg-amber-50/70 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {notif.severity === 'expired' ? (
                      <AlertCircle
                        className="w-4 h-4 text-red-600 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock
                        className="w-4 h-4 text-amber-600 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="font-medium leading-snug text-xs sm:text-sm">{notif.message}</p>
                      <p className="mt-0.5 text-xs opacity-80 font-mono tabular-nums">
                        Expiry date: {formatDisplayDate(notif.expiryDate)} · {notif.category}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => dismissNotification(notif.id)}
                    aria-label={`Dismiss notification for ${notif.foodName}`}
                    className="p-1 rounded-md hover:bg-black/5 shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ),
            )}
          </ul>
        )}
      </section>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Expiry Status Filter" className="inline-flex flex-wrap gap-1.5 p-1 bg-white border border-[#E2EBE5] rounded-lg">
          {[
            {
              key: 'attention' as const,
              label: `Needs Attention (${expiredItems.length + expiringSoonItems.length})`,
            },
            { key: 'expiring_soon' as const, label: `Expiring Soon (${expiringSoonItems.length})` },
            { key: 'expired' as const, label: `Expired (${expiredItems.length})` },
            { key: 'fresh' as const, label: `Fresh (${freshItems.length})` },
          ].map((tab) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selected
                    ? 'bg-[#15803D] text-white'
                    : 'text-[#445C4E] hover:text-[#0F2E1D] hover:bg-[#F3FAF5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expiry Items List */}
      <div className="mt-5 space-y-4">
        {displayedItems.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E2EBE5] p-10 text-center">
            <p className="text-base font-semibold text-[#0F2E1D]">No items in this category</p>
            <p className="mt-1 text-sm text-[#445C4E]">
              Switch tabs above or add new food items to monitor their expiry schedule.
            </p>
          </div>
        ) : (
          displayedItems.map((item) => {
            const status = getExpiryStatus(item.expiryDate);
            const isExpired = status === 'expired';
            return (
              <article
                key={item.id}
                className={`rounded-xl border p-5 flex flex-col md:flex-row md:items-center justify-between gap-5 ${
                  isExpired
                    ? 'bg-red-50/45 border-red-200'
                    : status === 'expiring_soon'
                      ? 'bg-white border-amber-200'
                      : 'bg-white border-[#E2EBE5]'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#E2EBE5] shrink-0 bg-[#EFF6F1]">
                    <FoodImage
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-bold text-[#0F2E1D]">{item.name}</h3>
                      <StatusBadge status={status} label={getExpiryLabel(item.expiryDate)} />
                    </div>
                    <p className="mt-1 text-xs text-[#445C4E]">
                      {item.category} · {item.quantity}
                      {item.storageLocation ? ` · ${item.storageLocation}` : ''}
                    </p>
                    <p className="mt-1 text-xs font-mono tabular-nums text-[#2A4235]">
                      Expiry Date: <strong>{formatDisplayDate(item.expiryDate)}</strong> · Added{' '}
                      {formatDisplayDate(item.purchaseDate)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {isExpired ? (
                    <button
                      type="button"
                      onClick={() => handleLogExpiredWaste(item.id, item.name)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-red-800 bg-white hover:bg-red-50 border border-red-300 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Log Disposal</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleMarkConsumed(item.id, item.name)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Mark Consumed</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDonate(item.id, item.name)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F2E1D] bg-white hover:bg-[#EFF6F1] border border-[#CFE0D5] rounded-lg transition-colors cursor-pointer"
                      >
                        <HeartHandshake className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                        <span>List for Donation</span>
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
