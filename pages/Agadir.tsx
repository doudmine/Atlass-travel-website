
import React, { useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import TourGrid from '../components/TourGrid';
import { MapPin, Sun, Anchor, Coffee } from 'lucide-react';

const Agadir: React.FC = () => {
  const { t, language } = useLanguage();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Custom Hero for Agadir */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src="https://picsum.photos/1920/1080?random=88" 
          alt="Agadir Beach" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-sand-50"></div>
        
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="animate-fade-in-up max-w-4xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-widest mb-4">
               {t.nav.agadir}
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              {t.agadirPage.subtitle}
            </h1>
          </div>
        </div>
      </div>

      {/* Introduction Section */}
      <div className="container mx-auto px-6 -mt-20 relative z-10 max-w-6xl">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-emerald-900 mb-6">
                        {t.agadirPage.introTitle}
                    </h2>
                    <p className="text-slate-600 leading-relaxed font-light text-lg mb-8">
                        {t.agadirPage.introText}
                    </p>
                    
                    {/* Quick Guide Stats */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex items-start gap-3">
                            <div className="bg-orange-50 p-2 rounded-lg text-orange-500">
                                <Sun size={20} />
                            </div>
                            <div>
                                <span className="block text-xs font-bold uppercase text-slate-400 tracking-wider">{t.agadirPage.guideTitle}</span>
                                <span className="font-medium text-slate-800">{t.agadirPage.bestTime}</span>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                             <div className="bg-blue-50 p-2 rounded-lg text-blue-500">
                                <MapPin size={20} />
                            </div>
                             <div>
                                <span className="block text-xs font-bold uppercase text-slate-400 tracking-wider">{t.hero.explore}</span>
                                <span className="font-medium text-slate-800">{t.agadirPage.attractions}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-2 gap-4 h-full min-h-[300px]">
                    <img src="https://picsum.photos/400/500?random=201" className="w-full h-full object-cover rounded-2xl" alt="Agadir Marina" />
                    <div className="flex flex-col gap-4 h-full">
                         <img src="https://picsum.photos/400/250?random=202" className="w-full h-1/2 object-cover rounded-2xl" alt="Souk" />
                         <img src="https://picsum.photos/400/250?random=203" className="w-full h-1/2 object-cover rounded-2xl" alt="Kasbah" />
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Filtered Tour Grid */}
      <TourGrid 
        initialFilter="Agadir" 
        showFilters={false} 
        title={t.agadirPage.toursTitle} 
        subtitle={t.agadirPage.toursSubtitle} 
      />

      {/* Simple Decorative Footer Divider */}
      <div className="h-24 bg-sand-50"></div>
    </div>
  );
};

export default Agadir;
