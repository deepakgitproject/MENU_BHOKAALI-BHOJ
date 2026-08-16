import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';
import { calculateSubtotal } from '../utils/calculateCartTotal';
import ResponsiveImage from './ResponsiveImage';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const subtotal = calculateSubtotal(item);

  return (
    <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200/70 hover:border-orange-200 transition-colors">
      
      {/* Item Image */}
      <div className="w-16 h-16 rounded-lg bg-stone-200 overflow-hidden shrink-0 border border-stone-200">
        <ResponsiveImage
          item={item}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Item Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-1">
          <div>
            <h4 className="font-bold text-stone-900 text-xs sm:text-sm line-clamp-1">
              {item.name}
            </h4>
            {item.variantLabel && item.variantLabel !== 'Standard' && (
              <span className="inline-block bg-orange-100 text-orange-800 text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5">
                {item.variantLabel}
              </span>
            )}
          </div>
          
          {/* Delete Button */}
          <button
            onClick={() => onRemove(item.cartId)}
            className="text-stone-400 hover:text-rose-600 p-1 rounded-lg transition-colors"
            title="Remove item"
            aria-label={`Remove ${item.name} from cart`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Quantity Controls & Price */}
        <div className="flex items-center justify-between mt-2">
          <div className="text-xs text-stone-500 font-medium">
            ₹{item.price} × {item.quantity}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white border border-stone-300 rounded-lg p-0.5 shadow-xs">
              <button
                onClick={() => onUpdateQuantity(item.cartId, -1)}
                className="w-6 h-6 flex items-center justify-center rounded text-stone-600 hover:bg-stone-100 hover:text-stone-900 active:scale-95 transition-all"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              
              <span className="w-6 text-center text-xs font-bold text-stone-900">
                {item.quantity}
              </span>

              <button
                onClick={() => onUpdateQuantity(item.cartId, 1)}
                className="w-6 h-6 flex items-center justify-center rounded text-stone-600 hover:bg-stone-100 hover:text-stone-900 active:scale-95 transition-all"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <span className="font-extrabold text-stone-900 text-xs sm:text-sm min-w-[50px] text-right">
              ₹{subtotal}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
