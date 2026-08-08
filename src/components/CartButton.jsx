import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartButton() {
  const { totalItems, totalAmount, openCart } = useCart();

  return (
    <button
      onClick={openCart}
      className="relative inline-flex items-center gap-2 bg-orange-700 hover:bg-orange-800 text-white px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 min-h-[38px] group"
      aria-label={`View Cart with ${totalItems} items, total ₹${totalAmount}`}
    >
      <div className="relative flex items-center justify-center">
        <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white group-hover:scale-110 transition-transform" />
        
        {/* Quantity Badge */}
        {totalItems > 0 && (
          <span className="absolute -top-2.5 -right-2.5 bg-stone-900 text-amber-300 text-[10px] sm:text-xs font-black min-w-[20px] h-[20px] rounded-full flex items-center justify-center px-1 border-2 border-[#FAF7F2] shadow-sm animate-pulse">
            {totalItems}
          </span>
        )}
      </div>

      {/* Button Text */}
      <span className="hidden sm:inline font-bold">
        {totalItems > 0 ? `Cart · ₹${totalAmount}` : 'Cart'}
      </span>
      <span className="sm:hidden font-bold">
        {totalItems > 0 ? `₹${totalAmount}` : 'Cart'}
      </span>
    </button>
  );
}
