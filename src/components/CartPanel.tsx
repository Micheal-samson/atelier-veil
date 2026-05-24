import { ShoppingCart, X } from 'lucide-react';
import type { CartItem } from '@/hooks/useCart';

interface CartPanelProps {
  items: CartItem[];
  onRemove: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onCheckout: () => void;
  total: number;
}

export default function CartPanel({
  items,
  onRemove,
  onUpdateQuantity,
  onCheckout,
  total,
}: CartPanelProps) {
  if (items.length === 0) {
    return (
      <div className="p-6 text-center">
        <ShoppingCart className="mx-auto mb-4 text-mist" size={32} />
        <p className="text-mist font-light">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {items.map((item) => {
          const priceStr = (item.price || '').split('$')[1]?.split('\u2003')[0]?.trim() || '0';
          const price = parseFloat(priceStr) || 0;
          const itemTotal = price * item.quantity;

          return (
            <div
              key={item.id}
              className="border-b border-[rgba(245,240,235,0.1)] pb-4 last:border-b-0"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <p className="text-alabaster text-sm font-medium">{item.title}</p>
                  <p className="text-mist text-xs mt-1">${price.toFixed(2)} each</p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-mist hover:text-red-400 transition-colors ml-2"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="text-mist hover:text-alabaster transition-colors text-sm px-2 py-1 border border-[rgba(245,240,235,0.2)] rounded"
                >
                  −
                </button>
                <span className="text-alabaster text-sm w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="text-mist hover:text-alabaster transition-colors text-sm px-2 py-1 border border-[rgba(245,240,235,0.2)] rounded"
                >
                  +
                </button>
                <div className="ml-auto">
                  <p className="text-gold text-sm font-medium">${itemTotal.toFixed(2)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-[rgba(245,240,235,0.1)] p-6 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-mist">Subtotal</span>
          <span className="text-alabaster font-medium">${total.toFixed(2)}</span>
        </div>
        <button
          onClick={onCheckout}
          className="w-full font-display text-sm font-medium uppercase tracking-[0.12em] text-obsidian bg-gold px-8 py-3.5 rounded hover:bg-opacity-90 transition-all duration-300"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
