import { Doctor, DoctorCategory, Prescription, LabResult } from './types';

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Aziza Rahimova',
    category: DoctorCategory.CARDIOLOGIST,
    rating: 4.9,
    experience: 12,
    price: 150000,
    location: 'Shifokorlar markazi, Chilonzor',
    imageUrl: 'https://picsum.photos/200/200?random=1',
    isOnline: true,
    about: 'Yurak-qon tomir kasalliklari bo\'yicha oliy toifali shifokor. 12 yillik tajribaga ega.',
    reviewCount: 124
  },
  {
    id: '2',
    name: 'Dr. Jasur Aliyev',
    category: DoctorCategory.NEUROLOGIST,
    rating: 4.8,
    experience: 8,
    price: 120000,
    location: 'Akfa Medline',
    imageUrl: 'https://picsum.photos/200/200?random=2',
    isOnline: false,
    about: 'Asab tizimi kasalliklarini davolash va reabilitatsiya bo\'yicha mutaxassis.',
    reviewCount: 89
  },
  {
    id: '3',
    name: 'Dr. Malika Karimova',
    category: DoctorCategory.PEDIATRICIAN,
    rating: 5.0,
    experience: 15,
    price: 100000,
    location: 'Yunusobod Oilaviy Poliklinikasi',
    imageUrl: 'https://picsum.photos/200/200?random=3',
    isOnline: true,
    about: 'Bolalar kasalliklarini erta aniqlash va profilaktika qilish bo\'yicha ekspert.',
    reviewCount: 210
  },
  {
    id: '4',
    name: 'Dr. Sanjarbek Ismoilov',
    category: DoctorCategory.DENTIST,
    rating: 4.7,
    experience: 6,
    price: 80000,
    location: 'Stoma Dent',
    imageUrl: 'https://picsum.photos/200/200?random=4',
    isOnline: false,
    about: 'Zamonaviy stomatologiya va implantologiya.',
    reviewCount: 56
  },
  {
    id: '5',
    name: 'Dr. Dilnoza Usmonova',
    category: DoctorCategory.DERMATOLOGIST,
    rating: 4.9,
    experience: 10,
    price: 130000,
    location: 'Skin Care Center',
    imageUrl: 'https://picsum.photos/200/200?random=5',
    isOnline: true,
    about: 'Teri kasalliklari va kosmetologiya bo\'yicha mutaxassis.',
    reviewCount: 145
  },
  {
    id: '6',
    name: 'Dr. Rustam Ahmedov',
    category: DoctorCategory.SURGEON,
    rating: 4.6,
    experience: 20,
    price: 200000,
    location: 'Respublika Shoshilinch Tibbiy Yordam',
    imageUrl: 'https://picsum.photos/200/200?random=6',
    isOnline: false,
    about: 'Umumiy jarrohlik va travmatologiya.',
    reviewCount: 312
  }
];

export const CATEGORIES = Object.values(DoctorCategory);

export const MOCK_APPOINTMENTS = [
  {
    id: 'a1',
    doctorId: '1',
    doctorName: 'Dr. Aziza Rahimova',
    date: '2023-10-25',
    time: '14:30',
    type: 'Online',
    status: 'Yakunlandi',
    price: 150000
  },
  {
    id: 'a2',
    doctorId: '3',
    doctorName: 'Dr. Malika Karimova',
    date: '2023-10-28',
    time: '10:00',
    type: 'Offline',
    status: 'Qabul qilindi',
    price: 100000
  }
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'p1',
    doctorName: 'Dr. Aziza Rahimova',
    date: '2023-10-25',
    diagnosis: 'Arterial gipertoniya',
    medicines: ['Concor 5mg', 'Lorinista 50mg', 'Asparkam'],
    pdfUrl: '#'
  },
  {
    id: 'p2',
    doctorName: 'Dr. Jasur Aliyev',
    date: '2023-09-15',
    diagnosis: 'Umurtqa osteoxondrozi',
    medicines: ['Mydocalm 150mg', 'Nimesil'],
    pdfUrl: '#'
  }
];

export const MOCK_LAB_RESULTS: LabResult[] = [
  {
    id: 'l1',
    title: 'Umumiy qon tahlili',
    laboratory: 'Intermed Innovation',
    date: '2023-10-24',
    status: 'Tayyor',
    pdfUrl: '#'
  },
  {
    id: 'l2',
    title: 'MRT Tekshiruvi',
    laboratory: 'City Med',
    date: '2023-10-28',
    status: 'Jarayonda',
    pdfUrl: '#'
  }
];