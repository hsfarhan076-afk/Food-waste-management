export type FoodCategory =
  | 'Produce'
  | 'Dairy'
  | 'Bakery'
  | 'Grains & Pantry'
  | 'Protein'
  | 'Beverages';

export const FOOD_CATEGORIES: FoodCategory[] = [
  'Produce',
  'Dairy',
  'Bakery',
  'Grains & Pantry',
  'Protein',
  'Beverages',
];

export type FoodLifecycle = 'available' | 'consumed' | 'donated' | 'wasted';

export type ExpiryStatus = 'expired' | 'expiring_soon' | 'fresh';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  quantity: string;
  quantityCount: number;
  purchaseDate: string; // YYYY-MM-DD
  expiryDate: string; // YYYY-MM-DD
  addedAt: string; // ISO date string
  imageUrl: string;
  lifecycle: FoodLifecycle;
  storageLocation?: string;
  notes?: string;
}

export type DonationStatus = 'available' | 'requested' | 'completed';

export interface DonationListing {
  id: string;
  foodItemId?: string;
  foodName: string;
  category: FoodCategory;
  quantity: string;
  location: string;
  expiryDate: string;
  donorName: string;
  pickupWindow: string;
  status: DonationStatus;
  imageUrl: string;
  requestedBy?: string;
  recipientOrg?: string;
  createdAt: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface ExpiryNotification {
  id: string;
  foodId: string;
  foodName: string;
  category: FoodCategory;
  expiryDate: string;
  daysRemaining: number;
  severity: 'expired' | 'urgent' | 'upcoming';
  message: string;
  dismissed?: boolean;
}

export interface FoodFormInput {
  name: string;
  category: string;
  quantity: string;
  purchaseDate: string;
  expiryDate: string;
  storageLocation?: string;
  imageUrl?: string;
}

export interface DonationFormInput {
  foodName: string;
  category: string;
  quantity: string;
  location: string;
  expiryDate: string;
  pickupWindow: string;
  donorName: string;
  recipientOrg?: string;
}

export interface LoginFormInput {
  email: string;
  password: string;
}

export interface SignupFormInput {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}
