
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { tours, bookHeroImage } from '../data';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { useRouter } from '../components/Router';

const Book: React.FC = () => {
    const { t, language } = useLanguage();
    const { params } = useRouter();
    const [submitted, setSubmitted] = useState(false);
    const [selectedTour, setSelectedTour] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
        // Check if a tour ID was passed via router params
        if (params && params.id) {
            setSelectedTour(String(params.id));
        }
    }, [params]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        setTimeout(() => {
            setSubmitted(true);
        }, 800);
    };

    return (
        <div className="min-h-screen bg-sand-50">
            {/* Hero */}
            <div className="relative h-[60vh] overflow-hidden">
                <img
                    src={bookHeroImage}
                    alt="Booking"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-sand-50"></div>
                <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                    <div className="animate-fade-in-up max-w-4xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-widest mb-4">
                            {t.nav.bookTrip}
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                            {t.bookPage.title}
                        </h1>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 -mt-20 relative z-10 max-w-6xl pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Contact Sidebar */}
                    <div className="bg-emerald-900 text-white p-8 rounded-3xl h-fit shadow-xl">
                        <h3 className="text-2xl font-serif font-bold mb-6">{t.bookPage.contactTitle}</h3>
                        <p className="text-emerald-100 mb-8 font-light leading-relaxed">
                            {t.bookPage.contactText}
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-800 p-3 rounded-xl"><Phone size={20} /></div>
                                <div>
                                    <span className="block text-xs text-emerald-300 uppercase tracking-wider">{t.bookPage.labels.phone}</span>
                                    <a href="tel:+212670808684" className="font-medium hover:text-emerald-300 transition-colors" dir="ltr">+212 670 80 8684</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-800 p-3 rounded-xl"><Mail size={20} /></div>
                                <div>
                                    <span className="block text-xs text-emerald-300 uppercase tracking-wider">{t.bookPage.labels.email}</span>
                                    <a href="mailto:contact@Atlasstour.com" className="font-medium hover:text-emerald-300 transition-colors">contact@Atlasstour.com</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-emerald-800 p-3 rounded-xl"><MapPin size={20} /></div>
                                <div>
                                    <span className="block text-xs text-emerald-300 uppercase tracking-wider">Agadir</span>
                                    <span className="font-medium">Morocco</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Area */}
                    <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
                        {!submitted ? (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <h3 className="text-2xl font-serif font-bold text-emerald-900 mb-8">{t.bookPage.formTitle}</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.bookPage.labels.name}</label>
                                        <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.bookPage.labels.email}</label>
                                        <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.bookPage.labels.phone}</label>
                                        <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.bookPage.labels.guests}</label>
                                        <input required type="number" min="1" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.bookPage.labels.tour}</label>
                                        <select
                                            value={selectedTour}
                                            onChange={(e) => setSelectedTour(e.target.value)}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">-- Select --</option>
                                            {tours.map(tour => (
                                                <option key={tour.id} value={tour.id}>{tour.title[language]}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.bookPage.labels.date}</label>
                                        <input required type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">{t.bookPage.labels.message}</label>
                                    <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all"></textarea>
                                </div>

                                <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 mt-4">
                                    {t.bookPage.submitBtn}
                                    <Send size={18} className="rtl:rotate-180" />
                                </button>
                            </form>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle size={40} />
                                </div>
                                <h3 className="text-3xl font-serif font-bold text-emerald-900 mb-4">{t.bookPage.successTitle}</h3>
                                <p className="text-slate-500 max-w-md mx-auto text-lg mb-8">{t.bookPage.successMsg}</p>
                                <button onClick={() => setSubmitted(false)} className="text-emerald-600 font-bold hover:underline">
                                    Send another request
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Book;
