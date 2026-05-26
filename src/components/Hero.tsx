import React from 'react';
import { ShieldCheck, Stethoscope, Clock, Users, Calendar, ArrowRight, HeartPulse, Sparkles, Award } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreDoctors: () => void;
  onExploreDepartments: () => void;
}

export default function Hero({ onBookClick, onExploreDoctors, onExploreDepartments }: HeroProps) {
  return (
    <div className="bg-gradient-to-br from-emerald-50/40 via-white to-mint-50/10 min-h-screen" id="homepage-hero">
      {/* Visual Header / Welcome Indicator */}
      <div className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            {/* Headline and Copy */}
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full text-emerald-700 border border-emerald-100/60 shadow-sm animate-pulse">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="font-sans text-xs font-bold uppercase tracking-wider">Leading Clinicians, Trusted Results</span>
              </div>
              
              <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-emerald-950 tracking-tight leading-none">
                Compassionate Care, <br />
                <span className="text-emerald-600">Exceptional</span> Medicine.
              </h1>
              
              <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
                GreenLife General Hospital has provided world-class clinical intelligence, state-of-the-art diagnostics, and highly personalized physical wellness treatments for over three decades.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 sm:justify-center lg:justify-start pt-3">
                <button
                  id="hero-btn-book"
                  onClick={onBookClick}
                  className="px-6 py-3.5 bg-emerald-605 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-sans text-sm font-semibold shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/35 transition-all duration-150 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment Now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  id="hero-btn-doctors"
                  onClick={onExploreDoctors}
                  className="px-6 py-3.5 bg-white hover:bg-emerald-50/30 border border-emerald-100 rounded-xl font-sans text-sm font-semibold text-emerald-800 hover:border-emerald-200 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Stethoscope className="h-4 w-4 text-emerald-600" />
                  Our Elite Clinicians
                </button>
              </div>

              {/* Service Flags */}
              <div className="grid grid-cols-3 gap-4 pt-6 text-left border-t border-emerald-50">
                <div>
                  <p className="font-sans font-extrabold text-2xl text-emerald-900 leading-none">99.4%</p>
                  <p className="font-sans text-[11px] font-medium text-gray-500 mt-1 uppercase tracking-wider">Client Reviews</p>
                </div>
                <div>
                  <p className="font-sans font-extrabold text-2xl text-emerald-900 leading-none">150+</p>
                  <p className="font-sans text-[11px] font-medium text-gray-500 mt-1 uppercase tracking-wider">Board Specialist</p>
                </div>
                <div>
                  <p className="font-sans font-extrabold text-2xl text-emerald-900 leading-none">24Hr</p>
                  <p className="font-sans text-[11px] font-medium text-gray-500 mt-1 uppercase tracking-wider">Urgent Response</p>
                </div>
              </div>
            </div>

            {/* Visual Illustrative Dashboard Hero Feature */}
            <div className="mt-12 sm:mt-16 lg:mt-0 lg:col-span-6 relative flex justify-center" id="hero-interactive-card">
              <div className="w-full max-w-md bg-white border border-emerald-100/60 rounded-3xl shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden ring-4 ring-emerald-50/30">
                <div className="absolute top-0 right-0 p-12 bg-emerald-55 bg-emerald-50/20 rounded-full blur-2xl -mr-10"></div>
                
                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
                      <HeartPulse className="h-5 w-5 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-sm text-emerald-950 leading-none">Clinical Wellness Index</h3>
                      <p className="font-mono text-[9px] text-gray-400 mt-0.5 uppercase tracking-widest font-bold">Automated Analysis</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold">Active</span>
                </div>

                <div className="space-y-4">
                  {/* Metric 1 */}
                  <div className="p-3.5 bg-emerald-50/20 hover:bg-emerald-50/40 border border-emerald-50/40 rounded-2xl transition-all flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-emerald-100 rounded-lg text-emerald-800">
                        <Clock className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="font-sans text-[11px] text-gray-400 leading-none uppercase tracking-wider font-semibold">Average Queue Wait</p>
                        <p className="font-sans font-bold text-sm text-gray-800 mt-1">&lt; 8.5 Minutes</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600">Real-time</span>
                  </div>

                  {/* Metric 2 */}
                  <div className="p-3.5 bg-emerald-50/20 hover:bg-emerald-50/40 border border-emerald-50/40 rounded-2xl transition-all flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-emerald-100 rounded-lg text-emerald-800">
                        <ShieldCheck className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="font-sans text-[11px] text-gray-400 leading-none uppercase tracking-wider font-semibold">Hospital Safety Rating</p>
                        <p className="font-sans font-bold text-sm text-gray-800 mt-1">High-Safety Tier A</p>
                      </div>
                    </div>
                    <Award className="h-4 w-4 text-emerald-600" />
                  </div>
                </div>

                {/* Patient Portal Promotional Card */}
                <div className="bg-emerald-900 text-white rounded-2xl p-4 space-y-3 shadow-inner">
                  <p className="font-sans font-bold text-xs leading-none text-emerald-250 flex items-center gap-1.5 uppercase tracking-wide">
                    <Users className="h-3.5 w-3.5 text-emerald-400" />
                    Patient Portal Launch
                  </p>
                  <p className="font-sans text-xs text-emerald-50/90 leading-normal">
                    Securely access lab reports, write descriptions, manage consultations, and book upcoming checks with zero delay.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Specialties & Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="features-highlights">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <p className="font-mono text-xs text-emerald-600 uppercase tracking-widest font-extrabold">Why Select GreenLife</p>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-emerald-950 tracking-tight">
            Integrated Medicine, Dedicated to Your Safety
          </h2>
          <div className="h-1.5 w-16 bg-emerald-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 bg-white border border-emerald-50 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-100 transition-all duration-200 space-y-4">
            <div className="p-3 bg-emerald-50/80 rounded-xl inline-block text-emerald-700">
              <Stethoscope className="h-6 w-6 stroke-[2]" />
            </div>
            <h3 className="font-sans font-bold text-lg text-emerald-900 leading-tight">Advanced Consultations</h3>
            <p className="font-sans text-sm text-gray-650 text-gray-600 leading-relaxed">
              Direct clinical pathways to specialist consultancies including cardiology, neurological sciences, pediatrics, and custom diagnostic imaging.
            </p>
            <button 
              onClick={onExploreDepartments}
              className="font-sans text-xs font-bold text-emerald-700 hover:text-emerald-900 transition-all flex items-center gap-1 group cursor-pointer"
            >
              Explore Specialty Fields <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-white border border-emerald-50 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-100 transition-all duration-200 space-y-4">
            <div className="p-3 bg-emerald-50/80 rounded-xl inline-block text-emerald-700">
              <ShieldCheck className="h-6 w-6 stroke-[2]" />
            </div>
            <h3 className="font-sans font-bold text-lg text-emerald-900 leading-tight">Secure Lab Repository</h3>
            <p className="font-sans text-sm text-gray-650 text-gray-600 leading-relaxed">
              Every medical report is sandboxed and encrypted within Firestore, ensuring HIPAA-compliant patient privacy controls.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-white border border-emerald-50 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-100 transition-all duration-200 space-y-4">
            <div className="p-3 bg-emerald-50/80 rounded-xl inline-block text-emerald-700">
              <Clock className="h-6 w-6 stroke-[2]" />
            </div>
            <h3 className="font-sans font-bold text-lg text-emerald-900 leading-tight">Immediate Medical Records</h3>
            <p className="font-sans text-sm text-gray-650 text-gray-600 leading-relaxed">
              No paper bottlenecks. View treatment notes, prescriptions, list checkups, and record uploads instantly on a digital patient desk.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
