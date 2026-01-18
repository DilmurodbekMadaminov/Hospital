import React from 'react';
import { Link } from '../components/Layout';
import { Stethoscope, Calendar, Video, ArrowRight } from 'lucide-react';

const Onboarding: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-md mx-auto animate-fade-in-up">
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl shadow-blue-200">
          <Stethoscope size={40} />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Hello Care</h1>
        <p className="text-slate-500 text-lg mb-10 leading-relaxed">
          Sog'lig'ingizni ishonchli qo'llarga topshiring. Eng yaxshi shifokorlarni toping va navbatsiz qabulga yoziling.
        </p>

        <div className="grid grid-cols-1 gap-6 w-full mb-10">
          <div 
            className="flex items-center gap-4 text-left p-4 rounded-xl bg-slate-50 border border-slate-100 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
             <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
               <Video size={20} />
             </div>
             <div>
               <h3 className="font-bold text-slate-900">Online Konsultatsiya</h3>
               <p className="text-sm text-slate-500">Uydan chiqmasdan shifokor qabuli.</p>
             </div>
          </div>
          <div 
            className="flex items-center gap-4 text-left p-4 rounded-xl bg-slate-50 border border-slate-100 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
          >
             <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
               <Calendar size={20} />
             </div>
             <div>
               <h3 className="font-bold text-slate-900">Qulay Vaqt</h3>
               <p className="text-sm text-slate-500">O'zingizga mos vaqtni tanlang.</p>
             </div>
          </div>
        </div>

        <Link 
          to="/login"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-200 animate-subtle-pulse"
          style={{ animationDelay: '0.6s' }}
        >
          Boshlash <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
};

export default Onboarding;