import React, { useState } from 'react';
import { User, Calendar, Settings, LogOut, FileText, Download, Pill, Activity, ChevronRight } from 'lucide-react';
import { MOCK_APPOINTMENTS, MOCK_PRESCRIPTIONS, MOCK_LAB_RESULTS } from '../constants';
import { Link } from '../components/Layout';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'prescriptions' | 'results'>('appointments');

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar / User Info */}
        <aside className="w-full md:w-80 flex-shrink-0">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center">
            <div className="relative inline-block">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mx-auto flex items-center justify-center text-blue-600 mb-4 border-4 border-white shadow-md">
                <User size={40} />
              </div>
              <div className="absolute bottom-4 right-0 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Abdulla Oripov</h2>
            <p className="text-slate-500 text-sm mb-6">+998 90 123 45 67</p>
            
            <div className="flex flex-col gap-2 text-left">
              <button 
                onClick={() => setActiveTab('appointments')}
                className={`flex items-center gap-3 p-3 rounded-lg font-medium text-sm transition-colors ${activeTab === 'appointments' ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-50 text-slate-600'}`}
              >
                <Calendar size={18} /> Mening qabullarim
              </button>
              <button 
                onClick={() => setActiveTab('prescriptions')}
                className={`flex items-center gap-3 p-3 rounded-lg font-medium text-sm transition-colors ${activeTab === 'prescriptions' ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-50 text-slate-600'}`}
              >
                <Pill size={18} /> Retseptlarim
              </button>
              <button 
                onClick={() => setActiveTab('results')}
                className={`flex items-center gap-3 p-3 rounded-lg font-medium text-sm transition-colors ${activeTab === 'results' ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-50 text-slate-600'}`}
              >
                <Activity size={18} /> Tahlil natijalari
              </button>
              <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 text-slate-600 font-medium text-sm transition-colors">
                <Settings size={18} /> Sozlamalar
              </button>
              <div className="h-px bg-slate-100 my-2"></div>
              <Link to="/onboarding" className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 font-medium text-sm transition-colors">
                <LogOut size={18} /> Chiqish
              </Link>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-5 text-white shadow-lg">
             <h3 className="font-bold mb-1">Premium a'zo bo'ling</h3>
             <p className="text-xs text-purple-100 mb-3 opacity-90">Cheksiz online konsultatsiyalar va chegirmalar.</p>
             <button className="w-full bg-white text-purple-600 py-2 rounded-lg text-xs font-bold hover:bg-purple-50 transition-colors">Batafsil</button>
          </div>
        </aside>

        {/* Main Content - Medical Cabinet */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
             <h1 className="text-2xl font-bold text-slate-900">
               {activeTab === 'appointments' && 'Mening qabullarim'}
               {activeTab === 'prescriptions' && 'Mening retseptlarim'}
               {activeTab === 'results' && 'Tahlil natijalari'}
             </h1>
          </div>

          <div className="space-y-4">
            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
               <>
                {MOCK_APPOINTMENTS.map(app => (
                  <div key={app.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${app.status === 'Yakunlandi' ? 'bg-slate-100 text-slate-500' : 'bg-green-100 text-green-600'}`}>
                        <Calendar size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">{app.doctorName}</h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-slate-500">
                          <span>{app.date}</span>
                          <span className="w-1 h-1 bg-slate-300 rounded-full self-center"></span>
                          <span>{app.time}</span>
                          <span className="w-1 h-1 bg-slate-300 rounded-full self-center"></span>
                          <span className="font-medium text-slate-700">{app.type}</span>
                        </div>
                        <span className={`inline-block mt-2 text-xs px-2 py-0.5 rounded border ${
                          app.status === 'Yakunlandi' 
                            ? 'bg-slate-50 border-slate-200 text-slate-500' 
                            : 'bg-green-50 border-green-200 text-green-700 font-medium'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex sm:flex-col gap-2 sm:items-end">
                      {app.status === 'Yakunlandi' ? (
                        <button className="flex items-center gap-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                          <Download size={16} /> Xulosani yuklash
                        </button>
                      ) : (
                        <>
                            <button className="flex-1 sm:w-32 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                                Qo'ng'iroq
                            </button>
                            <button className="flex-1 sm:w-32 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                                Bekor qilish
                            </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
               </>
            )}

            {/* Prescriptions Tab */}
            {activeTab === 'prescriptions' && (
                <>
                  {MOCK_PRESCRIPTIONS.map(p => (
                      <div key={p.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-4">
                              <div>
                                  <h3 className="font-bold text-slate-900 text-lg">{p.diagnosis}</h3>
                                  <p className="text-sm text-slate-500">Shifokor: {p.doctorName} • {p.date}</p>
                              </div>
                              <button className="text-blue-600 bg-blue-50 p-2 rounded-lg hover:bg-blue-100 transition-colors">
                                  <Download size={20} />
                              </button>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-lg">
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Buyurilgan dorilar</h4>
                              <div className="flex flex-wrap gap-2">
                                  {p.medicines.map((med, idx) => (
                                      <span key={idx} className="bg-white border border-slate-200 px-3 py-1 rounded-full text-sm text-slate-700 flex items-center gap-1">
                                          <Pill size={14} className="text-blue-500" /> {med}
                                      </span>
                                  ))}
                              </div>
                          </div>
                      </div>
                  ))}
                  {MOCK_PRESCRIPTIONS.length === 0 && <p className="text-center text-slate-500 py-10">Retseptlar yo'q</p>}
                </>
            )}

            {/* Lab Results Tab */}
            {activeTab === 'results' && (
                <>
                  {MOCK_LAB_RESULTS.map(res => (
                      <div key={res.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                                  <FileText size={24} />
                              </div>
                              <div>
                                  <h3 className="font-bold text-slate-900">{res.title}</h3>
                                  <p className="text-sm text-slate-500">{res.laboratory} • {res.date}</p>
                              </div>
                          </div>
                          <div className="flex items-center gap-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${res.status === 'Tayyor' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                  {res.status}
                              </span>
                              {res.status === 'Tayyor' && (
                                  <button className="text-slate-400 hover:text-blue-600 transition-colors">
                                      <ChevronRight size={24} />
                                  </button>
                              )}
                          </div>
                      </div>
                  ))}
                </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;