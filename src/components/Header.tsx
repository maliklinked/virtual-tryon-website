import { ShoppingBag, Sparkles, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  toggleCart: () => void;
}

export default function Header({ activeTab, setActiveTab, cartCount, toggleCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'THE ATELIER' },
    { id: 'shop', label: 'COLLECTIONS' },
    { id: 'tryon', label: 'AI TRY-ON', highlight: true },
    { id: 'about', label: 'OUR HERITAGE' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-1 lg:flex-none">
            <button 
              onClick={() => handleNavClick('home')}
              className="group flex flex-col items-start cursor-pointer focus:outline-none"
            >
              <span className="text-xl sm:text-2xl font-light tracking-[0.25em] text-white font-display group-hover:text-brand-gold transition-colors duration-300">
                AURA
              </span>
              <span className="text-[7px] tracking-[0.6em] text-white/40 group-hover:text-white/60 transition-colors duration-300 -mt-1 pl-[2px]">
                ATELIER
              </span>
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-xs tracking-[0.2em] font-light transition-all duration-300 focus:outline-none cursor-pointer ${
                  item.highlight
                    ? activeTab === item.id
                      ? 'text-brand-gold font-medium'
                      : 'text-white hover:text-brand-gold'
                    : activeTab === item.id
                    ? 'text-white font-medium'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-1">
                  {item.highlight && <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />}
                  {item.label}
                </span>
                
                {/* Active Indicator Underline */}
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center justify-end flex-1 lg:flex-none space-x-6">
            
            {/* Account Mock Button */}
            <button className="hidden sm:flex text-white/50 hover:text-white transition-colors duration-300 cursor-pointer p-1">
              <User className="w-4 h-4" />
            </button>

            {/* Shopping Bag Button */}
            <button 
              onClick={toggleCart}
              className="relative p-2 text-white/70 hover:text-white transition-all duration-300 cursor-pointer focus:outline-none"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.25]" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 w-4 h-4 bg-brand-gold text-black text-[9px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white/70 hover:text-white transition-colors duration-300 focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden border-t border-white/5 bg-[#0a0a0a]"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-3 px-4 text-xs tracking-[0.25em] flex items-center justify-between rounded-md transition-all duration-300 ${
                    activeTab === item.id 
                      ? 'bg-white/5 text-brand-gold font-medium' 
                      : 'text-white/60 hover:bg-white/[0.02] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.highlight && <Sparkles className="w-3.5 h-3.5 text-brand-gold" />}
                    {item.label}
                  </span>
                  {activeTab === item.id && <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
