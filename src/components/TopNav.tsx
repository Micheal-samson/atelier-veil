import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ShoppingCart, Search, Moon, Sun, History } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useTheme } from '@/hooks/useTheme';
import OrderHistory from './OrderHistory';

interface TopNavProps {
  onCartClick?: () => void;
}

export default function TopNav({ onCartClick }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderHistoryOpen, setOrderHistoryOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { itemCount } = useCart();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (navRef.current) {
      gsap.from(navRef.current, {
        y: -20,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out',
      });
    }
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCartClick = () => {
    setSearchOpen(false);
    onCartClick?.();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-[40px] left-0 right-0 z-[100] h-[72px] flex items-center justify-between px-6 md:px-12 mix-blend-difference"
    >
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="font-display text-base font-medium tracking-[0.08em] uppercase text-alabaster hover:text-gold transition-colors"
      >
        ATELIER VEIL
      </button>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-10">
        {[
          { label: 'Collection', id: 'collection' },
          { label: 'Mood', id: 'mood-chamber' },
          { label: 'Shop', id: 'shop' },
          { label: 'Contact', id: 'footer' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="font-display text-base font-medium tracking-[0.02em] text-alabaster relative group"
          >
            {item.label}
            <span className="absolute bottom-0 left-0 w-0 h-px bg-alabaster transition-all duration-400 group-hover:w-full" />
          </button>
        ))}
      </div>

      {/* Right side - Controls */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="absolute right-0 top-1/2 -translate-y-1/2">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="bg-obsidian border-b border-gold text-alabaster px-3 py-1 text-sm outline-none w-48"
                onBlur={() => setSearchOpen(false)}
              />
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="text-alabaster hover:text-gold transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
          )}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="text-alabaster hover:text-gold transition-colors"
          aria-label="Toggle theme"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Order History button */}
        <button
          onClick={() => setOrderHistoryOpen(true)}
          className="text-alabaster hover:text-gold transition-colors"
          aria-label="Order history"
          title="View order history"
        >
          <History size={20} />
        </button>

        {/* Cart button */}
        <button
          onClick={handleCartClick}
          className="relative text-alabaster hover:text-gold transition-colors"
          aria-label="Shopping cart"
        >
          <ShoppingCart size={24} />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-gold text-obsidian text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-px bg-alabaster transition-transform duration-300 ${mobileOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`}
          />
          <span
            className={`block w-5 h-px bg-alabaster transition-opacity duration-300 ${mobileOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-5 h-px bg-alabaster transition-transform duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`}
          />
        </button>
      </div>

      {/* Order History Modal */}
      <OrderHistory isOpen={orderHistoryOpen} onClose={() => setOrderHistoryOpen(false)} />

      {/* Mobile panel */}
      {mobileOpen && (
        <div className="fixed top-[72px] right-0 w-[320px] bg-onyx/95 backdrop-blur-xl p-8 md:hidden">
          <div className="flex flex-col gap-6">
            {[
              { label: 'Collection', id: 'collection' },
              { label: 'Mood', id: 'mood-chamber' },
              { label: 'Shop', id: 'shop' },
              { label: 'Contact', id: 'footer' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-display text-lg font-medium tracking-[0.02em] text-alabaster text-left hover:text-gold transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
