
import React from 'react';
import { Star, ArrowUpRight, Clock } from 'lucide-react';
import { Tour } from '../types';
import { useLanguage } from '../LanguageContext';
import { useRouter } from './Router';

interface TourCardProps {
  tour: Tour;
}

const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const { language, t } = useLanguage();
  const { navigate } = useRouter();

  const handleNavigate = () => {
      navigate('tour-details', { id: tour.id });
  };

  return (
    <div 
        onClick={handleNavigate}
        className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 h-full flex flex-col border border-slate-100 cursor-pointer"
    >
      {/* Image Area */}
      <div className="relative h-[18rem] overflow-hidden">
        <img 
          src={`https://picsum.photos/600/800?random=${tour.imageSeed}`} 
          alt={tour.title[language]}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
        
        <div className="absolute top-4 start-4">
            <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-900 uppercase tracking-wider shadow-sm border border-white/50">
                {tour.category}
            </span>
        </div>

        <div className="absolute bottom-4 start-4 end-4 flex justify-between items-end">
            <div className="bg-emerald-900/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-xl font-medium text-sm shadow-lg">
               {tour.price.split('(')[0]}
            </div>
            <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg shadow-lg">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-bold text-slate-800">{tour.rating.toFixed(1)}</span>
            </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow text-start">
        <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-serif font-bold text-slate-900 leading-tight group-hover:text-emerald-700 transition-colors">
            {tour.title[language]}
            </h3>
            <div className="bg-slate-50 p-2 rounded-full text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors rtl:-scale-x-100">
                <ArrowUpRight size={18} />
            </div>
        </div>
        
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-6 flex-grow font-light">
          {tour.description[language]}
        </p>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium uppercase tracking-wider">
           <div className="flex items-center gap-1.5">
             <Clock size={14} className="text-slate-300" />
             <span>{t.card.duration}</span>
           </div>
           <button 
            onClick={(e) => {
                e.stopPropagation();
                handleNavigate();
            }}
            className="text-emerald-600 cursor-pointer group-hover:underline"
           >
            {t.card.details}
           </button>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
