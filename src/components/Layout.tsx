import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Leaf, LogOut, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PRIMARY_NAV = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/inventory', label: 'Inventory' },
  { to: '/expiry', label: 'Expiry' },
  { to: '/donations', label: 'Donations' },
  { to: '/reports', label: 'Reports' },
];

const MOBILE_ALL_NAV = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/inventory', label: 'Food Inventory' },
  { to: '/add-food', label: 'Add Food' },
  { to: '/expiry', label: 'Expiry Management' },
  { to: '/donations', label: 'Food Donation' },
  { to: '/reports', label: 'Waste Reports' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logoutUser } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF8] text-[#112419]">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#E2EBE5]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F2E1D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] rounded-md"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#15803D] text-white shrink-0">
              <Leaf className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>FreshGuard</span>
          </Link>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                    isActive
                      ? 'text-[#0F2E1D] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#15803D]'
                      : 'text-[#445C4E] hover:text-[#0F2E1D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            {currentUser ? (
              <div className="hidden md:flex items-center gap-3 shrink-0">
                <span className="text-sm font-medium text-[#2A4235] truncate max-w-[140px]">
                  {currentUser.fullName}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#0F2E1D] bg-[#EFF6F1] hover:bg-[#DFEEE4] border border-[#CFE2D6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <LogOut className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                Sign In
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F2E1D] hover:bg-[#EFF6F1] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E2EBE5] shadow-lg">
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
              {MOBILE_ALL_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EFF6F1] text-[#0F2E1D] font-semibold'
                        : 'text-[#3B5245] hover:bg-[#F7FAF8] hover:text-[#0F2E1D]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-3 border-t border-[#E2EBE5] flex flex-col gap-2">
                {currentUser ? (
                  <>
                    <div className="px-3.5 py-1 text-xs text-[#4B6355]">
                      Signed in as <strong className="text-[#0F2E1D]">{currentUser.fullName}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-4 py-2.5 text-sm font-semibold text-[#0F2E1D] bg-[#EFF6F1] rounded-lg text-center cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-2.5 text-sm font-semibold text-center text-[#0F2E1D] bg-[#EFF6F1] rounded-lg"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-2.5 text-sm font-semibold text-center text-white bg-[#15803D] rounded-lg"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Forest-Green Footer */}
      <footer className="bg-[#0F2E1D] text-[#D8E7DD] border-t border-[#1D4830]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#15803D] text-white">
                  <Leaf className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>FreshGuard</span>
              </Link>
              <p className="text-sm leading-relaxed text-[#B7CFC0] max-w-md">
                A clear, practical platform for tracking pantry and kitchen inventory, preventing
                spoilage before expiry dates pass, and routing surplus food to local community
                donation partners.
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-sm font-semibold text-white mb-4">Platform</h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#B7CFC0]">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-white transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/inventory" className="hover:text-white transition-colors">
                    Food Inventory
                  </Link>
                </li>
                <li>
                  <Link to="/add-food" className="hover:text-white transition-colors">
                    Add Food
                  </Link>
                </li>
                <li>
                  <Link to="/expiry" className="hover:text-white transition-colors">
                    Expiry Management
                  </Link>
                </li>
                <li>
                  <Link to="/donations" className="hover:text-white transition-colors">
                    Food Donation
                  </Link>
                </li>
                <li>
                  <Link to="/reports" className="hover:text-white transition-colors">
                    Waste Reports
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-sm font-semibold text-white mb-4">Organization</h2>
              <ul className="space-y-2.5 text-sm text-[#B7CFC0]">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="hover:text-white transition-colors">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#1D4830] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9BB8A6]">
            <p>© {new Date().getFullYear()} FreshGuard Food Waste Reduction System. All rights reserved.</p>
            <p>Built for responsible kitchens, grocers, and community food hubs.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
