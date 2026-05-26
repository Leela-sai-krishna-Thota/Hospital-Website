import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { Search, Star, Clock, Calendar, ShieldCheck, HeartPulse, UserRound, ArrowRight } from 'lucide-react';

interface DoctorsListProps {
  onBookClick: (doctorId: string) => void;
  overrideDepartmentFilter: string;
}

export default function DoctorsList({ onBookClick, overrideDepartmentFilter }: DoctorsListProps) {
  const { doctors } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState(overrideDepartmentFilter || 'All');

  // Sync state if category changes in outer components
  React.useEffect(() => {
    if (overrideDepartmentFilter) {
      setSelectedDept(overrideDepartmentFilter);
    }
  }, [overrideDepartmentFilter]);

  // Extract all departments dynamically
  const departments = useMemo(() => {
    const list = new Set(doctors.map(d => d.department));
    return ['All', ...Array.from(list)];
  }, [doctors]);

  // Memoized filter checks
  const filteredDoctors = useMemo(() => {
    return doctors.filter(doc => {
      const matchSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.bio.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDept = selectedDept === 'All' || doc.department === selectedDept;
      return matchSearch && matchDept;
    });
  }, [doctors, searchTerm, selectedDept]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in" id="doctors-listing">
      {/* Upper header */}
      <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
        <p className="font-mono text-xs text-emerald-600 uppercase tracking-widest font-extrabold font-sans">Medical Specialists</p>
        <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-emerald-950 tracking-tight">
          Meet Our Clinical Intelligence
        </h1>
        <p className="font-sans text-xs text-gray-500 max-w-sm mx-auto">
          Our specialists are board-certified leaders in international diagnostics, patient-safe surgeries, and continuous physical well-being.
        </p>
        <div className="h-1.5 w-16 bg-emerald-600 rounded-full mx-auto"></div>
      </div>

      {/* Directory Search & Filter Controls */}
      <div className="bg-white border border-emerald-100 rounded-2xl shadow-sm p-4 sm:p-6 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between" id="doctors-filters">
        {/* Search bar */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-450 text-gray-400" />
          <input
            id="doctor-search-input"
            type="text"
            placeholder="Search by physician name, bio, or credentials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 focus:border-emerald-500 rounded-xl font-sans text-sm focus:outline-none transition-all placeholder:text-gray-400"
          />
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto overflow-x-auto justify-start md:justify-end py-1" id="dept-filter-chips">
          {departments.map((dept) => (
            <button
              key={dept}
              id={`filter-chip-${dept.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedDept(dept)}
              className={`px-3.5 py-1.5 text-xs font-sans font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                selectedDept === dept
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-emerald-50/50 hover:bg-emerald-50 text-emerald-800 border border-emerald-100/30'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Grid listing */}
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="doctors-grid">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              id={`doctor-card-${doc.id}`}
              className="bg-white border border-emerald-50 hover:border-emerald-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
            >
              {/* Doctor Header Block with Portrait Image */}
              <div className="relative h-56 bg-emerald-950/20" id={`doctor-portrait-${doc.id}`}>
                <img
                  src={doc.image}
                  alt={doc.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                />
                
                {/* Visual Accent Rating Tag */}
                <div className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-xl shadow-sm text-emerald-900 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                  <span className="font-mono text-xs font-bold leading-none">{doc.rating}</span>
                </div>

                <div className="absolute bottom-3 left-3 px-3 py-1 bg-emerald-950/70 backdrop-blur-md rounded-lg text-emerald-50 text-[10px] uppercase font-mono font-bold tracking-wider">
                  {doc.department}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans font-extrabold text-lg text-emerald-950 tracking-tight leading-tight">
                      {doc.name}
                    </h3>
                  </div>
                  <p className="font-mono text-[11px] font-bold text-emerald-650 text-emerald-700 uppercase tracking-wider leading-none">
                    {doc.specialty}
                  </p>
                  <p className="font-sans text-xs text-gray-500 leading-relaxed max-w-sm pt-1">
                    {doc.bio}
                  </p>
                </div>

                {/* Additional Clinical Details */}
                <div className="pt-3 border-t border-emerald-50/50 space-y-2 text-[11px] font-sans text-gray-600">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Experience: <strong className="font-semibold text-gray-800">{doc.experience}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Available: <strong className="font-semibold text-emerald-900">{doc.availability}</strong></span>
                  </div>
                </div>

                {/* Booking Trigger */}
                <div className="pt-2">
                  <button
                    id={`btn-book-doctor-${doc.id}`}
                    onClick={() => onBookClick(doc.id)}
                    className="w-full py-2.5 bg-emerald-50/50 hover:bg-emerald-600 text-emerald-900 hover:text-white rounded-xl font-sans text-xs font-extrabold border border-emerald-100/55 hover:border-emerald-600 shadow-sm transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer group"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Secure Diagnostics Booking
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-emerald-50/10 border border-dashed border-emerald-150 rounded-2xl p-8" id="doctors-empty-state">
          <div className="p-4 bg-emerald-50 rounded-full inline-block text-emerald-700 mx-auto mb-4">
            <UserRound className="h-10 w-10 stroke-[1.5]" />
          </div>
          <h3 className="font-sans font-bold text-lg text-emerald-950 mb-1">No Clinicians Found</h3>
          <p className="font-sans text-sm text-gray-500 max-w-xs mx-auto">
            We couldn't locate any physicians matching "{searchTerm}" under the {selectedDept} directory.
          </p>
          <button
            id="btn-filters-reset"
            onClick={() => { setSearchTerm(''); setSelectedDept('All'); }}
            className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold"
          >
            Clear Active Filters
          </button>
        </div>
      )}
    </div>
  );
}
