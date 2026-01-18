import React from 'react';
import { Link } from '../components/Layout';
import { Search, Activity, Sparkles, ArrowRight, Stethoscope, Phone } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import { DOCTORS, CATEGORIES } from '../constants';
import { DoctorCategory } from '../types';

const Home: React.FC = () => {
  const topDoctors = DOCTORS.filter(d => d.rating >= 4.9).slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-500 text-white pt-10 pb-16 px-4 rounded-b-[2rem] shadow-lg relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-10 -mb-10"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Sog'lig'ingiz - bizning <br/> g'amxo'rligimizda
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Eng malakali shifokorlarni toping, onlayn konsultatsiya oling yoki qabulga navbatsiz yoziling.
          </p>
          
          <div className="bg-white p-2 rounded-2xl shadow-xl flex items-center max-w-md mx-auto transform translate-y-8 border border-slate-100">
            <Search className="text-slate-400 ml-3 w-6 h-6" />
            <input 
              type="text" 
              placeholder="Shifokor, mutaxassislik yoki klinika..." 
              className="flex-grow p-3 outline-none text-slate-700 placeholder-slate-400"
            />
            <button className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors">
              Qidirish
            </button>
          </div>
        </div>
      </section>

      {/* Emergency & Quick Actions */}
      <section className="max-w-7xl mx-auto px-4 w-full mt-4 flex justify-end">
        <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-full shadow-lg transition-transform hover:scale-105 animate-pulse">
            <Phone size={18} className="animate-bounce" />
            <span className="font-bold">103 Tez Yordam</span>
        </button>
      </section>

      {/* AI Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white flex items-center justify-between shadow-md relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-yellow-300 animate-pulse" />
              <span className="font-bold text-yellow-300 uppercase text-xs tracking-wider">Yangi imkoniyat</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold mb-2">AI Yordamchi Diagnostika</h2>
            <p className="text-purple-100 mb-4 text-sm md:text-base max-w-md">Simptomlaringizni yozing va sun'iy intellekt sizga to'g'ri shifokor tavsiya qiladi.</p>
            <Link to="/ai-helper" className="inline-block bg-white text-purple-700 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-purple-50 transition-colors">
              Hozir sinab ko'ring
            </Link>
          </div>
          <Activity className="absolute right-[-20px] bottom-[-20px] w-48 h-48 text-white opacity-10" />
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-900">Mutaxassisliklar</h2>
          <Link to="/doctors" className="text-blue-600 text-sm font-medium flex items-center gap-1">Barchasi <ArrowRight size={16}/></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.filter(c => c !== DoctorCategory.ALL).slice(0, 4).map((cat, idx) => (
            <Link to={`/doctors?cat=${cat}`} key={idx} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-3 group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Stethoscope size={24} />
              </div>
              <span className="font-medium text-slate-700 text-sm group-hover:text-blue-600 transition-colors">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Doctors */}
      <section className="max-w-7xl mx-auto px-4 w-full mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Eng yaxshi shifokorlar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topDoctors.map(doctor => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;