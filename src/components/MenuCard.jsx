import React, { useState } from 'react';
import { Flame, Info, Plus, Minus, Check } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';
import { parsePrice } from '../utils/priceParser';
import { useCart } from '../context/CartContext';
import ResponsiveImage from './ResponsiveImage';

export default function MenuCard({ item }) {
  const { cart, addToCart, updateQuantity } = useCart();
  const parsedPrice = parsePrice(item.price);

  // State for selected variant option index (for multi-price dishes)
  const [selectedIdx, setSelectedIdx] = useState(0);

  const currentOption = parsedPrice.options[selectedIdx] || parsedPrice.options[0];
  const cartId = `${item.id}-${currentOption.price}`;

  // Find if current variant is already in cart
  const cartItem = cart.find((i) => i.cartId === cartId);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(item, currentOption.price, currentOption.label);
  };

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-stone-200/80 shadow-soft hover:shadow-card active:scale-[0.99] sm:active:scale-100 transition-all duration-200 flex flex-col h-full">
      
      {/* Food Image Container */}
      <div className="relative aspect-[16/9] sm:aspect-[4/3] bg-stone-100 overflow-hidden shrink-0">
        <ResponsiveImage
          item={item}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Popular Badge */}
        {item.popular && (
          <div className="absolute top-2.5 right-2.5 bg-orange-600/95 backdrop-blur-sm text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
            <Flame className="w-3 h-3 text-amber-200 fill-amber-200" />
            <span>Popular</span>
          </div>
        )}

        {/* Serving info e.g. [2 / 4 pcs] */}
        {item.servingInfo && (
          <div className="absolute bottom-2 left-2.5 bg-stone-900/85 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-0.5 rounded">
            {item.servingInfo}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-1 space-y-3">
        <div>
          {/* Header Row: Veg/Non-Veg Badge + Item Title */}
          <div className="flex items-start gap-2">
            
            {/* Indian Standard Veg / Non-Veg Indicator */}
            <div className="shrink-0 mt-0.5">
              {item.veg ? (
                // Veg Symbol (Green Square with Green Circle)
                <div 
                  className="w-4 h-4 border-2 border-emerald-600 p-[2px] flex items-center justify-center rounded-[2px]" 
                  title="Vegetarian"
                  aria-label="Vegetarian"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                </div>
              ) : (
                // Non-Veg Symbol (Red Square with Red Circle)
                <div 
                  className="w-4 h-4 border-2 border-rose-600 p-[2px] flex items-center justify-center rounded-[2px]" 
                  title="Non-Vegetarian"
                  aria-label="Non-Vegetarian"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-600"></div>
                </div>
              )}
            </div>

            {/* Dish Name */}
            <h3 className="font-bold text-stone-900 text-sm sm:text-base leading-snug group-hover:text-orange-700 transition-colors">
              {item.name}
            </h3>
          </div>

          {/* Description */}
          {item.description && (
            <p className="text-xs text-stone-500 line-clamp-2 mt-1 pl-6 leading-relaxed">
              {item.description}
            </p>
          )}

          {/* Special notes */}
          {item.note && (
            <p className="text-[10px] text-amber-700 italic pl-6 mt-1 flex items-center gap-1">
              <Info className="w-3 h-3 shrink-0" />
              <span>{item.note}</span>
            </p>
          )}
        </div>

        {/* Multi-price Option Selector Pills */}
        {parsedPrice.isMulti && (
          <div className="flex items-center gap-1.5 pt-1 overflow-x-auto no-scrollbar">
            {parsedPrice.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                className={`text-[11px] font-semibold px-2 py-1 rounded-lg border transition-all ${
                  selectedIdx === idx
                    ? 'bg-orange-700 text-white border-orange-700 shadow-xs'
                    : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                }`}
              >
                {opt.label}: {opt.raw}
              </button>
            ))}
          </div>
        )}

        {/* Footer Row: Price & Add to Cart Button */}
        <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between mt-auto">
          <div>
            <div className="text-[10px] text-stone-400 font-medium uppercase tracking-wider">
              {parsedPrice.isMulti ? currentOption.label : 'Price'}
            </div>
            <div className="font-extrabold text-stone-900 text-sm sm:text-base tracking-tight">
              ₹{currentOption.price}
            </div>
          </div>

          {/* Add to Cart / Qty Control Button */}
          {inCartQty > 0 ? (
            <div className="flex items-center bg-orange-700 text-white border border-orange-700 rounded-xl p-1 shadow-sm">
              <button
                onClick={() => updateQuantity(cartId, -1)}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-orange-800 active:scale-95 transition-all text-white"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              
              <span className="w-7 text-center text-xs font-black text-white">
                {inCartQty}
              </span>

              <button
                onClick={() => updateQuantity(cartId, 1)}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-orange-800 active:scale-95 transition-all text-white"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-orange-700 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl active:scale-95 transition-all shadow-sm group/btn"
              aria-label={`Add ${item.name} to cart`}
            >
              <Plus className="w-3.5 h-3.5 group-hover/btn:rotate-90 transition-transform" />
              <span>Add to Cart</span>
            </button>
          )}

        </div>

      </div>

    </div>
  );
}
