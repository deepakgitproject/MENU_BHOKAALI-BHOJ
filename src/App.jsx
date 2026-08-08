import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryNav from './components/CategoryNav';
import SearchBar from './components/SearchBar';
import PopularItems from './components/PopularItems';
import MenuSection from './components/MenuSection';
import DeliverySection from './components/DeliverySection';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';
import BackToTop from './components/BackToTop';
import CartDrawer from './components/CartDrawer';
import MobileCartBar from './components/MobileCartBar';
import { CATEGORIES, menuData } from './data/menuData';
import { UtensilsCrossed, RefreshCw } from 'lucide-react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('all'); // 'all' | 'veg' | 'non-veg'

  // Filter menu items dynamically based on search, dietary filter, and category
  const filteredItems = useMemo(() => {
    return menuData.filter((item) => {
      // 1. Dietary filter check
      if (dietaryFilter === 'veg' && !item.veg) return false;
      if (dietaryFilter === 'non-veg' && item.veg) return false;

      // 2. Search query check
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCategory = item.categoryName.toLowerCase().includes(query);
        const matchesDesc = item.description?.toLowerCase().includes(query);
        if (!matchesName && !matchesCategory && !matchesDesc) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, dietaryFilter]);

  // Popular dishes subset
  const popularItems = useMemo(() => {
    return filteredItems.filter((item) => item.popular).slice(0, 8);
  }, [filteredItems]);

  // Group filtered items by category for rendering sections
  const categorySections = useMemo(() => {
    return CATEGORIES.filter(cat => cat.id !== 'all' && cat.id !== 'popular')
      .map((cat) => {
        const items = filteredItems.filter((item) => item.category === cat.id);
        return {
          category: cat,
          items,
        };
      })
      .filter((sec) => sec.items.length > 0);
  }, [filteredItems]);

  const handleSearchFocus = () => {
    const searchElement = document.getElementById('search-section');
    if (searchElement) {
      const yOffset = -120;
      const y = searchElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      const inputElement = document.getElementById('dish-search-input');
      if (inputElement) {
        inputElement.focus();
      }
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setDietaryFilter('all');
    setActiveCategory('all');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans selection:bg-orange-200 selection:text-orange-900 pb-16 md:pb-0">
      
      {/* Header */}
      <Header onSearchClick={handleSearchFocus} />

      {/* Hero Section */}
      <Hero />

      {/* Category Horizontal Navigation Pills (Sticky Bar) */}
      <CategoryNav 
        activeCategory={activeCategory} 
        onSelectCategory={setActiveCategory} 
      />

      {/* Main Content Area */}
      <main id="menu-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 flex-1 w-full">
        
        {/* Search Bar & Dietary Filter Controls */}
        <SearchBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          dietaryFilter={dietaryFilter}
          onDietaryFilterChange={setDietaryFilter}
          totalResultsCount={filteredItems.length}
        />

        {/* Popular Items Showcase (Visible when browsing All or Popular category and no active search) */}
        {(activeCategory === 'all' || activeCategory === 'popular') && popularItems.length > 0 && (
          <PopularItems items={popularItems} />
        )}

        {/* Menu Sections Grid */}
        {filteredItems.length > 0 ? (
          <div className="space-y-4">
            {activeCategory === 'popular' ? (
              /* If 'Popular' tab selected specifically, display all filtered popular items */
              <section className="mb-12">
                <h2 className="text-2xl font-bold font-serif text-stone-900 mb-6 pb-2 border-b border-stone-200">
                  🔥 All Popular Items ({popularItems.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {popularItems.map((item) => (
                    <MenuSection key={item.id} category={{ id: item.category, name: item.categoryName }} items={[item]} />
                  ))}
                </div>
              </section>
            ) : activeCategory !== 'all' ? (
              /* Display single selected category */
              (() => {
                const targetSec = categorySections.find(s => s.category.id === activeCategory);
                return targetSec ? (
                  <MenuSection key={targetSec.category.id} category={targetSec.category} items={targetSec.items} />
                ) : (
                  <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 p-6">
                    <p className="text-stone-600">No items match the selected filters in this category.</p>
                    <button 
                      onClick={handleResetFilters}
                      className="mt-3 text-orange-700 font-semibold hover:underline"
                    >
                      Clear filters
                    </button>
                  </div>
                );
              })()
            ) : (
              /* Display all categories with matched items */
              categorySections.map((sec) => (
                <MenuSection 
                  key={sec.category.id} 
                  category={sec.category} 
                  items={sec.items} 
                />
              ))
            )}
          </div>
        ) : (
          /* Empty Search / Filter State */
          <div className="text-center py-16 px-4 bg-white rounded-2xl border border-stone-200 shadow-soft my-8 max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center mx-auto">
              <UtensilsCrossed className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-serif text-stone-900">
              No Dishes Found
            </h3>
            <p className="text-sm text-stone-500 max-w-xs mx-auto">
              We couldn't find any dishes matching "{searchQuery}" with the selected filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center space-x-2 bg-stone-900 hover:bg-stone-800 text-white font-medium px-5 py-2.5 rounded-xl text-sm transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset Search & Filters</span>
            </button>
          </div>
        )}

        {/* Contact & Delivery Section */}
        <DeliverySection />

      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Floating Bottom Action Bar */}
      <MobileActionBar onSearchClick={handleSearchFocus} />

      {/* Sticky Mobile Cart Bar */}
      <MobileCartBar />

      {/* Cart & Checkout Slide Drawer Modal */}
      <CartDrawer />

      {/* Back to top float button */}
      <BackToTop />

    </div>
  );
}
