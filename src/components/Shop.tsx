import { Check, Sparkles, ShoppingBag, ArrowLeft, ArrowRight, BookOpen, Info, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { LUXURY_CATALOG, Garment } from '../types';

interface ShopProps {
  addToCart: (garment: Garment, size: string) => void;
  selectedGarmentId: string | null;
  setSelectedGarmentId: (id: string | null) => void;
  setActiveTab: (tab: string) => void;
}

export default function Shop({ addToCart, selectedGarmentId, setSelectedGarmentId, setActiveTab }: ShopProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [successAdded, setSuccessAdded] = useState<boolean>(false);

  // Auto-scroll or open selected garment if redirected from Home
  const selectedProduct = LUXURY_CATALOG.find(g => g.id === selectedGarmentId) || null;

  useEffect(() => {
    if (selectedProduct) {
      setSelectedSize(selectedProduct.sizes[1] || selectedProduct.sizes[0]);
    } else {
      setSelectedSize('');
    }
  }, [selectedGarmentId, selectedProduct]);

  // Categories
  const categories = [
    { id: 'all', label: 'ALL CRU' },
    { id: 'suiting', label: 'SUITING' },
    { id: 'knitwear', label: 'KNITWEAR' },
    { id: 'outerwear', label: 'OUTERWEAR' },
  ];

  // Filtered Items
  const filteredProducts = activeCategory === 'all'
    ? LUXURY_CATALOG
    : LUXURY_CATALOG.filter(g => g.category === activeCategory);

  const handleAddBag = (garment: Garment) => {
    if (!selectedSize) return;
    addToCart(garment, selectedSize);
    setSuccessAdded(true);
    setTimeout(() => setSuccessAdded(false), 2500);
  };

  const handleTryOnNow = (id: string) => {
    setSelectedGarmentId(id);
    setActiveTab('tryon');
  };

  return (
    <div id="shop-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
      
      <div className="studio-glow top-40 right-10" />

      <AnimatePresence mode="wait">
        {!selectedProduct ? (
          // 1. PRODUCT LIST VIEW
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12"
          >
            {/* Header intro */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/5 pb-8 gap-6">
              <div className="space-y-2">
                <p className="text-[10px] tracking-[0.3em] font-mono text-brand-gold uppercase">THE HARVEST</p>
                <h1 className="text-3xl sm:text-5xl font-extralight tracking-wide text-white font-display">THE ATELIER CATALOG</h1>
              </div>
              
              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-5 py-2.5 text-[10px] tracking-[0.2em] transition-all duration-300 focus:outline-none cursor-pointer rounded-none border ${
                      activeCategory === cat.id
                        ? 'bg-white text-black border-white font-semibold'
                        : 'bg-transparent text-white/50 border-white/10 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-24 text-center border border-white/5 bg-[#080808]">
                <p className="text-xs font-mono text-white/30 tracking-widest">NO PIECES MATCH IN CURRENT SEASON</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {filteredProducts.map((garment) => (
                  <motion.div
                    key={garment.id}
                    layoutId={`garment-card-${garment.id}`}
                    onClick={() => setSelectedGarmentId(garment.id)}
                    className="group flex flex-col space-y-4 cursor-pointer focus:outline-none"
                  >
                    {/* Image Box */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/5 bg-[#0c0c0c] transition-all duration-500 group-hover:border-white/15">
                      <img
                        src={garment.imageUrl}
                        alt={garment.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleTryOnNow(garment.id); }}
                          className="px-4 py-2.5 bg-white text-black text-[9px] tracking-[0.25em] font-medium hover:bg-brand-gold transition-colors duration-300 cursor-pointer focus:outline-none"
                        >
                          VIRTUAL TRY-ON
                        </button>
                        <span className="px-4 py-2.5 bg-transparent border border-white/30 text-white text-[9px] tracking-[0.25em] font-medium hover:bg-white/10 transition-colors duration-300">
                          VIEW DETAILS
                        </span>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="text-sm font-light text-white tracking-wide group-hover:text-brand-gold transition-colors duration-300">
                          {garment.name}
                        </h3>
                        <p className="text-[11px] text-white/40 font-light">{garment.color}</p>
                      </div>
                      <span className="text-xs font-mono text-white/60">${garment.price}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          // 2. PRODUCT DETAIL DRAWER / FULL VIEW
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start pt-4"
          >
            {/* Left Back Arrow */}
            <div className="lg:col-span-12">
              <button
                onClick={() => setSelectedGarmentId(null)}
                className="group flex items-center gap-2.5 text-[10px] tracking-[0.25em] text-white/50 hover:text-white transition-colors duration-300 focus:outline-none cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                BACK TO ATELIER COLLECTION
              </button>
            </div>

            {/* Left Side: Editorial Image Product Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="aspect-[3/4] w-full overflow-hidden border border-white/5 bg-[#121212] relative">
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Image Brand Stamp */}
                <div className="absolute top-6 left-6 px-3 py-1 bg-black/60 border border-white/5 backdrop-blur-sm text-[8px] font-mono tracking-[0.3em] text-brand-gold uppercase">
                  AURA ATELIER // AW-26
                </div>
              </div>
              <div className="absolute -top-3 -right-3 w-16 h-16 border-t border-r border-white/10 pointer-events-none" />
              <div className="absolute -bottom-3 -left-3 w-16 h-16 border-b border-l border-white/10 pointer-events-none" />
            </div>

            {/* Right Side: Luxurious Garment Attributes & Actions */}
            <div className="lg:col-span-6 space-y-8">
              
              {/* Heading details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[9px] tracking-[0.3em] font-mono text-brand-gold uppercase">
                  <Compass className="w-3.5 h-3.5 text-brand-gold" />
                  ATELIER CRU // {selectedProduct.category.toUpperCase()}
                </div>
                <h1 className="text-3xl sm:text-4xl font-light text-white tracking-wide leading-tight">
                  {selectedProduct.name}
                </h1>
                <div className="flex items-baseline space-x-4">
                  <span className="text-xl font-mono text-white font-light">${selectedProduct.price}</span>
                  <span className="text-xs text-white/40 font-light">Custom Tailoring Available</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Size Selectors */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs tracking-wider">
                  <span className="text-white/40 font-mono text-[10px]">SELECT SIZE (ATELIER)</span>
                  <button className="text-brand-gold text-[10px] hover:underline cursor-pointer focus:outline-none">
                    SIZE ARCHITECTURE CHART
                  </button>
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  {selectedProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs font-mono transition-all duration-300 focus:outline-none cursor-pointer rounded-none border ${
                        selectedSize === size
                          ? 'bg-white text-black border-white font-bold'
                          : 'bg-transparent text-white/50 border-white/5 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons (Bag & Try-on hybrid) */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  disabled={!selectedSize}
                  onClick={() => handleAddBag(selectedProduct)}
                  className={`flex-1 group py-4.5 text-xs tracking-[0.25em] font-medium flex items-center justify-center gap-2 transition-all duration-500 rounded-none cursor-pointer border ${
                    !selectedSize
                      ? 'border-white/5 text-white/30 cursor-not-allowed bg-transparent'
                      : successAdded
                      ? 'bg-[#1b4332] border-[#2d6a4f] text-white'
                      : 'bg-white text-black border-white hover:bg-brand-gold'
                  }`}
                >
                  {successAdded ? (
                    <>
                      <Check className="w-4 h-4 animate-bounce" />
                      ADDED TO BAG
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      {selectedSize ? 'ADD TO BAG' : 'SELECT SIZE'}
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleTryOnNow(selectedProduct.id)}
                  className="group py-4.5 px-8 bg-transparent border border-white/10 hover:border-brand-gold text-white text-xs tracking-[0.25em] font-medium flex items-center justify-center gap-2 transition-all duration-500 rounded-none hover:bg-white/[0.02] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
                  TRY ON WITH AI
                </button>
              </div>

              {/* Garment Couture details list */}
              <div className="border-t border-white/5 pt-8 space-y-4">
                <h3 className="text-xs tracking-[0.2em] text-white/40 font-mono uppercase flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  COUTURE CONSTITUTION
                </h3>
                <ul className="space-y-2.5">
                  {selectedProduct.details.map((detail, index) => (
                    <li key={index} className="flex items-start text-xs text-white/50 font-light gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sizing AI guidance hint */}
              <div className="bg-white/[0.02] border border-white/5 p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-white/40 font-light leading-relaxed">
                  <span className="text-white font-medium">Unsure about your exact fit?</span> Enter our virtual AI Try-On room, upload a portrait, and our lead model networks will automatically compute your ideal sizing drape.
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
