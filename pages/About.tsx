
import React, { useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { ShieldCheck, HeartHandshake, Globe2, ArrowRight } from 'lucide-react';
import { useRouter } from '../components/Router';

const About: React.FC = () => {
  const { t } = useLanguage();
  const { navigate } = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src="https://picsum.photos/1920/1080?random=77" 
          alt="Moroccan Team" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-sand-50"></div>
        
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="animate-fade-in-up max-w-4xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-widest mb-4">
               Tazwit Tours
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              {t.aboutPage.subtitle}
            </h1>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="container mx-auto px-6 -mt-20 relative z-10 max-w-6xl">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                    <h2 className="text-4xl font-serif font-bold text-emerald-900">
                        {t.aboutPage.introTitle}
                    </h2>
                    <p className="text-slate-600 leading-relaxed font-light text-lg">
                        {t.aboutPage.introText}
                    </p>
                    <div className="pt-4">
                       <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Signature_sample.svg/1200px-Signature_sample.svg.png" alt="Signature" className="h-12 opacity-40" />
                       <span className="text-sm font-bold text-emerald-900 uppercase tracking-widest mt-2 block">{t.aboutPage.founderRole}</span>
                    </div>
                </div>
                <div className="relative">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                         <img src="https://picsum.photos/600/800?random=102" className="w-full h-full object-cover" alt="Guide" />
                    </div>
                    <div className="absolute -bottom-8 -start-8 bg-sand-50 p-4 rounded-2xl shadow-xl hidden md:block">
                         <img src="https://picsum.photos/200/200?random=103" className="w-32 h-32 object-cover rounded-xl" alt="Desert Tea" />
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-24 container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-2 block">{t.aboutPage.statsTitle}</span>
            <h2 className="text-4xl font-serif font-bold text-emerald-900">{t.aboutPage.whyChooseTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                    <HeartHandshake size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-3">{t.aboutPage.stat1}</h3>
                <p className="text-slate-500 font-light leading-relaxed">{t.aboutPage.stat1Desc}</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                    <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-3">{t.aboutPage.stat2}</h3>
                <p className="text-slate-500 font-light leading-relaxed">{t.aboutPage.stat2Desc}</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
                    <Globe2 size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-3">{t.aboutPage.stat3}</h3>
                <p className="text-slate-500 font-light leading-relaxed">{t.aboutPage.stat3Desc}</p>
            </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="pb-24 container mx-auto px-6 max-w-6xl">
        <div className="bg-emerald-900 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">{t.aboutPage.ctaTitle}</h2>
                <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto font-light">{t.aboutPage.ctaText}</p>
                <button 
                    onClick={() => navigate('tours')}
                    className="bg-white text-emerald-900 px-10 py-4 rounded-full font-bold hover:bg-emerald-50 transition-all shadow-lg inline-flex items-center gap-3"
                >
                    {t.nav.bookTrip}
                    <ArrowRight size={20} className="rtl:rotate-180" />
                </button>
            </div>
        </div>
      </div>

    </div>
  );
};

export default About;
