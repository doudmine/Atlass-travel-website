
import React, { useState, useEffect } from 'react';
import { tours } from '../data';
import TourCard from './TourCard';
import { useLanguage } from '../LanguageContext';

interface TourGridProps {
  initialFilter?: string;
  showFilters?: boolean;
  title?: string;
  subtitle?: string;
}

const TourGrid: React.FC<TourGridProps> = ({ 
  initialFilter = 'All', 
  showFilters = true,
  title,
  subtitle
}) => {
  const [filter, setFilter] = useState<string>(initialFilter);
  const { t } = useLanguage();

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const displayTitle = title || t.filters.popularTitle;
  const displaySubtitle = subtitle || t.filters.popularSubtitle;

  // Determine effective filter: if filters are hidden, force the initial filter
  const effectiveFilter = showFilters ? filter : initialFilter;

  const filteredTours = effectiveFilter === 'All' 
    ? tours 
    : tours.filter(t => t.category === effectiveFilter || (effectiveFilter === 'Excursion' && t.category === 'Excursion'));

  const categories = [
    { id: 'All', label: t.filters.all },
    { id: 'Agadir', label: t.filters.agadir },
    { id: 'Taghazout', label: t.filters.taghazout },
    { id: 'Excursion', label: t.filters.excursion }
  ];

  return (
    <section className="py-24 px-4 bg-sand-50 relative" id="tours">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
                <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-2 block">{t.filters.collectionTitle}</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
                    {displayTitle}
                </h2>
                <p className="text-slate-500 text-lg font-light">
                    {displaySubtitle}
                </p>
            </div>
          
            {/* Modern Filter Tabs - Only show if showFilters is true */}
            {showFilters && (
              <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm">
                  {categories.map(cat => (
                  <button
                      key={cat.id}
                      onClick={() => setFilter(cat.id)}
                      className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      filter === cat.id 
                          ? 'bg-emerald-900 text-white shadow-md' 
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                  >
                      {cat.label}
                  </button>
                  ))}
              </div>
            )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TourGrid;