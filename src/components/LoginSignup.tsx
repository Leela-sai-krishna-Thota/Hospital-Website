import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { HeartPulse, Mail, Shield, User, Sparkles, Key, AlertCircle, Eye, CornerDownRight } from 'lucide-react';

interface LoginSignupProps {
  onSuccess: () => void;
  onClose: () => void;
}

export default function LoginSignup({ onSuccess, onClose }: LoginSignupProps) {
  const { loginWithGoogle, loginAsGuest, firebaseActive } = useAuth();
  
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState<'patient' | 'admin'>('patient');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const BOOTSTRAPPED_ADMIN_EMAIL = 'thotaleelasaikrishna@gmail.com';

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      setErrorMessage('Please provide an email and name.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      // If user logs in with the exact admin email, we force 'admin' role
      const finalRole = userEmail === BOOTSTRAPPED_ADMIN_EMAIL ? 'admin' : userRole;
      await loginAsGuest(userName.trim(), userEmail.trim(), finalRole);
      onSuccess();
      onClose();
    } catch (err) {
      setErrorMessage('Login sync failed.');
    } finally {
      setLoading(false);
    }
  };

  const handlePreloadAccount = async (role: 'patient' | 'admin') => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      if (role === 'admin') {
        await loginAsGuest('Leela Sai Krishna', BOOTSTRAPPED_ADMIN_EMAIL, 'admin');
      } else {
        await loginAsGuest('Sarah Connor', 'sarah.connor@example.com', 'patient');
      }
      onSuccess();
      onClose();
    } catch (err) {
      setErrorMessage('Guest login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSubmit = async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      await loginWithGoogle();
      onSuccess();
      onClose();
    } catch (err) {
      setErrorMessage('Google popup sign-in declined.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="login-modal-overlay">
      {/* Blurred background backing */}
      <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Actual Card container */}
      <div className="bg-white border border-emerald-50 rounded-3xl overflow-hidden shadow-2xl w-full max-w-md relative z-10 animate-fade-in" id="login-card">
        {/* Banner */}
        <div className="p-6 bg-emerald-900 text-white relative">
          <div className="absolute top-0 right-0 p-10 bg-emerald-800/40 rounded-full blur-xl -mr-4"></div>
          <div className="flex justify-between items-start relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-800/80 rounded-xl text-emerald-300">
                <HeartPulse className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <h2 className="font-sans font-extrabold text-lg leading-none">Hospital Portal Access</h2>
                <p className="font-mono text-[9px] text-emerald-250 mt-1 uppercase tracking-widest font-extrabold">Secure Patient & Doctor Gateway</p>
              </div>
            </div>
            <button
              id="login-close-btn"
              onClick={onClose}
              className="p-1 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-850 transition-all font-sans text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Close ✕
            </button>
          </div>
        </div>

        {/* Card content */}
        <div className="p-6 sm:p-8 space-y-5">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-850 text-xs rounded-xl flex items-start gap-1.5" id="login-error-alert">
              <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Quick Preload shortcuts */}
          <div className="space-y-2">
            <p className="font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">Test Demonstration Access</p>
            <div className="grid grid-cols-2 gap-2" id="preload-buttons-grid">
              <button
                type="button"
                id="btn-preload-patient"
                onClick={() => handlePreloadAccount('patient')}
                className="p-2.5 border border-emerald-100 hover:bg-emerald-50/20 rounded-xl text-center font-sans text-xs font-semibold text-emerald-800 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <User className="h-3.5 w-3.5 text-emerald-600" />
                Demo Patient
              </button>
              <button
                type="button"
                id="btn-preload-admin"
                onClick={() => handlePreloadAccount('admin')}
                className="p-2.5 border border-amber-100 hover:bg-amber-50/20 rounded-xl text-center font-sans text-xs font-semibold text-amber-800 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                title={`Sign in with bootstrapped admin email: ${BOOTSTRAPPED_ADMIN_EMAIL}`}
              >
                <Shield className="h-3.5 w-3.5 text-amber-600" />
                Demo Admin
              </button>
            </div>
          </div>

          <div className="relative flex py-1 items-center" id="login-or-divider">
            <div className="flex-grow border-t border-emerald-55 border-emerald-50"></div>
            <span className="flex-shrink mx-3 text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest">Or enter credentials</span>
            <div className="flex-grow border-t border-emerald-55 border-emerald-50"></div>
          </div>

          <form onSubmit={handleCustomSubmit} className="space-y-4" id="custom-login-form">
            {/* Name */}
            <div>
              <label className="block font-sans text-xs font-bold text-gray-650 text-gray-650 mb-1.5 uppercase tracking-wider">
                Full Patient Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="login-name-input"
                  type="text"
                  placeholder="e.g. Sarah Connor"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                  className="w-full pl-9 pr-4 py-2 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all text-gray-800"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block font-sans text-xs font-bold text-gray-650 mb-1.5 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="login-email-input"
                  type="email"
                  placeholder="e.g. sarah.connor@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  required
                  className="w-full pl-9 pr-4 py-2 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all text-gray-850"
                />
              </div>
              <p className="font-mono text-[9px] text-gray-400 mt-1 leading-normal">
                Use <strong className="text-emerald-800 font-extrabold">{BOOTSTRAPPED_ADMIN_EMAIL}</strong> to trigger the complete administrative dashboard view.
              </p>
            </div>

            {/* Role indicator selector (hidden or restricted if admin email typed) */}
            {userEmail !== BOOTSTRAPPED_ADMIN_EMAIL && (
              <div className="bg-emerald-50/20 p-3 rounded-xl border border-emerald-50/35">
                <label className="block font-sans text-[10px] font-bold text-emerald-800 mb-1 uppercase tracking-wider">
                  Registration Access Classification
                </label>
                <div className="flex gap-4" id="role-selector-radios">
                  <label className="flex items-center gap-1.5 text-xs font-sans font-semibold text-gray-700 cursor-pointer">
                    <input
                      id="radio-role-patient"
                      type="radio"
                      name="userRole"
                      checked={userRole === 'patient'}
                      onChange={() => setUserRole('patient')}
                      className="text-emerald-650 focus:ring-emerald-500 text-emerald-600 cursor-pointer"
                    />
                    Patient Profile
                  </label>
                  <label className="flex items-center gap-1.5 text-xs font-sans font-semibold text-gray-700 cursor-pointer">
                    <input
                      id="radio-role-admin"
                      type="radio"
                      name="userRole"
                      checked={userRole === 'admin'}
                      onChange={() => setUserRole('admin')}
                      className="text-emerald-650 focus:ring-emerald-500 text-emerald-600 cursor-pointer"
                    />
                    Admin Profile
                  </label>
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              id="btn-login-submit"
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold rounded-xl shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:bg-emerald-400"
            >
              {loading ? 'Processing Portal Access...' : 'Sign In To Hospital Portal'}
            </button>
          </form>

          {/* Real Google Auth */}
          {firebaseActive && (
            <div className="space-y-2" id="firebase-google-auth-container">
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-emerald-50"></div>
                <span className="flex-shrink mx-3 text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest">Or Google Secure Sign-In</span>
                <div className="flex-grow border-t border-emerald-50"></div>
              </div>
              
              <button
                id="btn-login-google"
                type="button"
                onClick={handleGoogleSubmit}
                disabled={loading}
                className="w-full py-2.5 border border-emerald-100 hover:bg-emerald-50/15 text-emerald-900 font-sans text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                Continue with Google Account
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
