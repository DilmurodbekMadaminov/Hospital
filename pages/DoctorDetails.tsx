import React, { useState } from 'react';
import { useParams, useNavigate } from '../components/Layout';
import { Star, MapPin, Clock, Video, Calendar, CreditCard, CheckCircle } from 'lucide-react';
import { DOCTORS } from '../constants';

const DoctorDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const doctor = DOCTORS.find(d => d.id === id);

  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingType, setBookingType] = useState<'Online' | 'Offline'>('Offline');
  const [showSuccess, setShowSuccess] = useState(false);

  if (!doctor) {
    return <div className="p-8 text-center">Shifokor topilmadi</div>;
  }

  // Generate next 5 days
  const dates = Array.from({ length: 5 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      day: d.getDate(),
      weekday: d.toLocaleDateString('uz-UZ', { weekday: 'short' }),
      full: d.toISOString()
    };
  });

  const times = ['09:00', '10:00', '11:30', '14:00', '15:30', '17:00'];

  const handleBook = () => {
    if (!selectedDate || !selectedTime) return;
    setShowSuccess(true);
    // In a real app, this would send data to API
    setTimeout(() => {
      navigate('/profile');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center animate-fade-in-up">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
          <CheckCircle size={48} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Qabul muvaffaqiyatli band qilindi!</h2>
        <p className="text-slate-600 max-w-xs mx-auto mb-8">
          Siz {doctor.name} qabuliga yozildingiz. Batafsil ma'lumot profilingizda.
        </p>
        <button onClick={() => navigate('/profile')} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-medium">
          Profilga o'tish
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-10">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row gap-6 items-start">
        <img src={doctor.imageUrl} alt={doctor.name} className="w-32 h-32 rounded-xl object-cover bg-slate-200 shadow-inner" />
        <div className="flex-1 w-full">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">{doctor.category}</span>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1 mb-2">{doctor.name}</h1>
              <div className="flex items-center gap-4 text-slate-500 text-sm mb-4">
                <span className="flex items-center gap-1"><Star className="text-amber-400 fill-amber-400" size={16}/> {doctor.rating} ({doctor.reviewCount} sharh)</span>
                <span className="flex items-center gap-1"><Clock size={16}/> {doctor.experience} yil tajriba</span>
              </div>
            </div>
            <div className="hidden md:block text-right">
              <span className="block text-sm text-slate-400">Qabul narxi</span>
              <span className="block text-2xl font-bold text-slate-900">{doctor.price.toLocaleString()} UZS</span>
            </div>
          </div>
          
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
             <h3 className="font-semibold text-slate-900 mb-2">Shifokor haqida</h3>
             <p className="text-slate-600 text-sm leading-relaxed">{doctor.about}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Booking Section */}
        <div className="md:col-span-2 space-y-8">
            {/* Type Selection */}
            <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Video className="text-blue-600" /> Qabul turi
                </h3>
                <div className="flex gap-4">
                    <button 
                        onClick={() => setBookingType('Offline')}
                        className={`flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${bookingType === 'Offline' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
                    >
                        <MapPin size={24} />
                        <span className="font-medium">Klinikada (Offline)</span>
                    </button>
                    <button 
                        onClick={() => setBookingType('Online')}
                        className={`flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${bookingType === 'Online' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
                    >
                        <Video size={24} />
                        <span className="font-medium">Video orqali (Online)</span>
                    </button>
                </div>
            </div>

            {/* Date Selection */}
            <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Calendar className="text-blue-600" /> Sana tanlang
                </h3>
                <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
                    {dates.map((d, i) => (
                        <button 
                            key={i} 
                            onClick={() => setSelectedDate(i)}
                            className={`min-w-[80px] p-3 rounded-xl border flex flex-col items-center transition-all ${selectedDate === i ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                        >
                            <span className={`text-xs ${selectedDate === i ? 'text-slate-300' : 'text-slate-400'}`}>{d.weekday}</span>
                            <span className="text-xl font-bold">{d.day}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Time Selection */}
            {selectedDate !== null && (
                <div className="animate-fade-in-up">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Clock className="text-blue-600" /> Vaqt tanlang
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {times.map((t) => (
                            <button
                                key={t}
                                onClick={() => setSelectedTime(t)}
                                className={`py-2 px-4 rounded-lg border text-sm font-medium transition-all ${selectedTime === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400'}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>

        {/* Summary Card */}
        <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg sticky top-24">
                <h3 className="font-bold text-slate-900 mb-4 pb-4 border-b border-slate-100">To'lov ma'lumotlari</h3>
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Shifokor</span>
                        <span className="font-medium text-right text-slate-900">{doctor.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Turi</span>
                        <span className="font-medium text-right text-slate-900">{bookingType}</span>
                    </div>
                    {selectedDate !== null && selectedTime && (
                         <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Vaqt</span>
                            <span className="font-medium text-right text-slate-900">{dates[selectedDate].weekday}, {selectedTime}</span>
                        </div>
                    )}
                    <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                        <span className="font-bold text-slate-900">Jami</span>
                        <span className="font-bold text-xl text-blue-600">{doctor.price.toLocaleString()} UZS</span>
                    </div>
                </div>

                <button 
                    disabled={!selectedDate || !selectedTime}
                    onClick={handleBook}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                >
                    <CreditCard size={18} />
                    Band qilish
                </button>
                <p className="text-xs text-center text-slate-400 mt-3">To'lov xavfsizligi kafolatlangan</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;