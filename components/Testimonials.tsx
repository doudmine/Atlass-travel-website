import React from 'react';
import { testimonials } from '../data';
import { Star } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Testimonials: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full bg-gradient-to-b from-sand-50 to-white opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            {t.testimonials.title}
            </h2>
            <div className="flex items-center justify-center gap-4 text-slate-500">
                <div className="h-px w-12 bg-slate-300"></div>
                <span className="italic font-serif text-xl">{t.testimonials.trusted}</span>
                <div className="h-px w-12 bg-slate-300"></div>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((review, index) => (
            <div 
                key={review.id} 
                className={`p-8 rounded-[2rem] transition-all duration-300 hover:-translate-y-2 ${
                    index % 2 === 0 ? 'bg-sand-100' : 'bg-emerald-50'
                }`}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-orange-400 text-orange-400" />
                ))}
              </div>

              <p className="text-slate-700 text-base leading-relaxed mb-8 font-light">
                "{review.text[language]}"
              </p>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-black/5">
                 <img 
                    src={`https://picsum.photos/100/100?random=${review.avatarSeed}`} 
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover grayscale"
                 />
                 <div>
                    <h4 className="font-bold text-slate-900 text-sm font-serif">{review.name}</h4>
                    <span className="text-xs text-slate-400 uppercase tracking-wider">{review.date[language]}</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
