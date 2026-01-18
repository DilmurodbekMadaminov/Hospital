import React, { useState, useEffect } from 'react';
import { useSearchParams } from '../components/Layout';
import { Search, Filter } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import { DOCTORS, CATEGORIES } from '../constants';
import { DoctorCategory } from '../types';

const Doctors: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') as DoctorCategory || DoctorCategory.ALL;
  
  const [selectedCategory, setSelectedCategory] = useState<DoctorCategory>(initialCat);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    // Sync URL param with state if it changes externally
    const cat = searchParams.get('cat') as DoctorCategory;
    if (cat && Object.values(DoctorCategory).includes(cat)) {
        setSelectedCategory(cat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: DoctorCategory) => {
    setSelectedCategory(cat);
    if (cat === DoctorCategory.ALL) {
        searchParams.delete('cat');
    } else {
        searchParams.set('cat', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesCategory = selectedCategory === DoctorCategory.ALL || doc.category === selectedCategory;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-slate-900">Shifokorlar</h1>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Shifokorni ism yoki manzil bo'yicha qidiring..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 hide-scrollbar">
           {CATEGORIES.map(cat => (
             <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {/* Results */}
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doc => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Filter size={32} />
          </div>
          <p className="text-slate-500 font-medium">Bunday shifokor topilmadi.</p>
          <button 
            onClick={() => { setSelectedCategory(DoctorCategory.ALL); setSearchTerm(''); }}
            className="text-blue-600 text-sm mt-2 hover:underline"
          >
            Filtrlarni tozalash
          </button>
        </div>
      )}
    </div>
  );
};

export default Doctors;