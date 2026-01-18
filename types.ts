export enum DoctorCategory {
  ALL = 'Barchasi',
  NEUROLOGIST = 'Nevrolog',
  DENTIST = 'Stomatolog',
  CARDIOLOGIST = 'Kardiolog',
  PEDIATRICIAN = 'Pediatr',
  DERMATOLOGIST = 'Dermatolog',
  SURGEON = 'Jarroh',
  THERAPIST = 'Terapevt'
}

export interface Doctor {
  id: string;
  name: string;
  category: DoctorCategory;
  rating: number;
  experience: number; // in years
  price: number; // in UZS
  location: string; // District/Clinic name
  imageUrl: string;
  isOnline: boolean;
  about: string;
  reviewCount: number;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'Online' | 'Offline';
  status: 'Qabul qilindi' | 'Yakunlandi' | 'Bekor qilindi';
  price: number;
}

export interface Prescription {
  id: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  medicines: string[];
  pdfUrl: string;
}

export interface LabResult {
  id: string;
  title: string;
  laboratory: string;
  date: string;
  status: 'Tayyor' | 'Jarayonda';
  pdfUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}