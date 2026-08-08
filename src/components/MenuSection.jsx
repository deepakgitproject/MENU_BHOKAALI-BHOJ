import React from 'react';
import MenuCard from './MenuCard';

export default function MenuSection({ category, items }) {
  if (!items || items.length === 0) return null;

  const getCategoryBadge = (catId) => {
    switch (catId) {
      case 'biryani':
        return '👑 Dum Cooked Basmati';
      case 'chinese':
        return '🥢 High-Flame Wok';
      case 'starters-veg':
      case 'starters-non-veg':
        return '🔥 Clay Tandoor Roasted';
      case 'main-course-veg':
      case 'main-course-non-veg':
        return '🍲 Rich Authentic Gravies';
      case 'shakes':
      case 'mocktail':
        return '🍹 Chilled & Refreshing';
      case 'thali-combo':
        return '🍱 Complete Meal Combos';
      default:
        return null;
    }
  };

  const badgeText = getCategoryBadge(category.id);

  return (
    <section 
      id={`category-${category.id}`} 
      className="mb-8 sm:mb-12 scroll-mt-36"
    >
      {/* Category Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 mb-4 sm:mb-5 border-b border-stone-200/80 gap-1 sm:gap-0">
        <div className="flex items-center space-x-2.5">
          <h2 className="text-lg sm:text-2xl font-bold font-serif text-stone-900 tracking-tight">
            {category.name}
          </h2>
          <span className="bg-stone-200/70 text-stone-700 text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {items.length} item{items.length === 1 ? '' : 's'}
          </span>
        </div>

        {badgeText && (
          <span className="text-[11px] sm:text-xs font-medium text-orange-800 bg-orange-50 px-2.5 py-0.5 sm:py-1 rounded-md border border-orange-200/60 self-start sm:self-auto">
            {badgeText}
          </span>
        )}
      </div>

      {/* Grid of Food Items (Mobile: 1 col, Tablet: 2-3 col, Desktop: 3-4 col) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
