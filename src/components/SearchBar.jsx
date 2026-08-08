import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ 
  searchQuery, 
  onSearchChange, 
  dietaryFilter, 
  onDietaryFilterChange,
  totalResultsCount 
}) {
  return (
    <div id="search-section" className="bg-white rounded-2xl p-3.5 sm:p-5 shadow-card border border-stone-200/70 space-y-3 sm:space-y-4 mb-6 sm:mb-8">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        
        {/* Search Input Box */}
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>

          <input
            id="dish-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search dishes... (e.g. Paneer, Biryani, Noodles, Shake)"
            className="w-full pl-10 pr-10 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600 transition-all min-h-[44px]"
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-700 active:scale-95"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Dietary Filter Segmented Switch */}
        <div className="grid grid-cols-3 gap-1 bg-stone-100 p-1 rounded-xl shrink-0 min-h-[44px] items-center">
          <button
            onClick={() => onDietaryFilterChange('all')}
            className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center ${
              dietaryFilter === 'all'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All
          </button>

          <button
            onClick={() => onDietaryFilterChange('veg')}
            className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center space-x-1.5 ${
              dietaryFilter === 'veg'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 border border-emerald-600 shrink-0"></span>
            <span>Veg</span>
          </button>

          <button
            onClick={() => onDietaryFilterChange('non-veg')}
            className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center space-x-1.5 ${
              dietaryFilter === 'non-veg'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-rose-700 hover:bg-rose-50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-400 border border-rose-600 shrink-0"></span>
            <span>Non-Veg</span>
          </button>
        </div>

      </div>

      {/* Active Search & Filter Status summary */}
      {(searchQuery || dietaryFilter !== 'all') && (
        <div className="flex items-center justify-between pt-2 text-xs text-stone-500 border-t border-stone-100">
          <span>
            Found <strong className="text-stone-900 font-semibold">{totalResultsCount}</strong> dish{totalResultsCount === 1 ? '' : 'es'}
            {searchQuery && <span> for "<span className="italic">{searchQuery}</span>"</span>}
            {dietaryFilter !== 'all' && <span className="capitalize"> ({dietaryFilter})</span>}
          </span>
          <button 
            onClick={() => {
              onSearchChange('');
              onDietaryFilterChange('all');
            }}
            className="text-orange-700 hover:underline font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
