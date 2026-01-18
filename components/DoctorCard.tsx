import React from 'react';
import { Star, MapPin, Clock, Video } from 'lucide-react';
import { Doctor } from '../types';
import { Link } from './Layout';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="flex p-4 gap-4">
        <div className="relative">
          <img 
            src={doctor.imageUrl} 
            alt={doctor.name} 
            className="w-24 h-24 rounded-lg object-cover bg-slate-200"
          />
          {doctor.isOnline && (
            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full border-2 border-white font-bold flex items-center gap-1">
              <Video size={10} /> Online
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">{doctor.category}</p>
              <h3 className="font-bold text-slate-900 text-lg leading-tight mt-1">{doctor.name}</h3>
            </div>
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded text-amber-600">
              <Star size={14} fill="currentColor" />
              <span className="text-sm font-bold">{doctor.rating}</span>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-1 text-sm text-slate-500">
            <div className="flex items-center gap-1.5">
              <MapPin size={14} />
              <span className="truncate">{doctor.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{doctor.experience} yil tajriba</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-slate-50 mt-2">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400">Qabul narxi</span>
          <span className="font-bold text-slate-900">{doctor.price.toLocaleString()} UZS</span>
        </div>
        <Link 
          to={`/doctor/${doctor.id}`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium text-sm transition-colors"
        >
          Yozilish
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;