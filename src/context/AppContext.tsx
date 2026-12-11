import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ContactFormInput,
  ContactSubmission,
  DonationFormInput,
  DonationListing,
  FoodCategory,
  FoodFormInput,
  FoodItem,
  FoodLifecycle,
  UserAccount,
} from '../types/food';
import {
  createInitialDonations,
  createInitialFoodItems,
  DEMO_USER,
  getDefaultImageForCategory,
} from '../data/seedData';
import { parseQuantityCount, simpleHash } from '../utils/foodLogic';

const STORAGE_KEYS = {
  items: 'freshguard_food_items_v1',
  donations: 'freshguard_donations_v1',
  users: 'freshguard_users_v1',
  session: 'freshguard_session_v1',
  contacts: 'freshguard_contacts_v1',
  dismissedNotifs: 'freshguard_dismissed_notifs_v1',
};

interface AppContextValue {
  foodItems: FoodItem[];
  donations: DonationListing[];
  currentUser: UserAccount | null;
  dismissedNotifications: string[];
  contactSubmissions: ContactSubmission[];
  addFoodItem: (input: FoodFormInput) => FoodItem;
  updateFoodLifecycle: (id: string, lifecycle: FoodLifecycle) => void;
  deleteFoodItem: (id: string) => void;
  donateFromInventory: (itemId: string, location: string, pickupWindow: string) => DonationListing | null;
  createDonationListing: (input: DonationFormInput) => DonationListing;
  claimOrCompleteDonation: (donationId: string, recipientOrg: string) => void;
  dismissNotification: (notifId: string) => void;
  restoreNotifications: () => void;
  registerUser: (fullName: string, email: string, password: string) => { ok: boolean; error?: string };
  loginUser: (email: string, password: string) => { ok: boolean; error?: string };
  loginDemoUser: () => void;
  logoutUser: () => void;
  submitContactMessage: (input: ContactFormInput) => ContactSubmission;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: () => T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback();
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [foodItems, setFoodItems] = useState<FoodItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.items, () => createInitialFoodItems()),
  );

  const [donations, setDonations] = useState<DonationListing[]>(() =>
    loadFromStorage(STORAGE_KEYS.donations, () => createInitialDonations()),
  );

  const [users, setUsers] = useState<UserAccount[]>(() =>
    loadFromStorage(STORAGE_KEYS.users, () => [DEMO_USER]),
  );

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadFromStorage(STORAGE_KEYS.session, () => null),
  );

  const [dismissedNotifications, setDismissedNotifications] = useState<string[]>(() =>
    loadFromStorage(STORAGE_KEYS.dismissedNotifs, () => []),
  );

  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>(() =>
    loadFromStorage(STORAGE_KEYS.contacts, () => []),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(foodItems));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [foodItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.donations, JSON.stringify(donations));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [donations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    } catch {
      // Ignore
    }
  }, [users]);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(currentUser));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.session);
      }
    } catch {
      // Ignore
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.dismissedNotifs,
        JSON.stringify(dismissedNotifications),
      );
    } catch {
      // Ignore
    }
  }, [dismissedNotifications]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.contacts, JSON.stringify(contactSubmissions));
    } catch {
      // Ignore
    }
  }, [contactSubmissions]);

  const addFoodItem = (input: FoodFormInput): FoodItem => {
    const category = input.category as FoodCategory;
    const newItem: FoodItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: input.name.trim(),
      category,
      quantity: input.quantity.trim(),
      quantityCount: parseQuantityCount(input.quantity),
      purchaseDate: input.purchaseDate,
      expiryDate: input.expiryDate,
      addedAt: new Date().toISOString(),
      imageUrl: input.imageUrl?.trim() || getDefaultImageForCategory(category),
      lifecycle: 'available',
      storageLocation: input.storageLocation?.trim() || 'Main Pantry',
    };
    setFoodItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateFoodLifecycle = (id: string, lifecycle: FoodLifecycle) => {
    setFoodItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, lifecycle } : item)),
    );
  };

  const deleteFoodItem = (id: string) => {
    setFoodItems((prev) => prev.filter((item) => item.id !== id));
  };

  const donateFromInventory = (
    itemId: string,
    location: string,
    pickupWindow: string,
  ): DonationListing | null => {
    const target = foodItems.find((i) => i.id === itemId);
    if (!target) return null;

    const listing: DonationListing = {
      id: `don-${Date.now()}`,
      foodItemId: target.id,
      foodName: target.name,
      category: target.category,
      quantity: target.quantity,
      location: location.trim() || 'Local Community Pantry Drop-Off',
      expiryDate: target.expiryDate,
      donorName: currentUser?.fullName || 'Household Donor',
      pickupWindow: pickupWindow.trim() || 'Today, 4:00 PM – 6:00 PM',
      status: 'available',
      imageUrl: target.imageUrl,
      createdAt: new Date().toISOString(),
    };

    setFoodItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, lifecycle: 'donated' } : item)),
    );
    setDonations((prev) => [listing, ...prev]);
    return listing;
  };

  const createDonationListing = (input: DonationFormInput): DonationListing => {
    const category = input.category as FoodCategory;
    const listing: DonationListing = {
      id: `don-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      foodName: input.foodName.trim(),
      category,
      quantity: input.quantity.trim(),
      location: input.location.trim(),
      expiryDate: input.expiryDate,
      donorName: input.donorName.trim(),
      pickupWindow: input.pickupWindow.trim(),
      recipientOrg: input.recipientOrg?.trim() || undefined,
      status: 'available',
      imageUrl: getDefaultImageForCategory(category),
      createdAt: new Date().toISOString(),
    };
    setDonations((prev) => [listing, ...prev]);
    return listing;
  };

  const claimOrCompleteDonation = (donationId: string, recipientOrg: string) => {
    setDonations((prev) =>
      prev.map((d) =>
        d.id === donationId
          ? {
              ...d,
              status: 'completed',
              recipientOrg: recipientOrg.trim() || 'Local Community Kitchen',
            }
          : d,
      ),
    );
  };

  const dismissNotification = (notifId: string) => {
    setDismissedNotifications((prev) => (prev.includes(notifId) ? prev : [...prev, notifId]));
  };

  const restoreNotifications = () => {
    setDismissedNotifications([]);
  };

  const registerUser = (
    fullName: string,
    email: string,
    password: string,
  ): { ok: boolean; error?: string } => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }
    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      passwordHash: simpleHash(password),
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { ok: true };
  };

  const loginUser = (email: string, password: string): { ok: boolean; error?: string } => {
    const normalizedEmail = email.trim().toLowerCase();
    const match = users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!match || match.passwordHash !== simpleHash(password)) {
      return { ok: false, error: 'Invalid email or password. Try claire@freshguard.org / FreshGuard2026.' };
    }
    setCurrentUser(match);
    return { ok: true };
  };

  const loginDemoUser = () => {
    setCurrentUser(DEMO_USER);
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const submitContactMessage = (input: ContactFormInput): ContactSubmission => {
    const record: ContactSubmission = {
      id: `msg-${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim(),
      subject: input.subject.trim(),
      message: input.message.trim(),
      submittedAt: new Date().toISOString(),
    };
    setContactSubmissions((prev) => [record, ...prev]);
    return record;
  };

  return (
    <AppContext.Provider
      value={{
        foodItems,
        donations,
        currentUser,
        dismissedNotifications,
        contactSubmissions,
        addFoodItem,
        updateFoodLifecycle,
        deleteFoodItem,
        donateFromInventory,
        createDonationListing,
        claimOrCompleteDonation,
        dismissNotification,
        restoreNotifications,
        registerUser,
        loginUser,
        loginDemoUser,
        logoutUser,
        submitContactMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
