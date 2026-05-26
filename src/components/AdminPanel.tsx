import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Users, Calendar, Stethoscope, AlertCircle, Plus, Sparkles, Check, Trash, FileSpreadsheet, Ban, UserCheck, Eye, Search, Filter, RefreshCw, UserPlus } from 'lucide-react';
import { Appointment, Doctor } from '../types';

export default function AdminPanel() {
  const { 
    appointments, 
    doctors, 
    updateAppointmentStatus, 
    addDoctor 
  } = useAuth();

  const [activeSubTab, setActiveSubTab] = useState<'appointments' | 'doctors' | 'patients'>('appointments');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Doctor Form States
  const [showDocForm, setShowDocForm] = useState(false);
  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('');
  const [docDept, setDocDept] = useState('Cardiology');
  const [docExp, setDocExp] = useState('');
  const [docBio, setDocBio] = useState('');
  const [docAvail, setDocAvail] = useState('');
  const [docImage, setDocImage] = useState('https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80');
  
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [savingDoc, setSavingDoc] = useState(false);

  // Stats calculation
  const stats = useMemo(() => {
    return {
      total: appointments.length,
      pending: appointments.filter(a => a.status === 'pending').length,
      confirmed: appointments.filter(a => a.status === 'confirmed').length,
      completed: appointments.filter(a => a.status === 'completed').length,
      doctorsCount: doctors.length
    };
  }, [appointments, doctors]);

  // Extract all distinct patients based on current appointments safely
  const patients = useMemo(() => {
    const list: { name: string; email: string; appointmentCount: number; lastVisit: string }[] = [];
    const patientMap = new Map<string, { name: string; email: string; count: number; lastDate: string }>();

    appointments.forEach(app => {
      const existing = patientMap.get(app.patientEmail);
      const appDate = app.date;
      if (existing) {
        existing.count += 1;
        if (appDate > existing.lastDate) {
          existing.lastDate = appDate;
        }
      } else {
        patientMap.set(app.patientEmail, {
          name: app.patientName,
          email: app.patientEmail,
          count: 1,
          lastDate: appDate
        });
      }
    });

    patientMap.forEach((val) => {
      list.push({
        name: val.name,
        email: val.email,
        appointmentCount: val.count,
        lastVisit: val.lastDate
      });
    });

    return list;
  }, [appointments]);

  // Handle filter/search of appointments
  const filteredAppointments = useMemo(() => {
    return appointments.filter(app => {
      const matchStatus = statusFilter === 'all' || app.status === statusFilter;
      const matchSearch = app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [appointments, statusFilter, searchTerm]);

  // Handle saving doctors
  const handleSaveDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim() || !docSpecialty.trim() || !docExp.trim() || !docBio.trim() || !docAvail.trim()) {
      setFormError('Please input all physician fields.');
      return;
    }

    setSavingDoc(true);
    setFormError('');

    try {
      await addDoctor({
        name: docName.trim(),
        specialty: docSpecialty.trim(),
        department: docDept,
        experience: docExp.trim(),
        bio: docBio.trim(),
        availability: docAvail.trim(),
        rating: '4.8',
        image: docImage
      });

      setFormSuccess('Doctor added and synced across all directories!');
      setDocName('');
      setDocSpecialty('');
      setDocExp('');
      setDocBio('');
      setDocAvail('');
      
      setTimeout(() => {
        setFormSuccess('');
        setShowDocForm(false);
      }, 2000);

    } catch (err) {
      setFormError('Could not sync doctor database records.');
    } finally {
      setSavingDoc(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="admin-console">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-emerald-50/80 pb-5 mb-8" id="admin-title-row">
        <div className="space-y-1">
          <p className="font-mono text-[9px] text-amber-600 uppercase tracking-widest font-extrabold flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5" /> High-Security Admin Control Panel
          </p>
          <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-emerald-950 tracking-tight">
            Hospital System Dashboard
          </h1>
          <p className="font-sans text-xs text-gray-500">
            Secure administrative desk modifying medical schedules, managing physicians, and listing clinical accounts.
          </p>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8" id="admin-kpis-grid">
        <div className="p-4 bg-white border border-emerald-50 rounded-2xl shadow-sm text-center">
          <p className="font-sans text-[11px] font-semibold text-gray-450 text-gray-400 uppercase tracking-wider leading-none">Total Bookings</p>
          <p className="font-mono text-2xl font-extrabold text-emerald-950 mt-2">{stats.total}</p>
        </div>
        <div className="p-4 bg-white border border-emerald-50 rounded-2xl shadow-sm text-center border-l-4 border-l-amber-500">
          <p className="font-sans text-[11px] font-semibold text-amber-700 uppercase tracking-wider leading-none">Pending Checks</p>
          <p className="font-mono text-2xl font-extrabold text-amber-900 mt-2">{stats.pending}</p>
        </div>
        <div className="p-4 bg-white border border-emerald-50 rounded-2xl shadow-sm text-center border-l-4 border-l-sky-500">
          <p className="font-sans text-[11px] font-semibold text-sky-700 uppercase tracking-wider leading-none">Confirmed Slots</p>
          <p className="font-mono text-2xl font-extrabold text-sky-950 mt-2">{stats.confirmed}</p>
        </div>
        <div className="p-4 bg-white border border-emerald-50 rounded-2xl shadow-sm text-center border-l-4 border-l-emerald-500">
          <p className="font-sans text-[11px] font-semibold text-emerald-700 uppercase tracking-wider leading-none">Complete Visits</p>
          <p className="font-mono text-2xl font-extrabold text-emerald-950 mt-2">{stats.completed}</p>
        </div>
        <div className="col-span-2 md:col-span-1 p-4 bg-white border border-emerald-50 rounded-2xl shadow-sm text-center">
          <p className="font-sans text-[11px] font-semibold text-gray-450 text-gray-400 uppercase tracking-wider leading-none">Active Staff</p>
          <p className="font-mono text-2xl font-extrabold text-emerald-950 mt-2">{stats.doctorsCount}</p>
        </div>
      </div>

      {/* Navigation Subtabs */}
      <div className="flex justify-between items-center border-b border-emerald-50/85 pb-3 mb-6" id="admin-tabs">
        <div className="flex space-x-1.5 p-1 bg-emerald-50/30 border border-emerald-100/10 rounded-xl" id="admin-subtabs">
          <button
            id="admin-tab-appointments"
            onClick={() => setActiveSubTab('appointments')}
            className={`px-4 py-2 text-xs font-sans font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'appointments'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-gray-600 hover:text-emerald-700'
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            Manage Schedulers ({appointments.length})
          </button>
          <button
            id="admin-tab-doctors"
            onClick={() => setActiveSubTab('doctors')}
            className={`px-4 py-2 text-xs font-sans font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'doctors'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-gray-600 hover:text-emerald-700'
            }`}
          >
            <Stethoscope className="h-3.5 w-3.5" />
            Active Doctors ({doctors.length})
          </button>
          <button
            id="admin-tab-patients"
            onClick={() => setActiveSubTab('patients')}
            className={`px-4 py-2 text-xs font-sans font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'patients'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-gray-600 hover:text-emerald-700'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Patients Directory ({patients.length})
          </button>
        </div>

        {activeSubTab === 'doctors' && (
          <button
            id="admin-btn-trigger-doc-form"
            onClick={() => setShowDocForm(!showDocForm)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-sans text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {showDocForm ? <Ban className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
            {showDocForm ? 'Cancel Form' : 'Add Hospital Doctor'}
          </button>
        )}
      </div>

      {/* Main Administrative Views */}
      <div id="admin-active-view-container">
        
        {/* VIEW 1: APPOINTMENTS FILTERING & STATE MODIFICATION */}
        {activeSubTab === 'appointments' && (
          <div className="space-y-6" id="admin-appointments-console">
            {/* Search and Filters Strip */}
            <div className="p-4 bg-white border border-emerald-100 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between" id="appointments-filter-strip">
              <div className="relative w-full md:max-w-xs">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                <input
                  id="admin-schedulers-search"
                  type="text"
                  placeholder="Filter by patient, expert, or ref ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50/55 hover:bg-gray-50 border border-emerald-100 focus:border-emerald-500 rounded-lg font-sans text-xs outline-none transition-all"
                />
              </div>

              {/* Status Filters */}
              <div className="flex flex-wrap gap-1 w-full md:w-auto overflow-x-auto" id="appointments-filter-buttons">
                {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((filter) => (
                  <button
                    key={filter}
                    id={`btn-filter-status-${filter}`}
                    onClick={() => setStatusFilter(filter)}
                    className={`px-3 py-1.5 text-xs font-sans font-bold rounded-lg transition-all capitalize whitespace-nowrap cursor-pointer ${
                      statusFilter === filter
                        ? 'bg-emerald-800 text-white'
                        : 'bg-emerald-50/50 hover:bg-emerald-50 text-emerald-800 border border-emerald-100/25'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* List Table / Cards */}
            {filteredAppointments.length > 0 ? (
              <div className="bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm" id="admin-appointments-list">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-emerald-50">
                    <thead className="bg-gray-50/50">
                      <tr>
                        <th className="px-6 py-4 text-left font-sans text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Ref ID</th>
                        <th className="px-6 py-4 text-left font-sans text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Patient</th>
                        <th className="px-6 py-4 text-left font-sans text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Specialist / Division</th>
                        <th className="px-6 py-4 text-left font-sans text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Consult Date / Slot</th>
                        <th className="px-6 py-4 text-left font-sans text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Status</th>
                        <th className="px-6 py-4 text-right font-sans text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-50">
                      {filteredAppointments.map((app) => (
                        <tr key={app.id} id={`row-app-${app.id}`} className="hover:bg-gray-50/40 transition-colors">
                          {/* Ref ID */}
                          <td className="px-6 py-4 whitespace-nowrap font-mono text-xs text-emerald-950 font-bold">
                            {app.id}
                          </td>
                          {/* Patient name & email */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <p className="font-sans text-xs font-semibold text-gray-800 leading-snug">{app.patientName}</p>
                            <span className="font-mono text-[10px] text-gray-400 block mt-0.5">{app.patientEmail}</span>
                          </td>
                          {/* Doctor / dept */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <p className="font-sans text-xs font-semibold text-emerald-900 leading-snug">{app.doctorName}</p>
                            <span className="font-sans text-[10px] text-gray-500 block">{app.department}</span>
                          </td>
                          {/* Date / slot */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <p className="font-sans text-xs font-semibold text-gray-700 leading-snug">{app.date}</p>
                            <span className="font-sans text-[10.5px] text-gray-500 block font-bold">{app.time}</span>
                          </td>
                          {/* Real-time status badge */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-sans font-extrabold uppercase border ${
                              app.status === 'pending' ? 'bg-amber-100 text-amber-800 border-amber-250/20' :
                              app.status === 'confirmed' ? 'bg-sky-100 text-sky-850 border-sky-250/20' :
                              app.status === 'completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-250/20' :
                              'bg-rose-100 text-rose-800 border-rose-250/20'
                            }`}>
                              {app.status}
                            </span>
                          </td>
                          {/* Interactive Status Actions */}
                          <td className="px-6 py-4 whitespace-nowrap text-right space-x-1.5">
                            {app.status === 'pending' && (
                              <button
                                id={`btn-approve-app-${app.id}`}
                                onClick={() => updateAppointmentStatus(app.id, 'confirmed')}
                                className="px-2 py-1 bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white rounded-lg text-[10px] font-bold font-sans transition-all cursor-pointer border border-sky-100"
                              >
                                Confirm
                              </button>
                            )}
                            {app.status === 'confirmed' && (
                              <button
                                id={`btn-complete-app-${app.id}`}
                                onClick={() => updateAppointmentStatus(app.id, 'completed')}
                                className="px-2 py-1 bg-emerald-55 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white rounded-lg text-[10px] font-bold font-sans transition-all cursor-pointer border border-emerald-100"
                              >
                                Complete
                              </button>
                            )}
                            {app.status !== 'completed' && app.status !== 'cancelled' && (
                              <button
                                id={`btn-cancel-app-${app.id}`}
                                onClick={() => updateAppointmentStatus(app.id, 'cancelled')}
                                className="px-2 py-1 bg-rose-50 hover:bg-rose-605 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white rounded-lg text-[10px] font-bold font-sans transition-all cursor-pointer border border-rose-100"
                              >
                                Cancel
                              </button>
                            )}
                            {(app.status === 'completed' || app.status === 'cancelled') && (
                              <span className="font-sans text-[10px] text-gray-400 font-medium">No actions</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-emerald-50/10 border border-dashed border-emerald-150 rounded-2xl p-6" id="appointments-no-results">
                <p className="font-sans text-sm text-gray-500">
                  No appointments match status "{statusFilter}" or search query "{searchTerm}".
                </p>
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: ACTIVE DOCTORS DIRECTORY & ADD PHYSICIAN FORM */}
        {activeSubTab === 'doctors' && (
          <div className="space-y-6" id="admin-doctors-console">
            
            {/* Conditional Add Doctor Form Panel */}
            {showDocForm && (
              <div className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-md space-y-5 animate-fade-in relative z-10" id="add-doctor-panel">
                <div className="border-b border-emerald-50 pb-3">
                  <h2 className="font-sans font-extrabold text-base text-emerald-950">Add Qualified Staff Doctor</h2>
                  <p className="font-sans text-xs text-gray-500">Scale the clinical directory by registering specialized board-certified physicians.</p>
                </div>

                <form onSubmit={handleSaveDoctor} className="space-y-4">
                  {formError && (
                    <div className="p-3 bg-rose-55 bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl" id="doc-form-error">
                      {formError}
                    </div>
                  )}
                  {formSuccess && (
                    <div className="p-3 bg-emerald-100 text-emerald-800 text-xs rounded-xl flex items-center gap-1.5 font-bold" id="doc-form-success">
                      <Check className="h-4 w-4" />
                      {formSuccess}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Doctor name */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-650 text-gray-600 mb-1.5 uppercase tracking-wider">
                        Full Doctor Name
                      </label>
                      <input
                        id="form-doc-name"
                        type="text"
                        placeholder="e.g. Dr. Arthur Pendelton"
                        value={docName}
                        onChange={(e) => setDocName(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>

                    {/* Department */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-650 text-gray-600 mb-1.5 uppercase tracking-wider">
                        Department Location
                      </label>
                      <select
                        id="form-doc-dept"
                        value={docDept}
                        onChange={(e) => setDocDept(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      >
                        <option value="Cardiology">Cardiology</option>
                        <option value="Pediatrics">Pediatrics</option>
                        <option value="Neurology">Neurology</option>
                        <option value="Orthopedics">Orthopedics</option>
                        <option value="Dermatology">Dermatology</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Specialty */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-650 text-gray-600 mb-1.5 uppercase tracking-wider">
                        Clinical Specialty
                      </label>
                      <input
                        id="form-doc-specialty"
                        type="text"
                        placeholder="e.g. Congenital Heart Schedulers"
                        value={docSpecialty}
                        onChange={(e) => setDocSpecialty(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>

                    {/* Experience years */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-650 text-gray-600 mb-1.5 uppercase tracking-wider">
                        Experience Terms (Years)
                      </label>
                      <input
                        id="form-doc-experience"
                        type="text"
                        placeholder="e.g. 15 years"
                        value={docExp}
                        onChange={(e) => setDocExp(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Availability */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-650 text-gray-600 mb-1.5 uppercase tracking-wider">
                        Availability Days
                      </label>
                      <input
                        id="form-doc-availability"
                        type="text"
                        placeholder="e.g. Mon, Wed, Fri"
                        value={docAvail}
                        onChange={(e) => setDocAvail(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>

                    {/* Portrait picture URL */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-650 text-gray-600 mb-1.5 uppercase tracking-wider">
                        Portrait Image Link (Placeholder Default Attached)
                      </label>
                      <input
                        id="form-doc-image-link"
                        type="text"
                        value={docImage}
                        onChange={(e) => setDocImage(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Biography */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-gray-650 text-gray-600 mb-1.5 uppercase tracking-wider">
                      Specialist Biography Summary
                    </label>
                    <textarea
                      id="form-doc-bio"
                      rows={2}
                      placeholder="Brief summary of clinical achievements, research credits, and education history..."
                      value={docBio}
                      onChange={(e) => setDocBio(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all resize-none"
                    />
                  </div>

                  {/* Form Submission Buttons */}
                  <div className="flex justify-end gap-2.5 pt-1">
                    <button
                      id="btn-doc-form-close"
                      type="button"
                      onClick={() => setShowDocForm(false)}
                      className="px-4 py-2 border border-emerald-100 hover:bg-gray-50 rounded-xl text-xs font-bold text-emerald-800"
                    >
                      Dismiss Form
                    </button>
                    <button
                      id="btn-doc-form-save"
                      type="submit"
                      disabled={savingDoc}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      {savingDoc ? 'Saving Staff Catalog...' : 'Save Doctor Profile'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Doctors database grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="admin-doctors-grid">
              {doctors.map((doc) => (
                <div key={doc.id} className="p-5 bg-white border border-emerald-50 rounded-2xl shadow-sm flex items-start gap-4" id={`admin-doc-item-${doc.id}`}>
                  <div className="h-12 w-12 rounded-xl bg-emerald-50/45 border border-emerald-100/50 overflow-hidden shrink-0">
                    <img src={doc.image} alt={doc.name} className="h-full w-full object-cover object-center" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-sm text-emerald-950 leading-tight">{doc.name}</h3>
                    <p className="font-sans text-[11px] font-semibold text-emerald-700 mt-0.5">{doc.specialty}</p>
                    <p className="font-sans text-[10px] text-gray-500 mt-1 uppercase tracking-wider leading-none">{doc.department} Division</p>
                    
                    <div className="mt-3 text-[10px] font-sans text-gray-400 font-medium space-y-1">
                      <p>Experience: <strong className="text-gray-700 font-bold">{doc.experience}</strong></p>
                      <p>Availability: <strong className="text-gray-700 font-bold">{doc.availability}</strong></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: PATIENTS DIRECTORY TABLE */}
        {activeSubTab === 'patients' && (
          <div className="space-y-6" id="admin-patients-console">
            {patients.length > 0 ? (
              <div className="bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm shadow-emerald-600/5" id="admin-patients-list-table">
                <table className="min-w-full divide-y divide-emerald-50">
                  <thead className="bg-gray-50/50 font-sans text-[10px] font-extrabold uppercase tracking-wider text-gray-400 text-left">
                    <tr>
                      <th className="px-6 py-4">Patient Name</th>
                      <th className="px-6 py-4">Associated Email</th>
                      <th className="px-6 py-4">Appointments Logged</th>
                      <th className="px-6 py-4 text-right">Last Scheduled Consultation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-50">
                    {patients.map((pat, idx) => (
                      <tr key={idx} id={`patient-row-${idx}`} className="hover:bg-gray-50/40 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap font-sans text-xs font-semibold text-gray-800">
                          {pat.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap font-mono text-xs text-gray-500">
                          {pat.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-xs font-mono font-bold text-emerald-800">
                          {pat.appointmentCount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-sans text-gray-500 font-semibold">
                          {pat.lastVisit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 bg-emerald-50/10 border border-dashed border-emerald-150 rounded-2xl p-6" id="patients-empty-state">
                <p className="font-sans text-sm text-gray-500">
                  There are no patient files currently linked to the hospital scheduler engine.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
