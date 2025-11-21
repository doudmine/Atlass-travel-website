import React from 'react';
import { Facebook, Instagram, Mail, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-emerald-900 text-emerald-50 pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-px bg-white/10"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-800/50 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20 text-start">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-8">
             <a href="#" className="text-3xl font-serif italic font-bold text-white inline-block mb-4">
                Tazwit<span className="text-emerald-400">.</span>
            </a>
            <p className="text-emerald-200/80 text-lg font-light leading-relaxed max-w-md">
              {t.footer.description}
            </p>
            
            <div className="pt-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-4">{t.footer.subscribe}</h4>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        placeholder={t.footer.emailPlaceholder} 
                        className="bg-emerald-950/50 border border-emerald-800 rounded-full px-6 py-3 text-white placeholder:text-emerald-700 w-full focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                    <button className="bg-white text-emerald-900 p-3 rounded-full hover:bg-emerald-100 transition-colors">
                        <ArrowRight size={20} className="rtl:rotate-180" />
                    </button>
                </div>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
                <h3 className="text-white font-serif text-xl mb-6">{t.footer.sectionExplore}</h3>
                <ul className="space-y-4 text-emerald-200/80 font-light">
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkAgadir}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkTaghazout}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkSahara}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkTransfers}</a></li>
                </ul>
            </div>

            <div>
                <h3 className="text-white font-serif text-xl mb-6">{t.footer.sectionCompany}</h3>
                <ul className="space-y-4 text-emerald-200/80 font-light">
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkAbout}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkGuide}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkSustain}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.footer.linkContact}</a></li>
                </ul>
            </div>

            <div>
                <h3 className="text-white font-serif text-xl mb-6">{t.footer.sectionContact}</h3>
                <ul className="space-y-4 text-emerald-200/80 font-light">
                <li>Agadir, Morocco</li>
                <li><a href="tel:+212670808684" className="hover:text-white block" dir="ltr">+212 670 80 8684</a></li>
                <li><a href="mailto:tazwittour@gmail.com" className="hover:text-white block">tazwittour@gmail.com</a></li>
                <li className="flex gap-4 pt-4">
                    <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
                    <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
                </li>
                </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-emerald-400/60 font-medium">
          <p>© {new Date().getFullYear()} Tazwit Tours. {t.footer.rights}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-emerald-200 transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-emerald-200 transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;