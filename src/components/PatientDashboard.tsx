import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, FileText, Upload, Plus, Sparkles, FolderHeart, Clock, CheckCircle, HelpCircle, XCircle, FileSpreadsheet, Eye, FileDigit, PlusCircle, Trash, Ban } from 'lucide-react';
import { MedicalReport } from '../types';

export default function PatientDashboard() {
  const { profile, appointments, reports, uploadMedicalReport } = useAuth();
  const [activeTab, setActiveTab] = useState<'appointments' | 'reports'>('appointments');
  const [showUploadForm, setShowUploadForm] = useState(false);

  // Upload Form States
  const [reportTitle, setReportTitle] = useState('');
  const [reportType, setReportType] = useState('Lab Report');
  const [reportDate, setReportDate] = useState('');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Drag Events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const executeUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    if (!reportTitle.trim() || !reportDate || !notes.trim()) {
      setUploadError('Please complete all medical record fields.');
      return;
    }

    setUploading(true);
    setUploadError('');

    try {
      // Simulate reading/getting secure properties
      const filename = file ? `${file.name} (${(file.size / 1024).toFixed(1)} KB)` : 'Textual Entry / Online Consultation Record';
      
      await uploadMedicalReport({
        patientName: profile.name,
        title: reportTitle.trim(),
        type: reportType,
        date: reportDate,
        notes: notes.trim(),
        fileUrl: filename
      });

      setUploadSuccess('Diagnostic file uploaded and secured successfully!');
      setReportTitle('');
      setReportDate('');
      setNotes('');
      setFile(null);
      
      setTimeout(() => {
        setUploadSuccess('');
        setShowUploadForm(false);
      }, 2000);

    } catch (err) {
      setUploadError('Database record security check failed.');
    } finally {
      setUploading(false);
    }
  };

  // Helper for Status Tags Colors
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200/50';
      case 'confirmed':
        return 'bg-sky-100 text-sky-850 border-sky-200/50';
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200/50';
      case 'cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-200/50';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-250';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="patient-workspace">
      {/* Overview Dashboard Header */}
      <div className="bg-white border border-emerald-100/60 shadow-sm rounded-3xl p-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden" id="dashboard-header-block">
        <div className="absolute top-0 right-0 p-16 bg-emerald-50/15 rounded-full blur-2xl -mr-6"></div>
        <div className="relative z-10 space-y-2">
          <p className="font-mono text-[9px] text-emerald-600 uppercase tracking-widest font-extrabold flex items-center gap-1">
            <FolderHeart className="h-3.5 w-3.5" /> Secure Patient Command
          </p>
          <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-emerald-950 tracking-tight">
            Welcome back, {profile?.name}
          </h1>
          <p className="font-sans text-xs text-gray-500">
            Secure health records system mapping consultation history and encrypted lab reports.
          </p>
        </div>
        
        {/* Dynamic Patient Info Stats Overview */}
        <div className="flex gap-3 w-full md:w-auto mt-2 md:mt-0 relative z-10" id="header-stat-cards">
          <div className="p-3 bg-emerald-50/60 border border-emerald-100/30 rounded-2xl text-center min-w-[100px] flex-1 sm:flex-initial">
            <span className="font-sans text-xs font-semibold text-emerald-800 block leading-tight">Appointments</span>
            <span className="font-mono text-xl font-extrabold text-emerald-950 mt-1 block">{appointments.length}</span>
          </div>
          <div className="p-3 bg-emerald-50/60 border border-emerald-100/30 rounded-2xl text-center min-w-[100px] flex-1 sm:flex-initial">
            <span className="font-sans text-xs font-semibold text-emerald-800 block leading-tight">Diagnostics</span>
            <span className="font-mono text-xl font-extrabold text-emerald-950 mt-1 block">{reports.length}</span>
          </div>
        </div>
      </div>

      {/* Primary Toggles & Secondary triggers */}
      <div className="flex justify-between items-center border-b border-emerald-50/80 pb-3 mb-6" id="dashboard-tabs">
        <div className="flex space-x-1.5 p-1 bg-emerald-50/40 border border-emerald-100/10 rounded-xl" id="dashboard-tab-buttons">
          <button
            id="tab-btn-appointments"
            onClick={() => setActiveTab('appointments')}
            className={`px-4 py-2 text-xs font-sans font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'appointments'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-gray-600 hover:text-emerald-700'
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            My Appointments
          </button>
          <button
            id="tab-btn-reports"
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 text-xs font-sans font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'reports'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-gray-600 hover:text-emerald-700'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Medical Records ({reports.length})
          </button>
        </div>

        {activeTab === 'reports' && (
          <button
            id="btn-trigger-upload-form"
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-sans text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {showUploadForm ? <Ban className="h-3.5 w-3.5" /> : <PlusCircle className="h-3.5 w-3.5" />}
            {showUploadForm ? 'Cancel Upload' : 'Upload Medical Report'}
          </button>
        )}
      </div>

      {/* Main View Area */}
      <div id="dashboard-content">
        {activeTab === 'appointments' ? (
          /* APPOINTMENTS TAB */
          <div>
            {appointments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="appointments-cards-grid">
                {appointments.map((app) => (
                  <div
                    key={app.id}
                    id={`app-card-${app.id}`}
                    className="p-5 bg-white border border-emerald-50 hover:border-emerald-150 rounded-2xl shadow-sm hover:shadow-md transition-all duration-150 space-y-4 relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start">
                      {/* Doctor details */}
                      <div>
                        <h3 className="font-sans font-extrabold text-base text-emerald-950 tracking-tight leading-snug">
                          {app.doctorName}
                        </h3>
                        <p className="font-sans text-[11px] font-semibold text-emerald-700 mt-0.5">
                          {app.department} Division
                        </p>
                      </div>

                      {/* Status badge */}
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-extrabold uppercase border tracking-wider ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </div>

                    {/* Date / Time */}
                    <div className="grid grid-cols-2 gap-4 p-3 bg-emerald-50/15 border border-emerald-50/35 rounded-xl text-xs font-sans text-gray-700">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-emerald-600" />
                        <div>
                          <p className="font-sans text-[9px] text-gray-400 font-semibold leading-none uppercase">Consultation Date</p>
                          <p className="font-semibold text-gray-800 mt-0.5">{app.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-emerald-600" />
                        <div>
                          <p className="font-sans text-[9px] text-gray-400 font-semibold leading-none uppercase">Time Slot</p>
                          <p className="font-semibold text-gray-800 mt-0.5">{app.time}</p>
                        </div>
                      </div>
                    </div>

                    {/* Symptoms notes */}
                    <div className="space-y-1">
                      <p className="font-sans text-[9px] text-gray-400 font-bold uppercase tracking-wider">Symptoms / Reason</p>
                      <p className="font-sans text-xs text-gray-600 italic">
                        "{app.reason}"
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono border-t border-emerald-50/40 pt-3">
                      <span>Ref ID: {app.id}</span>
                      <span>Booked: {new Date(app.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-emerald-50/10 border border-dashed border-emerald-150 rounded-2xl p-8" id="appointments-empty">
                <div className="p-4 bg-emerald-50 rounded-full inline-block text-emerald-600 mx-auto mb-4">
                  <Calendar className="h-9 w-9 stroke-[1.5]" />
                </div>
                <h3 className="font-sans font-extrabold text-base text-emerald-950 mb-1">No Booked Consultations</h3>
                <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto mb-4">
                  You do not have any upcoming clinical checkups booked under this profile.
                </p>
              </div>
            )}
          </div>
        ) : (
          /* REPORTS TAB */
          <div className="space-y-8" id="reports-tab-section">
            {/* Conditional upload form */}
            {showUploadForm && (
              <div className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-md space-y-5 animate-fade-in relative z-15" id="report-upload-form">
                <div className="flex justify-between items-start border-b border-emerald-50/60 pb-3">
                  <div>
                    <h2 className="font-sans font-extrabold text-base text-emerald-950">Add Diagnostic Medical Document</h2>
                    <p className="font-sans text-xs text-gray-500">Record diagnostic reports, physical lab lists, and clinical notes securely.</p>
                  </div>
                  <button
                    id="btn-close-upload-form"
                    onClick={() => setShowUploadForm(false)}
                    className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all cursor-pointer"
                  >
                    <Trash className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={executeUpload} className="space-y-4">
                  {uploadError && (
                    <div className="p-3 bg-rose-50 border border-rose-100 text-rose-750 text-xs rounded-xl" id="upload-form-error">
                      {uploadError}
                    </div>
                  )}
                  {uploadSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-xl flex items-center gap-1.5 font-bold" id="upload-form-success">
                      <CheckCircle className="h-4 w-4" />
                      {uploadSuccess}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Document title */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                        Document / Diagnosis Title
                      </label>
                      <input
                        id="report-input-title"
                        type="text"
                        placeholder="e.g. Annual Blood Panel, Chest MRI"
                        value={reportTitle}
                        onChange={(e) => setReportTitle(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>

                    {/* Report classification type */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                        Record Classification Group
                      </label>
                      <select
                        id="report-select-type"
                        value={reportType}
                        onChange={(e) => setReportType(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      >
                        <option value="Lab Report">Lab Report</option>
                        <option value="Prescription">Prescription</option>
                        <option value="X-Ray / MRI Scan">X-Ray / MRI Scan</option>
                        <option value="Clinical Summary">Clinical Summary</option>
                        <option value="Immunization Record">Immunization Record</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                        Diagnosis / Test Date
                      </label>
                      <input
                        id="report-input-date"
                        type="date"
                        max={new Date().toISOString().split('T')[0]}
                        value={reportDate}
                        onChange={(e) => setReportDate(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>

                    {/* Interactive File Drag and Drop / Explorer (supports touch and click) */}
                    <div>
                      <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                        Attach Digital Document
                      </label>
                      <div
                        id="drag-and-drop-container"
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border border-dashed p-3.5 rounded-xl text-center cursor-pointer transition-all flex flex-col justify-center items-center h-[71px] ${
                          dragOver 
                            ? 'bg-emerald-50 border-emerald-500' 
                            : 'bg-gray-50/50 border-emerald-100 hover:border-emerald-300'
                        }`}
                        title="Click or drag files here to upload"
                      >
                        <input
                          id="report-file-explorer"
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <Upload className="h-5 w-5 text-emerald-600 animate-bounce" />
                        <p className="font-sans text-[10px] text-gray-505 font-bold mt-1 text-emerald-800">
                          {file ? file.name : "Drag files here or Click to select"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Notes / Clinical descriptions */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                      Diagnostics Review / Clinical Notes
                    </label>
                    <textarea
                      id="report-textarea-notes"
                      rows={3}
                      placeholder="Input diagnostic notes, physical readings, or prescribing physician instructions..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-gray-50/50 hover:bg-gray-50 border border-emerald-100 rounded-xl font-sans text-xs outline-none focus:border-emerald-500 resize-none transition-all"
                    />
                  </div>

                  {/* Button submit */}
                  <div className="flex justify-end gap-2.5 pt-1">
                    <button
                      id="btn-upload-cancel"
                      type="button"
                      onClick={() => setShowUploadForm(false)}
                      className="px-4 py-2 border border-emerald-100 hover:bg-emerald-50/15 rounded-xl text-xs font-bold font-sans text-emerald-800 cursor-pointer"
                    >
                      Dismiss
                    </button>
                    <button
                      id="btn-upload-save"
                      type="submit"
                      disabled={uploading}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold font-sans flex items-center gap-1.5 cursor-pointer disabled:bg-emerald-450"
                    >
                      {uploading ? 'Registering Document...' : 'Secure & Save Report'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Reports list */}
            {reports.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="reports-grid-list">
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    id={`report-card-${rep.id}`}
                    className="p-5 bg-white border border-emerald-50 hover:border-emerald-150 rounded-2xl shadow-sm hover:shadow-md transition-all duration-150 space-y-4 relative overflow-hidden flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        {/* Title and date */}
                        <div>
                          <h3 className="font-sans font-extrabold text-base text-emerald-950 tracking-tight leading-tight">
                            {rep.title}
                          </h3>
                          <p className="font-mono text-[9px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-1">
                            {rep.date}
                          </p>
                        </div>

                        {/* Type badge */}
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-sans font-extrabold uppercase border bg-emerald-50/40 text-emerald-800 border-emerald-100/30 tracking-widest">
                          {rep.type}
                        </span>
                      </div>

                      {/* File attachment preview */}
                      <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-2.5 text-xs text-gray-600 font-sans">
                        <FileDigit className="h-4 w-4 text-emerald-600 shrink-0" />
                        <div>
                          <p className="font-sans font-bold text-gray-500 text-[9px] uppercase tracking-wider leading-none">Attached File</p>
                          <p className="font-medium text-gray-800 mt-1 truncate max-w-[200px] sm:max-w-xs">{rep.fileUrl}</p>
                        </div>
                      </div>

                      {/* Clinical Notes */}
                      <div className="space-y-1 bg-emerald-50/10 p-3 rounded-xl border border-emerald-50/20">
                        <span className="font-sans text-[9px] text-emerald-850 font-bold uppercase tracking-wider block">Diagnostics Notes</span>
                        <p className="font-sans text-xs text-gray-600 leading-relaxed italic">
                          "{rep.notes}"
                        </p>
                      </div>
                    </div>

                    <div className="text-[10px] text-gray-400 font-mono border-t border-emerald-50/40 pt-3 flex justify-between items-center">
                      <span>Doc Ref: {rep.id}</span>
                      <span>Encrypted & Signed</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-emerald-50/10 border border-dashed border-emerald-150 rounded-2xl p-8" id="reports-empty-state">
                <div className="p-4 bg-emerald-50 rounded-full inline-block text-emerald-600 mx-auto mb-4">
                  <FileText className="h-9 w-9 stroke-[1.5]" />
                </div>
                <h3 className="font-sans font-extrabold text-base text-emerald-950 mb-1">No Diagnostics Documents</h3>
                <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto mb-4">
                  There are no archived diagnostics, digital files, or prescription listings saved under this profile.
                </p>
                <button
                  id="dashboard-btn-reports-first-upload"
                  onClick={() => setShowUploadForm(true)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold"
                >
                  Upload First File
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
