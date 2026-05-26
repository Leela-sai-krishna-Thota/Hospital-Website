import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { HeartPulse, Stethoscope, User, LogOut, Menu, X, Shield, Activity } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openLoginModal: () => void;
}

export default function Navbar({ currentTab, setCurrentTab, openLoginModal }: NavbarProps) {
  const { profile, logout, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'departments', label: 'Departments' },
    { id: 'doctors', label: 'Find Doctors' }
  ];

  const handleTabClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-emerald-100 shadow-sm" id="main-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Brand */}
          <div className="flex items-center cursor-pointer" onClick={() => handleTabClick('home')} id="nav-brand">
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600 mr-2.5 shadow-inner">
              <HeartPulse className="h-6 w-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-sans font-extrabold text-lg text-emerald-950 tracking-tight block">
                GreenLife
              </span>
              <span className="font-mono text-[9px] text-emerald-600 block leading-none font-semibold uppercase tracking-wider">
                General Hospital
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1" id="desktop-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleTabClick(item.id)}
                className={`px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                  currentTab === item.id
                    ? 'text-emerald-700 bg-emerald-50/70 font-semibold'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Authenticated Links */}
            {profile && (
              <>
                <button
                  id="nav-link-dashboard"
                  onClick={() => handleTabClick('dashboard')}
                  className={`px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                    currentTab === 'dashboard'
                      ? 'text-emerald-700 bg-emerald-50/70 font-semibold'
                      : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                  }`}
                >
                  Patient Portal
                </button>
                {isAdmin && (
                  <button
                    id="nav-link-admin"
                    onClick={() => handleTabClick('admin')}
                    className={`px-4 py-2 rounded-lg font-sans text-sm font-medium text-amber-700 hover:bg-amber-50/60 border border-transparent hover:border-amber-100 transition-all duration-200 flex items-center gap-1.5 ${
                      currentTab === 'admin' ? 'bg-amber-50/80 font-semibold border-amber-200/60' : ''
                    }`}
                  >
                    <Shield className="h-3.5 w-3.5" />
                    Admin Panel
                  </button>
                )}
              </>
            )}
          </div>

          {/* Right Header Status / Access Actions */}
          <div className="hidden md:flex items-center space-x-3" id="nav-actions">
            {profile ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center text-right mr-1">
                  <div className="mr-2">
                    <p className="font-sans text-xs font-semibold text-gray-800 leading-tight">
                      {profile.name}
                    </p>
                    <span className={`inline-block font-sans text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      profile.role === 'admin' 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {profile.role}
                    </span>
                  </div>
                  <div className="h-9 w-9 bg-emerald-50 border border-emerald-100/80 text-emerald-700 rounded-full flex items-center justify-center font-bold font-sans text-sm shadow-sm ring-2 ring-emerald-50/50">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                <button
                  id="btn-logout"
                  onClick={logout}
                  className="px-3.5 py-2 hover:bg-rose-50 border border-gray-150 rounded-lg font-sans text-sm text-gray-600 hover:text-rose-600 transition-all duration-150 flex items-center gap-1.5 cursor-pointer"
                  title="Log out session"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                id="btn-sign-in"
                onClick={openLoginModal}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-750 text-white rounded-lg font-sans text-sm font-semibold shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/20 active:scale-95 transition-all duration-150 flex items-center gap-2 cursor-pointer"
              >
                <User className="h-4 w-4" />
                Sign In / Sign Up
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden" id="nav-mobile-trigger">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-emerald-950 hover:bg-emerald-50/80 transition-all focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-emerald-100 px-4 py-4 space-y-1.5 shadow-lg animate-fade-in" id="mobile-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-link-${item.id}`}
              onClick={() => handleTabClick(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg font-sans text-sm font-medium transition-all ${
                currentTab === item.id
                  ? 'text-emerald-700 bg-emerald-50/70 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-600'
              }`}
            >
              {item.label}
            </button>
          ))}

          {profile && (
            <>
              <button
                id="mobile-nav-link-dashboard"
                onClick={() => handleTabClick('dashboard')}
                className={`w-full text-left px-4 py-2.5 rounded-lg font-sans text-sm font-medium transition-all ${
                  currentTab === 'dashboard'
                    ? 'text-emerald-700 bg-emerald-50/70 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Patient Portal
              </button>
              {isAdmin && (
                <button
                  id="mobile-nav-link-admin"
                  onClick={() => handleTabClick('admin')}
                  className={`w-full text-left px-4 py-2.5 rounded-lg font-sans text-sm font-medium text-amber-700 bg-amber-50/30 hover:bg-amber-50 border border-amber-100/50 transition-all flex items-center gap-2 ${
                    currentTab === 'admin' ? 'bg-amber-50 font-bold' : ''
                  }`}
                >
                  <Shield className="h-4 w-4" />
                  Admin Panel
                </button>
              )}
            </>
          )}

          <div className="pt-4 border-t border-emerald-50/80" id="mobile-auth-actions">
            {profile ? (
              <div className="flex flex-col gap-3 px-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center font-bold">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-sans text-xs font-semibold text-gray-800">{profile.name}</p>
                    <p className="font-mono text-[9px] text-gray-500 leading-tight">{profile.email}</p>
                  </div>
                </div>
                <button
                  id="mobile-btn-logout"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 border border-rose-100 text-rose-600 rounded-lg text-sm font-medium hover:bg-rose-50 transition-all flex items-center justify-center gap-1.5"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                id="mobile-btn-sign-in"
                onClick={() => {
                  openLoginModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold shadow-md shadow-emerald-600/10 flex items-center justify-center gap-2"
              >
                <User className="h-4 w-4" />
                Sign In / Sign Up
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
