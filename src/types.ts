export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: 'patient' | 'admin';
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  image: string;
  rating: string;
  experience: string;
  bio: string;
  availability: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g., "10:00 AM"
  reason: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface MedicalReport {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  type: string; // e.g., "Lab Report", "Prescription", "X-Ray"
  date: string;
  notes: string;
  fileUrl: string; // Contains file identifier, textual description or report contents
  createdAt: string;
}

export interface AuthState {
  user: any | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
}
