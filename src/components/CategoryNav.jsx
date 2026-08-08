import React, { useRef } from 'react';
import { CATEGORIES } from '../data/menuData';

export default function CategoryNav({ activeCategory, onSelectCategory }) {
  const scrollContainerRef = useRef(null);

  const handleCategoryClick = (catId, index, event) => {
    onSelectCategory(catId);
    
    // Scroll selected pill into center of category bar on touch/mobile
    if (event && event.currentTarget && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const pill = event.currentTarget;
      const containerWidth = container.offsetWidth;
      const pillOffset = pill.offsetLeft;
      const pillWidth = pill.offsetWidth;
      
      container.scrollTo({
        left: pillOffset - (containerWidth / 2) + (pillWidth / 2),
        behavior: 'smooth'
      });
    }

    // Scroll to page section
    if (catId !== 'all' && catId !== 'popular') {
      const sectionElement = document.getElementById(`category-${catId}`);
      if (sectionElement) {
        const yOffset = -130;
        const y = sectionElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else if (catId === 'popular') {
      const popularElement = document.getElementById('popular-section');
      if (popularElement) {
        const yOffset = -130;
        const y = popularElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="sticky top-[57px] sm:top-[65px] z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-y border-stone-200/80 shadow-sm py-2 transition-all">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 relative">
        
        {/* Scrollable Container */}
        <div 
          ref={scrollContainerRef}
          className="flex items-center space-x-2 overflow-x-auto no-scrollbar scroll-smooth py-0.5 px-2"
        >
          {CATEGORIES.map((category, idx) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={(e) => handleCategoryClick(category.id, idx, e)}
                className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 shrink-0 min-h-[38px] flex items-center justify-center active:scale-95 ${
                  isActive
                    ? 'bg-orange-700 text-white shadow-sm font-semibold scale-[1.02]'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900 border border-stone-200/60'
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
