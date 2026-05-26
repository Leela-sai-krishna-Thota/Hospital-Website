import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Departments from './components/Departments';
import DoctorsList from './components/DoctorsList';
import AppointmentBooking from './components/AppointmentBooking';
import PatientDashboard from './components/PatientDashboard';
import AdminPanel from './components/AdminPanel';
import LoginSignup from './components/LoginSignup';
import { HeartPulse, Database, Terminal, ShieldCheck, Calendar, Info, Activity } from 'lucide-react';

function AppContent() {
  const { profile, firebaseActive, loading } = useAuth();
  
  // Navigation State
  const [currentTab, setCurrentTab] = useState('home');
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Filter and pre-selection overlays for the booking flow
  const [preselectedDocId, setPreselectedDocId] = useState<string | null>(null);
  const [preselectedDept, setPreselectedDept] = useState<string | null>(null);
  
  // Specialty filter trigger for DoctorsList
  const [overrideDeptFilter, setOverrideDeptFilter] = useState('');

  // Handle opening booking from various views
  const triggerBookingWithDoctor = (docId: string) => {
    setPreselectedDocId(docId);
    setPreselectedDept(null);
    setCurrentTab('booking');
  };

  const triggerBookingWithDepartment = (deptName: string) => {
    setPreselectedDept(deptName);
    setPreselectedDocId(null);
    setCurrentTab('booking');
  };

  const triggerDoctorExploreWithFilter = (deptName: string) => {
    setOverrideDeptFilter(deptName);
    setCurrentTab('doctors');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center items-center gap-4 text-emerald-800" id="app-loading-state">
        <svg className="animate-spin h-10 w-10 text-emerald-650" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span className="font-sans font-bold text-sm tracking-wide">Syncing Clinical Directories...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between" id="hospital-app">
      <div>
        {/* System Credentials Guidance Banner */}
        <div className="bg-emerald-950 text-white py-2 px-4 border-b border-emerald-900" id="system-status-banner">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[10.5px] font-sans">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${firebaseActive ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              <p className="font-medium text-emerald-100">
                {firebaseActive ? (
                  <><strong>Cloud Native Activated</strong>: Real-time cloud synchronization synced to Firestore database.</>
                ) : (
                  <><strong>Demonstration Fallback</strong>: Connected via offline-first Local Storage storage. Open the Firestore UI state to load live project keys.</>
                )}
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded border border-white/10 font-mono text-[9.5px]">
              <Database className="h-3.5 w-3.5 text-emerald-300" />
              <span>Admin: thotaleelasaikrishna@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Header navigation bar */}
        <Navbar 
          currentTab={currentTab} 
          setCurrentTab={(tab) => {
            // Clear selections when traversing tabs directly
            if (tab !== 'booking') {
              setPreselectedDocId(null);
              setPreselectedDept(null);
            }
            if (tab !== 'doctors') {
              setOverrideDeptFilter('');
            }
            setCurrentTab(tab);
          }}
          openLoginModal={() => setLoginModalOpen(true)}
        />

        {/* Active Page View Wrapper */}
        <main className="pb-16" id="app-main-content">
          {currentTab === 'home' && (
            <Hero 
              onBookClick={() => setCurrentTab('booking')}
              onExploreDoctors={() => setCurrentTab('doctors')}
              onExploreDepartments={() => setCurrentTab('departments')}
            />
          )}

          {currentTab === 'departments' && (
            <Departments 
              onSelectDepartment={triggerDoctorExploreWithFilter}
              onBookInCategory={triggerBookingWithDepartment}
            />
          )}

          {currentTab === 'doctors' && (
            <DoctorsList 
              onBookClick={triggerBookingWithDoctor}
              overrideDepartmentFilter={overrideDeptFilter}
            />
          )}

          {currentTab === 'booking' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="booking-container">
              <AppointmentBooking 
                preselectedDoctorId={preselectedDocId}
                preselectedDepartment={preselectedDept}
                onSuccess={() => setCurrentTab('dashboard')}
                openLoginModal={() => setLoginModalOpen(true)}
              />
            </div>
          )}

          {currentTab === 'dashboard' && (
            profile ? (
              <PatientDashboard />
            ) : (
              <div className="max-w-md mx-auto py-16 px-4" id="dashboard-logged-out">
                <div className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-md">
                  <div className="p-3 bg-emerald-50 rounded-full inline-block text-emerald-700">
                    <HeartPulse className="h-8 w-8" />
                  </div>
                  <h2 className="font-sans font-extrabold text-lg text-emerald-950">Patient Portal</h2>
                  <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto">
                    Please log into your medical profile or create a test credentials token to securely access reports, review doctor notes, and check consult status.
                  </p>
                  <button
                    id="dashboard-btn-prompt-login"
                    onClick={() => setLoginModalOpen(true)}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-semibold rounded-xl"
                  >
                    Log In to Access Workspace
                  </button>
                </div>
              </div>
            )
          )}

          {currentTab === 'admin' && (
            profile?.role === 'admin' ? (
              <AdminPanel />
            ) : (
              <div className="max-w-md mx-auto py-16 px-4" id="admin-logged-out">
                <div className="bg-white border border-rose-100 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-md">
                  <div className="p-3 bg-rose-50 rounded-full inline-block text-rose-600">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <h2 className="font-sans font-extrabold text-lg text-rose-950">Restricted Administration</h2>
                  <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto">
                    Security Policy Violation: Your account role does not possess the correct clearance level. Please log out and sign in as a Demo Admin or verify email settings.
                  </p>
                  <button
                    id="admin-btn-prompt-login"
                    onClick={() => setLoginModalOpen(true)}
                    className="w-full py-2.5 bg-emerald-900 hover:bg-emerald-950 text-white font-sans text-xs font-semibold rounded-xl"
                  >
                    Authenticate as Administrator
                  </button>
                </div>
              </div>
            )
          )}
        </main>
      </div>

      {/* Persistent Page Footer */}
      <footer className="bg-emerald-950 border-t border-emerald-900 py-8 px-4 text-emerald-100 relative z-20" id="hospital-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left text-xs font-sans">
          <div className="space-y-3">
            <div className="flex items-center">
              <div className="p-1.5 bg-emerald-900 rounded-lg text-emerald-400 mr-2 border border-emerald-800">
                <HeartPulse className="h-4.5 w-4.5" />
              </div>
              <span className="font-sans font-extrabold text-sm text-white tracking-tight">GreenLife General Hospital</span>
            </div>
            <p className="text-emerald-250 leading-relaxed text-gray-400 max-w-xs">
              Delivering high-integrity medical services, advanced diagnostic tools, and state-of-the-art clinic scheduling software.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-emerald-400">Hours of Emergency Operations</h4>
            <p className="text-gray-400">Outpatient: 08:00 AM – 06:00 PM (Mon-Sat)</p>
            <p className="text-gray-400">Emergency trauma unit: open 24/7/365</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-emerald-400">Clinical Legal Disclaimer</h4>
            <p className="text-gray-400 leading-normal">
              This terminal portal holds simulated diagnostics and patient records. Backed up safely via client-authorized Firebase rules.
            </p>
          </div>
        </div>
      </footer>

      {/* Login Portal Overlay Modal */}
      {loginModalOpen && (
        <LoginSignup 
          onSuccess={() => {}} 
          onClose={() => setLoginModalOpen(false)} 
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
