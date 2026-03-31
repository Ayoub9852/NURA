import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Home } from './components/Home';
import { Shop } from './components/Shop';
import { Product } from './components/Product';
import { About } from './components/About';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentProductId, setCurrentProductId] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (page, productId = null) => {
    setCurrentPage(page);
    setCurrentProductId(productId);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCart(prevCart => prevCart.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home navigate={navigate} addToCart={addToCart} />;
      case 'shop': return <Shop navigate={navigate} addToCart={addToCart} />;
      case 'product': return <Product productId={currentProductId} navigate={navigate} addToCart={addToCart} />;
      case 'about': return <About />;
      case 'cart': return <Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} navigate={navigate} />;
      case 'checkout': return <Checkout cart={cart} navigate={navigate} clearCart={clearCart} />;
      default: return <Home navigate={navigate} addToCart={addToCart} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-[var(--color-text-primary)] bg-[var(--color-bg-primary)]">
      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => navigate('shop')} className={`text-sm uppercase tracking-widest font-medium hover:text-[var(--color-accent)] transition-colors ${currentPage === 'shop' ? 'text-[var(--color-accent)]' : ''}`}>Shop</button>
              <button onClick={() => navigate('about')} className={`text-sm uppercase tracking-widest font-medium hover:text-[var(--color-accent)] transition-colors ${currentPage === 'about' ? 'text-[var(--color-accent)]' : ''}`}>Over Ons</button>
            </nav>
          </div>

          <button onClick={() => navigate('home')} className="text-2xl font-heading tracking-widest uppercase absolute left-1/2 -translate-x-1/2">
            NŪRA
          </button>

          <div className="flex items-center gap-4">
            <button onClick={() => navigate('cart')} className="relative p-2 hover:text-[var(--color-accent)] transition-colors">
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-[var(--color-accent)] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-in zoom-in duration-300">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top-4 duration-300">
            <button onClick={() => navigate('shop')} className="text-lg uppercase tracking-widest font-medium text-left">Shop</button>
            <button onClick={() => navigate('about')} className="text-lg uppercase tracking-widest font-medium text-left">Over Ons</button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (currentProductId || '')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex-grow flex flex-col"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--color-text-primary)] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-heading tracking-widest uppercase mb-6">NŪRA</h2>
              <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                Eerlijke huidverzorging. Niets meer, niets minder.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm uppercase tracking-widest font-medium mb-6">Shop</h3>
              <ul className="space-y-4 text-gray-400 font-light text-sm">
                <li><button onClick={() => navigate('shop')} className="hover:text-white transition-colors">Alle Producten</button></li>
                <li><button onClick={() => navigate('shop')} className="hover:text-white transition-colors">Reiniging</button></li>
                <li><button onClick={() => navigate('shop')} className="hover:text-white transition-colors">Hydratatie</button></li>
                <li><button onClick={() => navigate('shop')} className="hover:text-white transition-colors">Bescherming</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest font-medium mb-6">Informatie</h3>
              <ul className="space-y-4 text-gray-400 font-light text-sm">
                <li><button onClick={() => navigate('about')} className="hover:text-white transition-colors">Over Ons</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Verzending & Retour</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Veelgestelde Vragen</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest font-medium mb-6">Nieuwsbrief</h3>
              <p className="text-gray-400 font-light text-sm mb-4">Schrijf je in voor exclusieve aanbiedingen en skincare tips.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Jouw e-mailadres" 
                  className="bg-transparent border-b border-gray-600 px-0 py-2 text-sm focus:outline-none focus:border-white transition-colors flex-1"
                />
                <button type="submit" className="text-sm uppercase tracking-widest font-medium hover:text-[var(--color-accent)] transition-colors">
                  Inschrijven
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light">
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacybeleid</a>
              <a href="#" className="hover:text-white transition-colors">Algemene Voorwaarden</a>
            </div>
            <p>&copy; {new Date().getFullYear()} NŪRA Skincare. Website door Ayoub Benmira.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
