import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Check, Heart } from 'lucide-react';
import type { Product } from '@/data/fragrances';

gsap.registerPlugin(ScrollTrigger);

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart?: (product: Product, quantity: number) => void;
}

export default function ProductCard({ product, index, onAddToCart }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isAdded, setIsAdded] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    if (!cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 80,
        opacity: 0,
        scale: 0.96,
        duration: 1.0,
        ease: 'power3.inOut',
        delay: index * 0.08,
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, [index]);

  const handleAddToCart = () => {
    onAddToCart?.(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
  };

  return (
    <div
      ref={cardRef}
      className="group rounded-xl overflow-hidden bg-onyx flex flex-col h-full border border-[rgba(245,240,235,0.08)] transition-all duration-300 hover:border-[rgba(245,240,235,0.15)] hover:shadow-lg"
    >
      {/* Image */}
      <div className="aspect-[4/5] overflow-hidden flex-shrink-0 p-6 flex items-center justify-center relative">
        <img
          src={product?.image}
          alt={product?.title}
          className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
          style={{ filter: 'saturate(0.5)' }}
          loading="lazy"
        />
        <button
          onClick={handleFavorite}
          className="absolute top-4 right-4 p-2 rounded-full bg-obsidian/80 backdrop-blur hover:bg-gold hover:text-obsidian transition-all opacity-0 group-hover:opacity-100 duration-300"
        >
          <Heart size={18} fill={isFavorited ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
        <div>
          <p className="text-overline text-gold mb-2">{product?.overline}</p>
          <h3 className="font-display text-xl md:text-2xl font-medium text-alabaster leading-tight group-hover:text-gold transition-colors duration-300">
            {product?.title}
          </h3>
          <p className="text-body-small text-mist mt-2 leading-relaxed">
            {product?.description}
          </p>
        </div>
        <div className="mt-4 pt-4 border-t border-[rgba(245,240,235,0.08)]">
          <p className="text-price text-gold mb-3">
            {product?.price}
          </p>
          <button
            onClick={handleAddToCart}
            className={`w-full font-display text-sm font-medium uppercase tracking-[0.12em] px-4 py-2.5 rounded transition-all duration-300 flex items-center justify-center gap-2 ${
              isAdded
                ? 'bg-green-600 text-alabaster'
                : 'border border-gold text-gold hover:bg-gold hover:text-obsidian active:scale-95'
            }`}
          >
            {isAdded ? (
              <>
                <Check size={16} />
                Added
              </>
            ) : (
              <>
                <ShoppingCart size={16} />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
