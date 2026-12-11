import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDashboardMetrics,
  computeWasteReport,
  filterFoodItems,
  generateExpiryNotifications,
  getDaysUntilExpiry,
  getExpiryStatus,
  validateContactForm,
  validateDonationForm,
  validateFoodForm,
  validateLoginForm,
  validateSignupForm,
} from './foodLogic';
import { DonationListing, FoodItem } from '../types/food';

const REF_DATE = new Date(2026, 11, 11); // Dec 11, 2026

const SAMPLE_ITEMS: FoodItem[] = [
  {
    id: '1',
    name: 'Organic Baby Spinach',
    category: 'Produce',
    quantity: '2 bags',
    quantityCount: 2,
    purchaseDate: '2026-12-08',
    expiryDate: '2026-12-12', // +1 day (expiring_soon)
    addedAt: '2026-12-08T09:00:00Z',
    imageUrl: '/img/spinach.jpg',
    lifecycle: 'available',
    storageLocation: 'Crisper Drawer',
  },
  {
    id: '2',
    name: 'Greek Yogurt',
    category: 'Dairy',
    quantity: '1 tub',
    quantityCount: 1,
    purchaseDate: '2026-12-01',
    expiryDate: '2026-12-09', // -2 days (expired)
    addedAt: '2026-12-01T10:00:00Z',
    imageUrl: '/img/yogurt.jpg',
    lifecycle: 'available',
    storageLocation: 'Top Fridge Shelf',
  },
  {
    id: '3',
    name: 'Whole Grain Oats',
    category: 'Grains & Pantry',
    quantity: '1 kg',
    quantityCount: 1,
    purchaseDate: '2026-12-10',
    expiryDate: '2026-12-28', // +17 days (fresh)
    addedAt: '2026-12-10T14:00:00Z',
    imageUrl: '/img/oats.jpg',
    lifecycle: 'available',
    storageLocation: 'Dry Pantry',
  },
  {
    id: '4',
    name: 'Sourdough Bread',
    category: 'Bakery',
    quantity: '1 loaf',
    quantityCount: 1,
    purchaseDate: '2026-12-04',
    expiryDate: '2026-12-07',
    addedAt: '2026-12-04T08:00:00Z',
    imageUrl: '/img/bread.jpg',
    lifecycle: 'consumed',
  },
];

const SAMPLE_DONATIONS: DonationListing[] = [
  {
    id: 'don-1',
    foodName: 'Fresh Apples',
    category: 'Produce',
    quantity: '4 kg',
    location: 'Greenwood Community Kitchen',
    expiryDate: '2026-12-15',
    donorName: 'Maya Patel',
    pickupWindow: 'Today 4 PM - 6 PM',
    status: 'completed',
    imageUrl: '/img/apples.jpg',
    createdAt: '2026-12-09T11:00:00Z',
  },
];

test('expiry status and days calculation work accurately', () => {
  assert.equal(getDaysUntilExpiry('2026-12-12', REF_DATE), 1);
  assert.equal(getExpiryStatus('2026-12-12', REF_DATE), 'expiring_soon');
  assert.equal(getExpiryStatus('2026-12-09', REF_DATE), 'expired');
  assert.equal(getExpiryStatus('2026-12-28', REF_DATE), 'fresh');
});

test('dashboard metrics separate available, expiring soon, and expired items', () => {
  const metrics = computeDashboardMetrics(SAMPLE_ITEMS, REF_DATE);
  assert.equal(metrics.totalFoodItems, 3);
  assert.equal(metrics.availableFood, 2);
  assert.equal(metrics.expiringSoon, 1);
  assert.equal(metrics.expiredItems, 1);
  assert.equal(metrics.recentlyAdded[0].id, '3');
});

test('inventory filtering supports search, category, and status', () => {
  const produce = filterFoodItems(SAMPLE_ITEMS, '', 'Produce', 'all', REF_DATE);
  assert.equal(produce.length, 1);
  assert.equal(produce[0].name, 'Organic Baby Spinach');

  const searchRes = filterFoodItems(SAMPLE_ITEMS, 'oats', 'All', 'all', REF_DATE);
  assert.equal(searchRes.length, 1);
  assert.equal(searchRes[0].id, '3');

  const expiredOnly = filterFoodItems(SAMPLE_ITEMS, '', 'All', 'expired', REF_DATE);
  assert.equal(expiredOnly.length, 1);
  assert.equal(expiredOnly[0].id, '2');
});

test('notifications flag expired and expiring soon items in urgency order', () => {
  const notifications = generateExpiryNotifications(SAMPLE_ITEMS, REF_DATE);
  assert.equal(notifications.length, 2);
  assert.equal(notifications[0].severity, 'expired');
  assert.equal(notifications[1].severity, 'urgent');
});

test('waste report aggregates saved, wasted, and completed donations', () => {
  const report = computeWasteReport(SAMPLE_ITEMS, SAMPLE_DONATIONS, REF_DATE);
  assert.equal(report.totalSavedItems, 2); // 1 consumed + 1 completed donation
  assert.equal(report.totalWastedItems, 1); // 1 expired
  assert.equal(report.donationsCompleted, 1);
  assert.ok(report.wasteReductionRate > 0 && report.wasteReductionRate <= 100);
});

test('form validators reject invalid inputs and accept valid inputs', () => {
  const badFood = validateFoodForm({
    name: '',
    category: 'Invalid',
    quantity: '',
    purchaseDate: '2026-12-15',
    expiryDate: '2026-12-10',
  });
  assert.ok(badFood.name);
  assert.ok(badFood.category);
  assert.ok(badFood.quantity);
  assert.ok(badFood.expiryDate);

  const goodFood = validateFoodForm({
    name: 'Organic Carrots',
    category: 'Produce',
    quantity: '1 kg',
    purchaseDate: '2026-12-10',
    expiryDate: '2026-12-18',
  });
  assert.equal(Object.keys(goodFood).length, 0);

  const badSignup = validateSignupForm({
    fullName: 'A',
    email: 'not-an-email',
    password: 'short',
    confirmPassword: 'different',
  });
  assert.ok(badSignup.fullName);
  assert.ok(badSignup.email);
  assert.ok(badSignup.password);
  assert.ok(badSignup.confirmPassword);

  const badLogin = validateLoginForm({ email: 'bad', password: '123' });
  assert.ok(badLogin.email);
  assert.ok(badLogin.password);

  const badDonation = validateDonationForm({
    foodName: '',
    category: '',
    quantity: '',
    location: 'ab',
    expiryDate: '',
    pickupWindow: '',
    donorName: '',
  });
  assert.equal(Object.keys(badDonation).length, 7);

  const badContact = validateContactForm({
    name: '',
    email: 'invalid',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(Object.keys(badContact).length, 4);
});
