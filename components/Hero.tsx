
import React, { useState } from 'react';
import { Search, MapPin, Calendar } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from './Router';
import { heroImage } from '../data';

const Hero: React.FC = () => {
    const { t } = useLanguage();
    const { navigate } = useRouter();
    const [location, setLocation] = useState('Agadir');

    const handleExplore = () => {
        navigate('tours', { filter: location });
    };

    return (
        <div className="relative min-h-[110vh] flex items-center justify-center overflow-hidden pb-20">
            {/* Background Image with Modern Gradient Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImage}
                    alt="Agadir Coastline"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 container mx-auto px-4 text-center mt-20">
                <div className="animate-fade-in-up">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white font-serif tracking-tight leading-[1.1]">
                        {t.hero.titlePrefix} <br />
                        <span className="italic font-light">{t.hero.titleHighlight}</span> {t.hero.titleSuffix}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto mb-12 font-light tracking-wide leading-relaxed">
                        {t.hero.subtitle}
                    </p>
                </div>

                {/* Modern Search Bar / Filter Component */}
                <div className="bg-white/95 backdrop-blur-sm p-2 rounded-[2rem] shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2 md:gap-0 animate-fade-in-up delay-100 border border-white/20">
                    <div className="flex-1 w-full md:w-auto flex items-center gap-3 px-6 py-4 border-b md:border-b-0 md:border-e border-slate-100">
                        <div className="bg-emerald-50 p-2 rounded-full text-emerald-600">
                            <MapPin size={20} />
                        </div>
                        <div className="text-start flex-grow">
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">{t.hero.searchLocation}</label>
                            <select
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="bg-transparent font-semibold text-slate-800 outline-none w-full cursor-pointer appearance-none"
                            >
                                <option value="Agadir">{t.filters.agadir}</option>
                                <option value="Taghazout">{t.filters.taghazout}</option>
                                <option value="Excursion">{t.filters.excursion}</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex-1 w-full md:w-auto flex items-center gap-3 px-6 py-4 border-b md:border-b-0 md:border-e border-slate-100">
                        <div className="bg-orange-50 p-2 rounded-full text-orange-500">
                            <Calendar size={20} />
                        </div>
                        <div className="text-start">
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">{t.hero.searchDate}</label>
                            <span className="block font-semibold text-slate-800 cursor-pointer">{t.hero.searchAnytime}</span>
                        </div>
                    </div>

                    <div className="p-2 w-full md:w-auto">
                        <button
                            onClick={handleExplore}
                            className="w-full md:w-auto bg-emerald-900 hover:bg-emerald-800 text-white px-8 py-4 rounded-[1.5rem] font-bold transition-all shadow-lg flex items-center justify-center gap-2 group"
                        >
                            <Search size={20} />
                            <span>{t.hero.explore}</span>
                        </button>
                    </div>
                </div>

                {/* Trust Signals */}
                <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80 text-sm font-medium tracking-wide">
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full"></span> {t.hero.trustRated}
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full"></span> {t.hero.trustExperts}
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full"></span> {t.hero.trustCancel}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Hero;