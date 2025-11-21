
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from './Router';
import { Language } from '../types';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isMobileLangDropdownOpen, setIsMobileLangDropdownOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { navigate, route } = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Allow transparent header on home, agadir, taghazout, tours, about and book pages
      const isTransparentPage = ['home', 'agadir', 'taghazout', 'tours', 'about', 'book'].includes(route);
      setIsScrolled(window.scrollY > 20 || !isTransparentPage);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target as Node)) {
        setIsMobileLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [route]);

  const navLinks = [
    { name: t.nav.agadir, action: () => navigate('agadir') },
    { name: t.nav.taghazout, action: () => navigate('taghazout') },
    { name: t.nav.tours, action: () => navigate('tours') },
    { name: t.nav.about, action: () => navigate('about') },
  ];

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setIsLangDropdownOpen(false);
    setIsMobileLangDropdownOpen(false);
  };

  const getLanguageName = (lang: Language) => {
    switch(lang) {
        case 'en': return 'English';
        case 'fr': return 'Français';
        case 'ar': return 'العربية';
        case 'zgh': return 'ⵜⴰⵎⴰⵣⵉⵖⵜ';
        default: return 'English';
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-6 ${
          isScrolled ? 'py-4' : 'py-6'
        }`}
      >
        <div 
          className={`max-w-7xl mx-auto rounded-full transition-all duration-500 flex justify-between items-center px-6 py-3 ${
            isScrolled 
              ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-slate-200/20 border border-white/20' 
              : 'bg-transparent'
          }`}
        >
          {/* Logo */}
          <button onClick={() => navigate('home')} className="flex items-center gap-2 group relative z-50">
            <span className={`text-2xl font-bold tracking-tight font-serif italic ${
              !isScrolled && !isMobileMenuOpen ? 'text-white' : 'text-emerald-900'
            }`}>
              Tazwit<span className={!isScrolled && !isMobileMenuOpen ? 'text-emerald-400' : 'text-emerald-600'}>.</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => {
                    if(link.action) link.action();
                }}
                className={`text-sm font-medium hover:text-emerald-500 transition-colors relative group ${
                  !isScrolled ? 'text-white/90' : 'text-slate-600'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* CTA & Language */}
          <div className="hidden md:flex items-center gap-4">
             {/* Language Dropdown */}
             <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    !isScrolled 
                      ? 'text-white/90 hover:bg-white/10' 
                      : 'text-slate-600 hover:bg-emerald-50'
                  }`}
                >
                  <Globe size={14} />
                  <span>{language === 'zgh' ? 'ⵥⵖ' : language}</span>
                  <ChevronDown size={12} className={`transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isLangDropdownOpen && (
                  <div className="absolute top-full mt-2 end-0 min-w-[140px] bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden py-1 animate-fade-in-up">
                     {(['en', 'fr', 'ar', 'zgh'] as Language[]).map((lang) => (
                       <button
                         key={lang}
                         onClick={() => handleLanguageSelect(lang)}
                         className={`w-full text-start px-4 py-2.5 text-sm font-medium hover:bg-emerald-50 transition-colors flex items-center justify-between ${
                           language === lang ? 'text-emerald-600 bg-emerald-50/50' : 'text-slate-600'
                         } ${lang === 'zgh' ? 'font-tifinagh' : ''}`}
                       >
                         <span>{getLanguageName(lang)}</span>
                         {language === lang && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>}
                       </button>
                     ))}
                  </div>
                )}
             </div>

            <a 
              href="tel:+212670808684" 
              className={`font-medium text-sm transition-colors ltr:font-sans rtl:font-arabic ${
                !isScrolled ? 'text-white/80 hover:text-white' : 'text-slate-500 hover:text-slate-800'
              }`}
              dir="ltr"
            >
              {t.nav.contact}
            </a>
            <button 
              onClick={() => navigate('book')}
              className={`px-6 py-2.5 rounded-full font-medium transition-all text-sm flex items-center gap-2 ${
               !isScrolled 
               ? 'bg-white text-emerald-900 hover:bg-emerald-50' 
               : 'bg-emerald-900 text-white hover:bg-emerald-800 shadow-lg shadow-emerald-900/20'
            }`}>
              {t.nav.book}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-4 md:hidden relative z-50">
             {/* Mobile Language Dropdown */}
             <div className="relative" ref={mobileDropdownRef}>
                <button 
                  onClick={() => setIsMobileLangDropdownOpen(!isMobileLangDropdownOpen)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold uppercase ${
                    !isScrolled && !isMobileMenuOpen ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  <Globe size={16} />
                  <span>{language === 'zgh' ? 'ⵥⵖ' : language}</span>
                  <ChevronDown size={12} className={`transition-transform ${isMobileLangDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isMobileLangDropdownOpen && (
                  <div className="absolute top-full mt-2 end-0 min-w-[140px] bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden py-1 animate-fade-in-up">
                     {(['en', 'fr', 'ar', 'zgh'] as Language[]).map((lang) => (
                       <button
                         key={lang}
                         onClick={() => handleLanguageSelect(lang)}
                         className={`w-full text-start px-4 py-2.5 text-sm font-medium hover:bg-emerald-50 transition-colors flex items-center justify-between ${
                           language === lang ? 'text-emerald-600 bg-emerald-50/50' : 'text-slate-600'
                         } ${lang === 'zgh' ? 'font-tifinagh' : ''}`}
                       >
                         <span>{getLanguageName(lang)}</span>
                         {language === lang && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>}
                       </button>
                     ))}
                  </div>
                )}
             </div>
            
            <button 
                className={`p-2 rounded-full ${
                !isScrolled && !isMobileMenuOpen ? 'text-white' : 'text-slate-800'
                }`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 transition-transform duration-500 ease-in-out md:hidden flex flex-col justify-center items-center gap-8 ${
          isMobileMenuOpen ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'
        }`}
      >
        {navLinks.map((link) => (
          <button 
            key={link.name} 
            onClick={() => {
                if(link.action) link.action();
                setIsMobileMenuOpen(false);
            }}
            className="text-3xl font-serif font-medium text-emerald-900 hover:text-emerald-600 transition-colors"
          >
            {link.name}
          </button>
        ))}
        <div className="h-px w-20 bg-slate-200 my-4"></div>
        <button 
            onClick={() => {
                navigate('book');
                setIsMobileMenuOpen(false);
            }}
            className="bg-emerald-900 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-emerald-900/20"
        >
          {t.nav.bookTrip}
        </button>
      </div>
    </>
  );
};

export default Header;
