import React, { useState } from 'react';
import { Heart, Baby, Brain, Bone, Activity, LayoutGrid, Eye, Radio, ShieldAlert } from 'lucide-react';

interface DepartmentsProps {
  onSelectDepartment: (deptName: string) => void;
  onBookInCategory: (deptName: string) => void;
}

export default function Departments({ onSelectDepartment, onBookInCategory }: DepartmentsProps) {
  const [activeDept, setActiveDept] = useState<string>('cardiology');

  const DEPT_DATA = [
    {
      id: 'cardiology',
      name: 'Cardiology',
      icon: Heart,
      lead: 'Dr. Robert Chen',
      motto: 'Advancing cardiovascular sciences with outstanding procedural accuracy.',
      description: 'Comprehensive evaluation and medical treatment of coronary diseases, congenital defects, and cardiac arrhythmias using state-of-the-art non-invasive imaging and surgical techniques.',
      procedures: ['Electrocardiogram (ECG)', 'Doppler Echocardiography', 'Cardiac Catheterization', 'Holter Monitoring'],
      symptoms: ['Chest stress/discomfort', 'Palpitations', 'Shortness of breath', 'Hypertension'],
      stats: { certifiedDoctors: 8, safetyTier: 'Specialty Tier A', satisfactionRate: '98.5%' }
    },
    {
      id: 'pediatrics',
      name: 'Pediatrics',
      icon: Baby,
      lead: 'Dr. Sarah Jenkins',
      motto: 'Honest care focusing on physical growth, nutrition, and child comfort.',
      description: 'Primary, preventive, and emergency healthcare for infants, toddlers, children, and young adolescents. Managed by certified specialists in comfortable child-focused clinical rooms.',
      procedures: ['Immunizations', 'Newborn Screening Checkups', 'Asthma Preventive Management', 'Developmental Assessments'],
      symptoms: ['Acute fever', 'Childhood asthma', 'Digestive issues', 'Growth monitoring'],
      stats: { certifiedDoctors: 12, safetyTier: 'Standard Tier A+', satisfactionRate: '99.1%' }
    },
    {
      id: 'neurology',
      name: 'Neurology',
      icon: Brain,
      lead: 'Dr. Aisha Rahman',
      motto: 'Expert mapping of neural networks and neuromuscular control paths.',
      description: 'Medical consulting and diagnostic mapping of specialized brain, spinal cord, and peripheral nerve disorders, integrated with neuromuscular medical care and physical therapy.',
      procedures: ['Electroencephalogram (EEG)', 'Electromyography (EMG)', 'Neuromuscular Block Consults', 'Sleep Study Diagnostics'],
      symptoms: ['Chronic migraines', 'Neuropathy numbness', 'Movement instability', 'Cognitive fluctuations'],
      stats: { certifiedDoctors: 5, safetyTier: 'Specialty Tier A', satisfactionRate: '100%' }
    },
    {
      id: 'orthopedics',
      name: 'Orthopedics',
      icon: Bone,
      lead: 'Dr. David Miller',
      motto: 'Reconstructing joint mobility and addressing muscular injuries.',
      description: 'Therapeutic and surgical repair of active musculoskeletal systems, centering on joint arthroplasty, complex trauma, spine correction, and advanced athletic rehabilitation.',
      procedures: ['Total Knee Joint Replacement', 'Arthroscopic Surgery', 'Fracture Splinting & Casting', 'Biopatch Infusions'],
      symptoms: ['Joint osteoarthritis', 'Meniscus/Ligament tears', 'Scoliosis strain', 'Chronic joint fractures'],
      stats: { certifiedDoctors: 9, safetyTier: 'Specialty Tier B', satisfactionRate: '96.8%' }
    },
    {
      id: 'dermatology',
      name: 'Dermatology',
      icon: Eye,
      lead: 'Dr. Elena Rostova',
      motto: 'Protecting protective skin tissues and therapeutic oncology screenings.',
      description: 'Board-regulated surgical, clinical, and preventative diagnostic dermatological services covering severe skin disorders, autoimmune lesions, and cancer screenings.',
      procedures: ['Full-Body Melanoma Mapping', 'Cryotherapy', 'Excision of Skin Lesions', 'Biomapping Patch Tests'],
      symptoms: ['Atypical moles', 'Psoriasis breakout', 'Atopic dermatitis', 'Persistant lesions'],
      stats: { certifiedDoctors: 6, safetyTier: 'Standard Tier A', satisfactionRate: '97.2%' }
    }
  ];

  const currentSelection = DEPT_DATA.find(d => d.id === activeDept) || DEPT_DATA[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="departments-browser">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
        <p className="font-mono text-xs text-emerald-600 uppercase tracking-widest font-extrabold">Clinical Directories</p>
        <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-emerald-950 tracking-tight">
          Browse Specialist Departments
        </h1>
        <p className="font-sans text-xs text-gray-500 max-w-md mx-auto">
          Explore medical qualifications, typical treated systems, safety statistics, and direct booking interfaces for each center of medical excellence.
        </p>
        <div className="h-1.5 w-16 bg-emerald-600 rounded-full mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side Tab Navigation */}
        <div className="lg:col-span-4 space-y-2.5" id="dept-tabs-container">
          {DEPT_DATA.map((dept) => {
            const Icon = dept.icon;
            const isSelected = dept.id === activeDept;
            return (
              <button
                key={dept.id}
                id={`dept-tab-${dept.id}`}
                onClick={() => setActiveDept(dept.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-150 flex items-center justify-between group cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-800 border-emerald-900 text-white shadow-md shadow-emerald-800/10'
                    : 'bg-white border-emerald-50 hover:border-emerald-100 text-gray-700 hover:bg-emerald-50/15'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-2 rounded-xl transition-all ${
                    isSelected ? 'bg-emerald-700 text-white' : 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-sm tracking-tight">{dept.name}</h3>
                    <p className={`font-sans text-[11px] leading-tight ${isSelected ? 'text-emerald-100' : 'text-gray-400'}`}>
                      Lead: {dept.lead}
                    </p>
                  </div>
                </div>
                <div className={`font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                  isSelected ? 'bg-emerald-700 text-emerald-50' : 'bg-gray-100 text-gray-500'
                }`}>
                  {dept.stats.certifiedDoctors} Docs
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side Detail Visual Card */}
        <div className="lg:col-span-8 bg-white border border-emerald-100/60 rounded-3xl shadow-md p-6 sm:p-8 space-y-6 relative overflow-hidden" id="dept-detail-card">
          <div className="absolute top-0 right-0 p-16 bg-emerald-50/20 rounded-full blur-2xl -mr-8"></div>
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-emerald-50/60 pb-5 relative z-10">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="p-2.5 bg-emerald-50 text-emerald-800 rounded-2xl font-bold inline-block">
                  <currentSelection.icon className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-sans font-extrabold text-2xl text-emerald-950 leading-tight">
                    Department of {currentSelection.name}
                  </h2>
                  <p className="font-sans text-xs font-semibold text-emerald-700 mt-0.5">
                    Chief Practitioner: {currentSelection.lead}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                id="btn-dept-find-docs"
                onClick={() => onSelectDepartment(currentSelection.name)}
                className="px-4 py-2 border border-emerald-100 hover:border-emerald-250 hover:bg-emerald-50/10 text-emerald-800 rounded-xl font-sans text-xs font-bold transition-all cursor-pointer"
              >
                Browse Clinicians
              </button>
              <button
                id="btn-dept-book-app"
                onClick={() => onBookInCategory(currentSelection.name)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-sans text-xs font-bold shadow-sm transition-all cursor-pointer"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* Body description */}
          <div className="space-y-4">
            <blockquote className="border-l-4 border-emerald-500 pl-4 font-sans text-sm italic font-medium text-emerald-900 bg-emerald-50/30 py-2.5 rounded-r-xl">
              "{currentSelection.motto}"
            </blockquote>
            <p className="font-sans text-sm text-gray-600 leading-relaxed">
              {currentSelection.description}
            </p>
          </div>

          {/* Grid Indicators treated and tests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Symptoms treated */}
            <div className="p-5 bg-emerald-50/15 border border-emerald-50/35 rounded-2xl">
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 block mb-3">
                Primary Treating Indications
              </span>
              <ul className="space-y-2">
                {currentSelection.symptoms.map((s, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-sans text-gray-600 font-medium">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Typical diagnostic tests */}
            <div className="p-5 bg-emerald-50/15 border border-emerald-50/35 rounded-2xl">
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 block mb-3">
                Diagnostic Technologies
              </span>
              <ul className="space-y-2">
                {currentSelection.procedures.map((p, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-sans text-gray-600 font-medium">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-emerald-50/60 text-center">
            <div className="p-3 bg-gray-50/50 rounded-xl">
              <p className="font-mono text-[9px] font-bold text-gray-450 text-gray-400 uppercase tracking-wider leading-none">Satisfied Outcomes</p>
              <p className="font-sans font-extrabold text-lg text-emerald-900 mt-1">{currentSelection.stats.satisfactionRate}</p>
            </div>
            <div className="p-3 bg-gray-50/50 rounded-xl">
              <p className="font-mono text-[9px] font-bold text-gray-450 text-gray-400 uppercase tracking-wider leading-none">Department Safety Rating</p>
              <p className="font-sans font-bold text-xs text-emerald-800 mt-1.5">{currentSelection.stats.safetyTier}</p>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3 bg-gray-50/50 rounded-xl">
              <p className="font-mono text-[9px] font-bold text-gray-450 text-gray-400 uppercase tracking-wider leading-none">Diagnostic Response</p>
              <p className="font-sans font-extrabold text-lg text-emerald-900 mt-1">Same-Day Results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
