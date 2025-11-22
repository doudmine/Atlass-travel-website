
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../components/Router';
import { tours, galleryPlaceholder1, galleryPlaceholder2, galleryPlaceholder3, galleryPlaceholder4 } from '../data';
import { MapPin, Clock, Star, Check, Car, User, ArrowRight, Calendar, X } from 'lucide-react';

const TourDetails: React.FC = () => {
   const { t, language } = useLanguage();
   const { params, navigate } = useRouter();
   const [selectedImage, setSelectedImage] = useState<string | null>(null);

   // Find the tour based on the ID passed in params
   const tour = tours.find(t => t.id === params.id);

   useEffect(() => {
      window.scrollTo(0, 0);
   }, []);

   if (!tour) {
      return (
         <div className="min-h-screen flex items-center justify-center bg-sand-50">
            <div className="text-center">
               <h2 className="text-2xl font-serif font-bold text-emerald-900 mb-4">Tour Not Found</h2>
               <button
                  onClick={() => navigate('tours')}
                  className="text-emerald-600 font-bold hover:underline"
               >
                  Back to Tours
               </button>
            </div>
         </div>
      );
   }

   return (
      <div className="min-h-screen bg-sand-50">
         {/* Immersive Hero Image */}
         <div className="relative h-[60vh] overflow-hidden">
            <img
               src={tour.image || `https://picsum.photos/1920/1080?random=${tour.imageSeed}`}
               alt={tour.title[language]}
               className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sand-50 via-transparent to-black/30"></div>

            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
               <div className="container mx-auto max-w-6xl flex flex-col items-start gap-4 animate-fade-in-up">
                  <span className="inline-block py-1.5 px-4 rounded-full bg-emerald-900 text-white text-xs font-bold uppercase tracking-widest shadow-xl border border-white/10">
                     {tour.category}
                  </span>
                  <h1 className="text-4xl md:text-6xl font-serif font-bold text-emerald-900 bg-white/90 backdrop-blur-md inline-block px-8 py-6 rounded-[2rem] shadow-2xl leading-tight max-w-4xl border border-white/50">
                     {tour.title[language]}
                  </h1>
               </div>
            </div>
         </div>

         <div className="container mx-auto px-6 relative z-10 max-w-6xl pb-24 mt-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

               {/* Main Content */}
               <div className="lg:col-span-2 space-y-12">
                  {/* Highlights / Overview */}
                  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                     <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-100">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold">
                           <Star className="fill-emerald-600" size={20} />
                           <span className="text-lg">{tour.rating.toFixed(1)} {t.tourDetails.rating}</span>
                        </div>
                        <div className="text-right">
                           <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold">{t.tourDetails.pricePerPerson}</span>
                           <span className="text-3xl font-serif font-bold text-emerald-900">{tour.price.split('(')[0]}</span>
                        </div>
                     </div>

                     <h2 className="text-2xl font-serif font-bold text-emerald-900 mb-6">{t.tourDetails.description}</h2>
                     <p className="text-slate-600 leading-relaxed font-light text-lg mb-8">
                        {tour.description[language]}
                        <br /><br />
                        {tour.longDescription[language]}
                     </p>

                     <h3 className="text-xl font-serif font-bold text-emerald-900 mb-6">{t.tourDetails.highlights}</h3>
                     <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tour.highlights[language].map((highlight, index) => (
                           <li key={index} className="flex items-center gap-3 text-slate-700">
                              <div className="bg-emerald-50 p-1.5 rounded-full text-emerald-600 shrink-0"><Check size={16} /></div>
                              <span>{highlight}</span>
                           </li>
                        ))}
                     </ul>
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="bg-orange-50 p-3 rounded-xl text-orange-500 mb-4"><Clock size={24} /></div>
                        <h4 className="font-bold text-slate-900 mb-1">{t.tourDetails.duration}</h4>
                        <p className="text-sm text-slate-500">{t.tourDetails.halfDay}</p>
                     </div>
                     <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="bg-blue-50 p-3 rounded-xl text-blue-500 mb-4"><Car size={24} /></div>
                        <h4 className="font-bold text-slate-900 mb-1">{t.tourDetails.transport}</h4>
                        <p className="text-sm text-slate-500">{t.tourDetails.hotelPickup}</p>
                     </div>
                     <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="bg-purple-50 p-3 rounded-xl text-purple-500 mb-4"><User size={24} /></div>
                        <h4 className="font-bold text-slate-900 mb-1">{t.tourDetails.guide}</h4>
                        <p className="text-sm text-slate-500">{t.tourDetails.expertGuide}</p>
                     </div>
                  </div>

                  {/* Mini Gallery */}
                  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                     <h3 className="text-xl font-serif font-bold text-emerald-900 mb-6">Gallery</h3>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {(tour.gallery || [galleryPlaceholder1, galleryPlaceholder2, galleryPlaceholder3, galleryPlaceholder4]).map((imgSrc, index) => (
                           <img
                              key={index}
                              src={imgSrc}
                              alt="Gallery"
                              onClick={() => setSelectedImage(imgSrc)}
                              className="w-full h-32 object-cover rounded-xl hover:opacity-90 hover:scale-105 transition-all cursor-pointer"
                           />
                        ))}
                     </div>
                  </div>
               </div>

               {/* Sidebar / Booking Card */}
               <div className="lg:col-span-1">
                  <div className="sticky top-24 bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100">
                     <h3 className="text-2xl font-serif font-bold text-emerald-900 mb-6">{t.tourDetails.bookNow}</h3>

                     <div className="space-y-6 mb-8">
                        <div className="flex items-start gap-4">
                           <Calendar className="text-slate-400 mt-1" size={20} />
                           <div>
                              <span className="block font-bold text-slate-800">Available Daily</span>
                              <span className="text-sm text-slate-500">Morning & Afternoon slots</span>
                           </div>
                        </div>
                        <div className="flex items-start gap-4">
                           <MapPin className="text-slate-400 mt-1" size={20} />
                           <div>
                              <span className="block font-bold text-slate-800">{tour.category}</span>
                              <span className="text-sm text-slate-500">Morocco</span>
                           </div>
                        </div>
                     </div>

                     <button
                        onClick={() => navigate('book', { id: tour.id })}
                        className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-emerald-800 transition-all flex items-center justify-center gap-2 group"
                     >
                        {t.nav.book}
                        <ArrowRight size={18} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
                     </button>

                     <p className="text-xs text-center text-slate-400 mt-4 flex items-center justify-center gap-1">
                        <Check size={12} /> {t.hero.trustCancel}
                     </p>
                  </div>
               </div>

            </div>
         </div>

         {/* Image Popup Modal */}
         {selectedImage && (
            <div
               className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
               onClick={() => setSelectedImage(null)}
            >
               <button
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                  onClick={() => setSelectedImage(null)}
               >
                  <X size={24} />
               </button>
               <img
                  src={selectedImage}
                  alt="Gallery popup"
                  className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
               />
            </div>
         )}
      </div>
   );
};

export default TourDetails;
