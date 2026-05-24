import { useState } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { useAuth, type User } from '@/hooks/useAuth';
import TopNav from '@/components/TopNav';
import NoiseOverlay from '@/components/NoiseOverlay';
import SectionDivider from '@/components/SectionDivider';
import HeroSection from '@/sections/HeroSection';
import FragranceCollectionSection from '@/sections/FragranceCollectionSection';
import MoodChamberSection from '@/sections/MoodChamberSection';
import CollectionGridSection from '@/sections/CollectionGridSection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import Footer from '@/components/Footer';
import CartPanel from '@/components/CartPanel';
import CheckoutModal from '@/components/CheckoutModal';
import { useCart } from '@/hooks/useCart';
import { LogOut } from 'lucide-react';

interface HomeProps {
  user?: User | null;
}

export default function Home({ user }: HomeProps) {
  useLenis();
  
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { items, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount } = useCart();
  const { logout } = useAuth();

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleCheckoutClose = () => {
    setCheckoutOpen(false);
    clearCart();
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <>
      {/* Demo Banner */}
      <div className="fixed top-0 left-0 right-0 z-[110] bg-yellow-600 text-obsidian text-center py-2 text-sm font-medium">
        ⚠️ DEMO SITE - This is a demonstration. Payments are not real. No money will be charged.
      </div>

      <TopNav onCartClick={() => setCartOpen(!cartOpen)} />
      
      {/* User menu */}
      {user && (
        <div className="fixed top-[72px] right-6 z-50">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-10 h-10 rounded-full bg-gold text-obsidian flex items-center justify-center font-display font-medium hover:bg-yellow-500 transition-all"
            title={user.name}
          >
            {user.name[0].toUpperCase()}
          </button>
          
          {showUserMenu && (
            <div className="absolute top-full right-0 mt-2 bg-obsidian border border-gold/30 rounded-lg shadow-lg overflow-hidden min-w-[200px]">
              <div className="px-4 py-3 border-b border-gold/20">
                <p className="text-alabaster font-medium">{user.name}</p>
                <p className="text-mist text-xs">{user.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 text-left text-mist hover:text-gold hover:bg-white/5 transition-all flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      )}

      <NoiseOverlay />

      <main>
        <HeroSection onAddToCart={addToCart} />

        <SectionDivider dark />
        <FragranceCollectionSection onAddToCart={addToCart} />

        <SectionDivider dark />
        <MoodChamberSection />

        <SectionDivider dark={false} />
        <CollectionGridSection onAddToCart={addToCart} />

        <SectionDivider dark={false} />
        <TestimonialsSection />
      </main>

      <Footer />

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed right-0 top-[72px] w-full md:w-[400px] h-[calc(100vh-72px)] bg-obsidian border-l border-[rgba(245,240,235,0.1)] z-40 overflow-hidden">
          <CartPanel
            items={items}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={handleCheckout}
            total={total}
          />
        </div>
      )}

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={handleCheckoutClose}
        total={total}
        itemCount={itemCount}
        items={items.map(item => ({
          id: item.id,
          title: item.title,
          quantity: item.quantity,
          price: item.price
        }))}
      />

      {/* Cart overlay backdrop */}
      {cartOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={() => setCartOpen(false)}
        />
      )}
    </>
  );
}
