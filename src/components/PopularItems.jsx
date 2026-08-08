import React from 'react';
import { Flame } from 'lucide-react';
import MenuCard from './MenuCard';

export default function PopularItems({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <section id="popular-section" className="mb-8 sm:mb-12 scroll-mt-32">
      
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center">
            <Flame className="w-4 h-4 fill-orange-700" />
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl font-bold font-serif text-stone-900">
              Popular Chef Specials
            </h2>
            <p className="text-[11px] sm:text-xs text-stone-500">
              Customer favorites ordered most frequently
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex text-xs font-semibold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200">
          Top Rated
        </span>
      </div>

      {/* Grid of Popular Items (1 col on mobile, 2 col on tablet portrait, 3-4 on tablet landscape & desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {items.map((item) => (
          <MenuCard key={`popular-${item.id}`} item={item} />
        ))}
      </div>

    </section>
  );
}
