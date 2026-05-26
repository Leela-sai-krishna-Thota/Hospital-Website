import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  isFirebaseConfigured, 
  auth, 
  db, 
  handleFirestoreError, 
  OperationType 
} from '../lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  signInAnonymously
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  getDocs,
  writeBatch,
  updateDoc
} from 'firebase/firestore';
import { UserProfile, Doctor, Appointment, MedicalReport } from '../types';

interface AuthContextType {
  user: any | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  doctors: Doctor[];
  appointments: Appointment[];
  reports: MedicalReport[];
  firebaseActive: boolean;
  loginWithGoogle: () => Promise<void>;
  loginAsGuest: (name: string, email: string, role?: 'patient' | 'admin') => Promise<void>;
  logout: () => Promise<void>;
  bookAppointment: (appointmentData: Omit<Appointment, 'id' | 'patientId' | 'status' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => Promise<void>;
  uploadMedicalReport: (reportData: Omit<MedicalReport, 'id' | 'patientId' | 'createdAt'>) => Promise<void>;
  addDoctor: (doctorData: Omit<Doctor, 'id'>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Core Default Doctor Seed Data
const DEFAULT_DOCTORS: Doctor[] = [
  {
    id: 'doc_1',
    name: 'Dr. Robert Chen',
    specialty: 'Interventional Cardiology',
    department: 'Cardiology',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&auto=format&fit=crop&q=80',
    rating: '4.9',
    experience: '14 years',
    bio: 'Specializes in minimally invasive catheter procedures, coronary angioplasty, and treatment of senior cardiovascular diseases.',
    availability: 'Mon, Wed, Fri'
  },
  {
    id: 'doc_2',
    name: 'Dr. Sarah Jenkins',
    specialty: 'Pediatric Care & Neonatology',
    department: 'Pediatrics',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?w=400&auto=format&fit=crop&q=80',
    rating: '4.8',
    experience: '9 years',
    bio: 'Dedicated to compassionate pediatric healthcare, infant nutrition, developmental monitoring, and adolescent immunization guidance.',
    availability: 'Tue, Thu, Sat'
  },
  {
    id: 'doc_3',
    name: 'Dr. Aisha Rahman',
    specialty: 'Clinical Neurophysiologist',
    department: 'Neurology',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80',
    rating: '5.0',
    experience: '18 years',
    bio: 'Recognized expert in epilepsy, neuromuscular blockades, neurodegenerative disorders, and stroke rehabilitation scheduling.',
    availability: 'Mon, Tue, Thu'
  },
  {
    id: 'doc_4',
    name: 'Dr. David Miller',
    specialty: 'Orthopedic & Joint Reconstruction',
    department: 'Orthopedics',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
    rating: '4.7',
    experience: '12 years',
    bio: 'Expert surgeon in knee and hip total arthroplasty, sports medicine, trauma care, and arthroscopic procedures.',
    availability: 'Wed, Thu, Fri'
  },
  {
    id: 'doc_5',
    name: 'Dr. Elena Rostova',
    specialty: 'Surgical Dermatology',
    department: 'Dermatology',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&auto=format&fit=crop&q=80',
    rating: '4.8',
    experience: '10 years',
    bio: 'Focused on skin oncology screenings, severe eczema blockages, therapeutic dermatology plans, and modern laser surgery.',
    availability: 'Mon, Tue, Fri'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>(DEFAULT_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);

  // Key details for metadata.json
  const BOOTSTRAPPED_ADMIN_EMAIL = 'thotaleelasaikrishna@gmail.com';

  // State synchronization helper for Local Mode fallback
  useEffect(() => {
    if (!isFirebaseConfigured) {
      // Sync doctors from storage or save default
      const savedDocs = localStorage.getItem('hospital_doctors');
      if (savedDocs) {
        setDoctors(JSON.parse(savedDocs));
      } else {
        localStorage.setItem('hospital_doctors', JSON.stringify(DEFAULT_DOCTORS));
      }

      // Sync appointments
      const savedApps = localStorage.getItem('hospital_appointments');
      if (savedApps) {
        setAppointments(JSON.parse(savedApps));
      } else {
        localStorage.setItem('hospital_appointments', JSON.stringify([]));
      }

      // Sync reports
      const savedReports = localStorage.getItem('hospital_reports');
      if (savedReports) {
        setReports(JSON.parse(savedReports));
      } else {
        localStorage.setItem('hospital_reports', JSON.stringify([]));
      }
    }
  }, []);

  // Sync with Firestore if active
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          // Fetch or Create user profile
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDocSnap = await getDoc(userDocRef);

          let userProfile: UserProfile;

          if (userDocSnap.exists()) {
            userProfile = userDocSnap.data() as UserProfile;
          } else {
            // Determine starting role
            const isBootstrappedAdmin = firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL;
            userProfile = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'Patient Guest',
              email: firebaseUser.email || '',
              role: isBootstrappedAdmin ? 'admin' : 'patient',
              createdAt: new Date().toISOString()
            };
            await setDoc(userDocRef, userProfile);
          }

          setProfile(userProfile);

          // Bootstrap / seed default doctors list in Firestore if missing
          const docsColRef = collection(db, 'doctors');
          const docsSnap = await getDocs(docsColRef);
          if (docsSnap.empty) {
            // Batch write default doctors to Firestore
            const batch = writeBatch(db);
            DEFAULT_DOCTORS.forEach((d) => {
              const dRef = doc(db, 'doctors', d.id);
              batch.set(dRef, d);
            });
            await batch.commit();
            setDoctors(DEFAULT_DOCTORS);
          } else {
            const fetchedDoctors: Doctor[] = [];
            docsSnap.forEach((doc) => {
              fetchedDoctors.push(doc.data() as Doctor);
            });
            setDoctors(fetchedDoctors);
          }

          // Fetch user-appropriate records
          await refreshFirestoreData(firebaseUser.uid, userProfile.role);

        } catch (error) {
          console.error("Error synchronizing authenticated profile:", error);
        }
      } else {
        setUser(null);
        setProfile(null);
        // Reset state so that nothing is leaked
        setAppointments([]);
        setReports([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Reusable function to fetch/listen to appointments and reports in Cloud Mode
  const refreshFirestoreData = async (uid: string, role: 'patient' | 'admin') => {
    if (!db) return;
    try {
      // 1. Fetch doctors list
      const docsSnap = await getDocs(collection(db, 'doctors'));
      const fetchedDocs: Doctor[] = [];
      docsSnap.forEach((doc) => {
        fetchedDocs.push(doc.data() as Doctor);
      });
      setDoctors(fetchedDocs);

      // 2. Fetch appointments
      const appsColRef = collection(db, 'appointments');
      const appsSnap = await getDocs(appsColRef);
      const allAppointments: Appointment[] = [];
      appsSnap.forEach((doc) => {
        allAppointments.push(doc.data() as Appointment);
      });

      // Filter based on role (patients only see their own)
      if (role === 'admin') {
        setAppointments(allAppointments);
      } else {
        setAppointments(allAppointments.filter(app => app.patientId === uid));
      }

      // 3. Fetch medical reports
      const repsColRef = collection(db, 'reports');
      const repsSnap = await getDocs(repsColRef);
      const allReports: MedicalReport[] = [];
      repsSnap.forEach((doc) => {
        allReports.push(doc.data() as MedicalReport);
      });

      // Filter reports (patients only see their own)
      if (role === 'admin') {
        setReports(allReports);
      } else {
        setReports(allReports.filter(rep => rep.patientId === uid));
      }

    } catch (err) {
      console.error("Error pulling database records:", err);
    }
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseConfigured) {
      alert("Firebase has not been fully provisioned yet. Using demo login modes below!");
      return;
    }
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Google authentication error:", error);
    }
  };

  const loginAsGuest = async (name: string, email: string, role: 'patient' | 'admin' = 'patient') => {
    setLoading(true);
    const mockUid = `guest_${Math.random().toString(36).substring(2, 9)}`;
    const guestUser = {
      uid: mockUid,
      displayName: name,
      email: email,
      isAnonymous: false,
    };

    const isBootstrappedAdmin = email === BOOTSTRAPPED_ADMIN_EMAIL || role === 'admin';

    const guestProfile: UserProfile = {
      uid: mockUid,
      name: name,
      email: email,
      role: isBootstrappedAdmin ? 'admin' : 'patient',
      createdAt: new Date().toISOString()
    };

    if (isFirebaseConfigured) {
      try {
        // Authenticate anonymously
        const credentials = await signInAnonymously(auth);
        const fbUid = credentials.user.uid;
        
        // Write the customized guest profile with customized name, email, and role
        const customProfile: UserProfile = {
          uid: fbUid,
          name: name,
          email: email,
          role: isBootstrappedAdmin ? 'admin' : 'patient',
          createdAt: new Date().toISOString()
        };

        await setDoc(doc(db, 'users', fbUid), customProfile);
        setUser(credentials.user);
        setProfile(customProfile);
        await refreshFirestoreData(fbUid, customProfile.role);
      } catch (err) {
        console.error("Failed anonymous log-in integration:", err);
      }
    } else {
      // Local mode fallback
      setUser(guestUser);
      setProfile(guestProfile);
      
      // Filter existing local appointments & reports
      const savedApps = localStorage.getItem('hospital_appointments');
      const apps: Appointment[] = savedApps ? JSON.parse(savedApps) : [];
      if (guestProfile.role === 'admin') {
        setAppointments(apps);
      } else {
        setAppointments(apps.filter(ap => ap.patientId === mockUid));
      }

      const savedReps = localStorage.getItem('hospital_reports');
      const reps: MedicalReport[] = savedReps ? JSON.parse(savedReps) : [];
      if (guestProfile.role === 'admin') {
        setReports(reps);
      } else {
        setReports(reps.filter(rp => rp.patientId === mockUid));
      }
    }
    setLoading(false);
  };

  const logout = async () => {
    setLoading(true);
    if (isFirebaseConfigured) {
      try {
        await signOut(auth);
      } catch (err) {
        console.error("Sign-out failed:", err);
      }
    } else {
      setUser(null);
      setProfile(null);
      setAppointments([]);
      setReports([]);
    }
    setLoading(false);
  };

  // Secure write operations
  const bookAppointment = async (appointmentData: Omit<Appointment, 'id' | 'patientId' | 'status' | 'createdAt' | 'updatedAt'>) => {
    if (!profile) return;
    const path = 'appointments';
    try {
      const newAppId = `app_${Math.random().toString(36).substring(2, 9)}`;
      const fullAppointment: Appointment = {
        ...appointmentData,
        id: newAppId,
        patientId: profile.uid,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      if (isFirebaseConfigured && db) {
        await setDoc(doc(db, 'appointments', newAppId), fullAppointment);
        await refreshFirestoreData(profile.uid, profile.role);
      } else {
        // Local mode fallback
        const existingApps = localStorage.getItem('hospital_appointments');
        const list: Appointment[] = existingApps ? JSON.parse(existingApps) : [];
        list.push(fullAppointment);
        localStorage.setItem('hospital_appointments', JSON.stringify(list));
        
        // Re-filter local list
        setAppointments(profile.role === 'admin' ? list : list.filter(ap => ap.patientId === profile.uid));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const updateAppointmentStatus = async (id: string, status: Appointment['status']) => {
    if (!profile) return;
    const path = `appointments/${id}`;
    try {
      if (isFirebaseConfigured && db) {
        await updateDoc(doc(db, 'appointments', id), {
          status,
          updatedAt: new Date().toISOString()
        });
        await refreshFirestoreData(profile.uid, profile.role);
      } else {
        const existingApps = localStorage.getItem('hospital_appointments');
        const list: Appointment[] = existingApps ? JSON.parse(existingApps) : [];
        const index = list.findIndex(ap => ap.id === id);
        if (index !== -1) {
          list[index].status = status;
          list[index].updatedAt = new Date().toISOString();
          localStorage.setItem('hospital_appointments', JSON.stringify(list));
          setAppointments(profile.role === 'admin' ? list : list.filter(ap => ap.patientId === profile.uid));
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const uploadMedicalReport = async (reportData: Omit<MedicalReport, 'id' | 'patientId' | 'createdAt'>) => {
    if (!profile) return;
    const path = 'reports';
    try {
      const newReportId = `rep_${Math.random().toString(36).substring(2, 9)}`;
      const fullReport: MedicalReport = {
        ...reportData,
        id: newReportId,
        patientId: profile.uid,
        createdAt: new Date().toISOString()
      };

      if (isFirebaseConfigured && db) {
        await setDoc(doc(db, 'reports', newReportId), fullReport);
        await refreshFirestoreData(profile.uid, profile.role);
      } else {
        const existingReports = localStorage.getItem('hospital_reports');
        const list: MedicalReport[] = existingReports ? JSON.parse(existingReports) : [];
        list.push(fullReport);
        localStorage.setItem('hospital_reports', JSON.stringify(list));
        setReports(profile.role === 'admin' ? list : list.filter(rp => rp.patientId === profile.uid));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const addDoctor = async (doctorData: Omit<Doctor, 'id'>) => {
    const path = 'doctors';
    try {
      const newDoctorId = `doc_${Math.random().toString(36).substring(2, 9)}`;
      const fullDoctor: Doctor = {
        ...doctorData,
        id: newDoctorId
      };

      if (isFirebaseConfigured && db) {
        await setDoc(doc(db, 'doctors', newDoctorId), fullDoctor);
        if (profile) await refreshFirestoreData(profile.uid, profile.role);
      } else {
        const list = [...doctors, fullDoctor];
        localStorage.setItem('hospital_doctors', JSON.stringify(list));
        setDoctors(list);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      loading,
      isAdmin: profile?.role === 'admin',
      doctors,
      appointments,
      reports,
      firebaseActive: isFirebaseConfigured,
      loginWithGoogle,
      loginAsGuest,
      logout,
      bookAppointment,
      updateAppointmentStatus,
      uploadMedicalReport,
      addDoctor
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
