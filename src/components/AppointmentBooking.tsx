import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, Sparkles, Shield, User, HeartPulse, Stethoscope, AlertCircle } from 'lucide-react';

interface AppointmentBookingProps {
  preselectedDoctorId?: string | null;
  preselectedDepartment?: string | null;
  onSuccess: () => void;
  openLoginModal: () => void;
}

export default function AppointmentBooking({ 
  preselectedDoctorId, 
  preselectedDepartment, 
  onSuccess,
  openLoginModal 
}: AppointmentBookingProps) {
  const { profile, doctors, bookAppointment } = useAuth();
  
  const [selectedDoctorId, setSelectedDoctorId] = useState(preselectedDoctorId || '');
  const [selectedDept, setSelectedDept] = useState(preselectedDepartment || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-fill or synchronize inputs when pre-selections change
  useEffect(() => {
    if (preselectedDoctorId) {
      setSelectedDoctorId(preselectedDoctorId);
      const doc = doctors.find(d => d.id === preselectedDoctorId);
      if (doc) {
        setSelectedDept(doc.department);
      }
    } else if (preselectedDepartment) {
      setSelectedDept(preselectedDepartment);
      // Pick first doctor in this department
      const firstDoc = doctors.find(d => d.department === preselectedDepartment);
      if (firstDoc) {
        setSelectedDoctorId(firstDoc.id);
      } else {
        setSelectedDoctorId('');
      }
    }
  }, [preselectedDoctorId, preselectedDepartment, doctors]);

  // Adjust preselected doctor on department change
  const handleDepartmentChange = (deptName: string) => {
    setSelectedDept(deptName);
    const firstDoc = doctors.find(d => d.department === deptName);
    if (firstDoc) {
      setSelectedDoctorId(firstDoc.id);
    } else {
      setSelectedDoctorId('');
    }
  };

  const handleDoctorChange = (docId: string) => {
    setSelectedDoctorId(docId);
    const doc = doctors.find(d => d.id === docId);
    if (doc) {
      setSelectedDept(doc.department);
    }
  };

  const TIME_SLOTS = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  const DEPARTMENTS = Array.from(new Set(doctors.map(d => d.department)));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) {
      openLoginModal();
      return;
    }

    if (!selectedDoctorId || !selectedDept || !date || !time || !reason.trim()) {
      setError('Please provide all necessary appointment details.');
      return;
    }

    setError('');
    setLoading(true);

    const docObj = doctors.find(d => d.id === selectedDoctorId);
    if (!docObj) {
      setError('Selected doctor records cannot be resolved.');
      setLoading(false);
      return;
    }

    try {
      await bookAppointment({
        patientName: profile.name,
        patientEmail: profile.email,
        doctorId: selectedDoctorId,
        doctorName: docObj.name,
        department: selectedDept,
        date,
        time,
        reason: reason.trim()
      });
      
      // Clear values upon success
      setDate('');
      setTime('');
      setReason('');
      onSuccess();
    } catch (err: any) {
      setError('Failed to book. Please verify your connection limits.');
    } finally {
      setLoading(false);
    }
  };

  // Get current date in YYYY-MM-DD format to prevent past bookings
  const getMinDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <div className="max-w-xl mx-auto bg-white border border-emerald-100 rounded-3xl shadow-xl overflow-hidden" id="booking-widget">
      <div className="p-6 sm:p-8 bg-emerald-900 text-white relative">
        <div className="absolute top-0 right-0 p-12 bg-emerald-800/40 rounded-full blur-xl -mr-6"></div>
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-2.5 bg-emerald-800/80 text-emerald-300 rounded-xl">
            <HeartPulse className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h2 className="font-sans font-extrabold text-xl leading-none">Schedule Diagnostic Consult</h2>
            <p className="font-mono text-[9px] text-emerald-200 mt-1 uppercase tracking-widest font-bold">24hr Secure Allocation</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {!profile ? (
          <div className="text-center py-8 space-y-4" id="booking-unauthenticated-prompt">
            <div className="p-3 bg-amber-50 rounded-full inline-block text-amber-600 mx-auto">
              <AlertCircle className="h-8 w-8" />
            </div>
            <h3 className="font-sans font-bold text-base text-emerald-950">Patient Authentication Required</h3>
            <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto">
              Please log in or create a temporary guest profile to securely link clinical consultation records to your email.
            </p>
            <button
              id="booking-btn-force-login"
              onClick={openLoginModal}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-sans text-xs font-bold shadow-md shadow-emerald-600/10 cursor-pointer"
            >
              Sign In to Book Appointment
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" id="booking-form">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-750 text-xs rounded-xl flex items-start gap-2 animate-fade-in" id="booking-form-error">
                <AlertCircle className="h-4 w-4 text-rose-550 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Department Input */}
            <div>
              <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                Select Department Division
              </label>
              <select
                id="booking-select-dept"
                value={selectedDept}
                onChange={(e) => handleDepartmentChange(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-sm outline-none transition-all focus:border-emerald-500"
              >
                <option value="">-- Select department --</option>
                {DEPARTMENTS.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            {/* Doctor Input */}
            <div>
              <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                Select Consulting Doctor
              </label>
              <select
                id="booking-select-doctor"
                value={selectedDoctorId}
                onChange={(e) => handleDoctorChange(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-sm outline-none transition-all focus:border-emerald-500"
              >
                <option value="">-- Select specialist --</option>
                {doctors
                  .filter(d => !selectedDept || d.department === selectedDept)
                  .map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                  ))}
              </select>
            </div>

            {/* Date Selection */}
            <div>
              <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                Consultation Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="booking-date-input"
                  type="date"
                  min={getMinDate()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none transition-all focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Time Slot Selection */}
            <div>
              <label className="block font-sans text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">
                Select Available Consultation Time
              </label>
              <div className="grid grid-cols-3 gap-1.5" id="booking-time-grid">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`py-2 text-xs font-sans font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                      time === slot
                        ? 'bg-emerald-700 text-white border-emerald-800'
                        : 'bg-white border-emerald-100/50 hover:border-emerald-300 text-gray-700 hover:bg-emerald-50/10'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Reason for Appointment */}
            <div>
              <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                Reason for Appointment / Clinical Notes
              </label>
              <textarea
                id="booking-reason-textarea"
                rows={3}
                placeholder="Briefly state symptoms, clinical history, or diagnostic tests needed..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 resize-none transition-all"
              />
            </div>

            {/* Book Now button */}
            <div className="pt-2">
              <button
                id="booking-btn-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-sm font-bold rounded-xl shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/25 transition-all text-center flex items-center justify-center gap-2 cursor-pointer disabled:bg-emerald-400 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Executing Secure Booking...
                  </>
                ) : (
                  <>
                    <Clock className="h-4 w-4" />
                    Submit Diagnostic Appointment
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
