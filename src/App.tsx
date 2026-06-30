import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ArrowRight, Check, Compass, Eye } from 'lucide-react';
import Header from './components/Header';
import Home from './components/Home';
import Shop from './components/Shop';
import TryOn from './components/TryOn';
import AboutContact from './components/AboutContact';
import StylistConcierge from './components/StylistConcierge';
import { Garment, LUXURY_CATALOG } from './types';

interface CartItem {
  garment: Garment;
  size: string;
  quantity: number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedGarmentId, setSelectedGarmentId] = useState<string | null>(null);
  
  // Cart/Shopping Bag State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [checkoutComplete, setCheckoutComplete] = useState<boolean>(false);

  // Sync state between selected item and tabs
  const handleSetSelectedGarmentId = (id: string | null) => {
    setSelectedGarmentId(id);
  };

  // Cart operations
  const addToCart = (garment: Garment, size: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.garment.id === garment.id && item.size === size);
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      }
      return [...prev, { garment, size, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id: string, size: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.garment.id === id && item.size === size) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (id: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.garment.id === id && item.size === size)));
  };

  // Price calculations
  const subtotal = cart.reduce((acc, item) => acc + item.garment.price * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutComplete(true);
    setTimeout(() => {
      setCart([]);
      setCartOpen(false);
      setCheckoutComplete(false);
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-brand-gold selection:text-black">
      
      {/* 1. BRAND STYLISH NAV HEADER */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={totalItems} 
        toggleCart={() => setCartOpen(true)} 
      />

      {/* 2. DYNAMIC CONTENT MAIN FRAME */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {activeTab === 'home' && (
              <Home 
                setActiveTab={setActiveTab} 
                setSelectedGarmentId={handleSetSelectedGarmentId} 
              />
            )}
            
            {activeTab === 'shop' && (
              <Shop 
                addToCart={addToCart}
                selectedGarmentId={selectedGarmentId}
                setSelectedGarmentId={handleSetSelectedGarmentId}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'tryon' && (
              <TryOn 
                selectedGarmentId={selectedGarmentId}
                setSelectedGarmentId={handleSetSelectedGarmentId}
                setActiveTab={setActiveTab}
              />
            )}

            {(activeTab === 'about' || activeTab === 'contact') && (
              <AboutContact section={activeTab as 'about' | 'contact'} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. LUXURIOUS EDITORIAL FOOTER */}
      <footer id="app-footer" className="border-t border-white/5 bg-[#030303] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-lg tracking-[0.25em] font-light text-white font-display">AURA ATELIER</h4>
            <p className="text-xs text-white/40 max-w-sm font-light leading-relaxed">
              Preserving classic Milanese tailoring heritage while leveraging high-fidelity computer vision fit algorithms. Every garment is handcrafted upon order with sustainable virgin cashmere, mulberry silks, and structural wools.
            </p>
            <div className="text-[10px] tracking-widest text-brand-gold font-mono">
              // MILANO // BRERA showroom
            </div>
          </div>

          {/* Column 2: Navigation Map */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8 text-xs">
            <div className="space-y-3.5">
              <span className="text-[10px] tracking-widest text-white/30 font-mono uppercase">COLLECTIONS</span>
              <ul className="space-y-2">
                <li><button onClick={() => { setActiveTab('shop'); setSelectedGarmentId(null); }} className="text-white/50 hover:text-white cursor-pointer transition-colors focus:outline-none">Autumn-Winter 26</button></li>
                <li><button onClick={() => { setActiveTab('shop'); setSelectedGarmentId('suit'); }} className="text-white/50 hover:text-white cursor-pointer transition-colors focus:outline-none">Atelier Suiting</button></li>
                <li><button onClick={() => { setActiveTab('shop'); setSelectedGarmentId('knitwear'); }} className="text-white/50 hover:text-white cursor-pointer transition-colors focus:outline-none">Luxury Knitwear</button></li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <span className="text-[10px] tracking-widest text-white/30 font-mono uppercase">THE HOUSE</span>
              <ul className="space-y-2">
                <li><button onClick={() => setActiveTab('about')} className="text-white/50 hover:text-white cursor-pointer transition-colors focus:outline-none">Our Heritage</button></li>
                <li><button onClick={() => setActiveTab('contact')} className="text-white/50 hover:text-white cursor-pointer transition-colors focus:outline-none">Bespoke Inquiry</button></li>
                <li><button onClick={() => setActiveTab('tryon')} className="text-white/50 hover:text-white cursor-pointer transition-colors focus:outline-none">AI Try-On Room</button></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Sourcing Commitments */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-[10px] tracking-widest text-white/30 font-mono uppercase block">CONSCIOUS MANIFESTO</span>
            <p className="text-[11px] text-white/45 font-light leading-relaxed">
              We pledge 100% material transparency, zero deadstock production waste through neural fit mapping, and fair wages for local weavers in Como and Biella.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between text-[10px] text-white/30 font-mono tracking-wider">
          <span>© 2026 AURA ATELIER. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED IN MILAN // POWERED BY GEMINI AI</span>
        </div>
      </footer>

      {/* 4. CHATBOT CONCIERGE ATELIER STYLIST */}
      <StylistConcierge selectedGarmentId={selectedGarmentId} />

      {/* 5. SHOPPING BAG SLIDE-OVER DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop Blur overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => !checkoutComplete && setCartOpen(false)}
              className="absolute inset-0 bg-black backdrop-blur-xs"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: '0%' }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-[#0c0c0c] border-l border-white/5 shadow-2xl flex flex-col h-full"
              >
                {/* Cart Drawer Header */}
                <div className="p-6 border-b border-white/5 bg-[#050505] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-brand-gold" />
                    <h3 className="text-xs tracking-[0.25em] font-mono text-white uppercase">YOUR SHOPPING BAG</h3>
                  </div>
                  {!checkoutComplete && (
                    <button 
                      onClick={() => setCartOpen(false)}
                      className="text-white/40 hover:text-white transition-colors cursor-pointer focus:outline-none"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Cart Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {checkoutComplete ? (
                    // Checkout success state
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="h-full flex flex-col justify-center items-center text-center space-y-6"
                    >
                      <div className="w-14 h-14 bg-brand-gold/10 border border-brand-gold rounded-full flex items-center justify-center mx-auto">
                        <Check className="w-6 h-6 text-brand-gold" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-sm font-mono tracking-widest text-brand-gold uppercase">ORDER LOGGED SECURELY</h4>
                        <h3 className="text-lg font-light text-white leading-snug">Handcraft Tailoring Commenced</h3>
                        <p className="text-xs text-white/45 font-light leading-relaxed max-w-xs mx-auto">
                          Our master cutters in Brera showroom have received your dimensions. Your bespoke garment has been allocated and tailoring scheduled. Private shipping coordinates sent to your ledger.
                        </p>
                      </div>
                    </motion.div>
                  ) : cart.length === 0 ? (
                    // Empty state
                    <div className="h-full flex flex-col justify-center items-center text-center space-y-4 text-white/30">
                      <p className="text-xs font-mono tracking-widest uppercase">// NO ITEMS ADDED</p>
                      <p className="text-[11px] font-light max-w-xs leading-relaxed">
                        Your luxury seasonal wardrobe selection is currently empty. Visit collections to claim your pieces.
                      </p>
                      <button
                        onClick={() => { setCartOpen(false); setActiveTab('shop'); }}
                        className="text-[10px] tracking-[0.2em] text-brand-gold font-medium hover:underline focus:outline-none cursor-pointer"
                      >
                        VIEW COLLECTIONS <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
                      </button>
                    </div>
                  ) : (
                    // Items List
                    <div className="space-y-6">
                      {cart.map((item, index) => (
                        <div key={index} className="flex gap-4 pb-6 border-b border-white/5 items-start">
                          {/* Mini Thumbnail */}
                          <div className="w-16 aspect-[3/4] overflow-hidden border border-white/5 bg-[#121212] flex-shrink-0">
                            <img 
                              src={item.garment.imageUrl} 
                              alt={item.garment.name} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          {/* Item Meta & Adjusters */}
                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="flex justify-between items-start">
                              <h4 className="text-xs text-white font-medium truncate tracking-wide">{item.garment.name}</h4>
                              <span className="text-xs font-mono text-white/70">${item.garment.price * item.quantity}</span>
                            </div>
                            <p className="text-[10px] text-brand-gold font-mono uppercase">{item.garment.color} // SIZE {item.size}</p>
                            
                            {/* Quantity buttons & delete icon */}
                            <div className="flex items-center justify-between pt-1">
                              <div className="flex items-center bg-white/[0.02] border border-white/5">
                                <button 
                                  onClick={() => updateCartQuantity(item.garment.id, item.size, -1)}
                                  className="p-1.5 hover:text-brand-gold text-white/50 cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-3 text-[11px] font-mono">{item.quantity}</span>
                                <button 
                                  onClick={() => updateCartQuantity(item.garment.id, item.size, 1)}
                                  className="p-1.5 hover:text-brand-gold text-white/50 cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <button 
                                onClick={() => removeFromCart(item.garment.id, item.size)}
                                className="text-white/30 hover:text-red-400 p-1 cursor-pointer transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Drawer Footer Subtotals & Checkout */}
                {!checkoutComplete && cart.length > 0 && (
                  <div className="p-6 border-t border-white/5 bg-[#050505] space-y-4">
                    <div className="space-y-1.5 text-xs text-white/50">
                      <div className="flex justify-between">
                        <span>ATELIER SUB-TOTAL</span>
                        <span className="font-mono text-white">${subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MILANESE HANDCRAFT EXCISE</span>
                        <span className="text-brand-gold font-mono">COMPLIMENTARY</span>
                      </div>
                      <div className="flex justify-between">
                        <span>INSURED PRIVATE COURIER SHIPPING</span>
                        <span className="text-brand-gold font-mono">COMPLIMENTARY</span>
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-3.5 flex justify-between text-sm font-semibold">
                      <span className="tracking-[0.2em] font-light">TOTAL LEDGER</span>
                      <span className="font-mono text-brand-gold">${subtotal}</span>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="w-full py-4.5 bg-white text-black text-xs tracking-[0.25em] font-semibold flex items-center justify-center gap-2 hover:bg-brand-gold transition-colors duration-300 cursor-pointer border border-white"
                    >
                      SECURE ATELIER CHECKOUT <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
