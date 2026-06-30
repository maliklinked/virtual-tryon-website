import { ArrowRight, Sparkles, Compass, ShieldCheck, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { LUXURY_CATALOG } from '../types';

interface HomeProps {
  setActiveTab: (tab: string) => void;
  setSelectedGarmentId: (id: string) => void;
}

export default function Home({ setActiveTab, setSelectedGarmentId }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto rotate hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % LUXURY_CATALOG.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleTryOnNow = (garmentId: string) => {
    setSelectedGarmentId(garmentId);
    setActiveTab('tryon');
  };

  return (
    <div id="home-view" className="relative pb-24 overflow-hidden">
      
      {/* Background Lights */}
      <div className="studio-glow top-20 left-[-10%] scale-150" />
      <div className="studio-glow bottom-40 right-[-10%] scale-125" />

      {/* 1. IMMERSIVE HERO LOOKBOOK SLIDER */}
      <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Poetic & Strategic Brand Introduction */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8 z-10">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/5 w-fit"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-brand-gold font-mono">
                Autumn-Winter Collection
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extralight tracking-tight leading-[1.05] text-white">
                THE ARCHITECTURE <br />
                <span className="font-light italic text-brand-gold">OF PRESENCE.</span>
              </h1>
              <p className="text-sm sm:text-base text-white/50 max-w-xl font-light leading-relaxed">
                A luxury atelier bridging traditional Milanese tailoring with the limitless precision of AI. Experience quiet luxury crafted from sustainable virgin cashmere, mulberry silks, and structural wools, custom-designed to match your frame.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <button
                onClick={() => setActiveTab('shop')}
                className="group relative px-8 py-4 bg-white text-black font-medium text-xs tracking-[0.25em] flex items-center justify-center gap-2 rounded-none hover:bg-brand-gold transition-all duration-500 cursor-pointer shadow-lg hover:shadow-brand-gold/10"
              >
                ENTER ATELIER
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <button
                onClick={() => handleTryOnNow('suit')}
                className="group relative px-8 py-4 bg-transparent border border-white/10 hover:border-brand-gold text-white font-medium text-xs tracking-[0.25em] flex items-center justify-center gap-2 rounded-none hover:bg-white/[0.02] transition-all duration-500 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                VIRTUAL TRY-ON
              </button>
            </motion.div>

            {/* Quick Slider Indicators */}
            <div className="flex items-center space-x-6 pt-8">
              {LUXURY_CATALOG.map((garment, idx) => (
                <button
                  key={garment.id}
                  onClick={() => setCurrentSlide(idx)}
                  className="flex items-center text-left focus:outline-none group cursor-pointer"
                >
                  <div className="flex flex-col space-y-1">
                    <span className={`text-[10px] font-mono transition-colors duration-300 ${currentSlide === idx ? 'text-brand-gold' : 'text-white/20 group-hover:text-white/40'}`}>
                      0{idx + 1}
                    </span>
                    <div className="relative w-16 h-[2px] bg-white/10 overflow-hidden">
                      {currentSlide === idx && (
                        <motion.div 
                          layoutId="sliderLoader"
                          className="absolute inset-0 bg-brand-gold"
                          initial={{ x: '-100%' }}
                          animate={{ x: '0%' }}
                          transition={{ duration: 6, ease: 'linear' }}
                        />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Luxury Floating Rotating Showcase Card */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            
            {/* Visual Backplane */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold/5 via-transparent to-transparent rounded-none pointer-events-none blur-3xl scale-95" />

            {/* Interactive Image Frame */}
            <div className="relative w-full max-w-[420px] aspect-[3/4] overflow-hidden border border-white/5 bg-[#121212] group">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 z-10 pointer-events-none" />

              {/* Active Slide Image */}
              {LUXURY_CATALOG.map((garment, idx) => (
                currentSlide === idx && (
                  <motion.div
                    key={garment.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="absolute inset-0"
                  >
                    <img 
                      src={garment.imageUrl} 
                      alt={garment.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-[8000ms] ease-out group-hover:scale-105"
                    />
                    
                    {/* Caption Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 z-20 space-y-2">
                      <p className="text-[10px] tracking-[0.3em] font-mono text-brand-gold uppercase">
                        {garment.color}
                      </p>
                      <h3 className="text-xl font-light text-white tracking-wide">
                        {garment.name}
                      </h3>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10">
                        <span className="text-sm font-mono text-white/55">${garment.price}</span>
                        <button 
                          onClick={() => handleTryOnNow(garment.id)}
                          className="text-[10px] tracking-[0.2em] font-medium text-white hover:text-brand-gold flex items-center gap-1 transition-colors duration-300 cursor-pointer focus:outline-none"
                        >
                          TRY WITH AI <Sparkles className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              ))}
            </div>

            {/* Subtle Geometric Framing */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-white/10 pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b border-l border-white/10 pointer-events-none" />
          </div>

        </div>
      </section>

      {/* 2. THE HERITAGE METRICS (SARTORIAL EXCELLENCE) */}
      <section className="py-24 border-y border-white/5 bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-3">
              <h4 className="text-3xl font-extralight text-white font-display">100% ITALIAN</h4>
              <p className="text-xs tracking-[0.2em] text-brand-gold font-mono uppercase">Heritage Craft</p>
              <p className="text-xs text-white/40 font-light leading-relaxed">
                Handcrafted garments constructed by generational tailors using luxury virgin wool, silk, and Mongolian cashmere.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="text-3xl font-extralight text-white font-display">AI SPECIFICATION</h4>
              <p className="text-xs tracking-[0.2em] text-brand-gold font-mono uppercase">Unrivaled Precision</p>
              <p className="text-xs text-white/40 font-light leading-relaxed">
                Computer-vision analysis of drapes, posture, and measurements to suggest custom garment edits with zero waste.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="text-3xl font-extralight text-white font-display">NEXT-GEN TRY-ON</h4>
              <p className="text-xs tracking-[0.2em] text-brand-gold font-mono uppercase">Virtual Atelier</p>
              <p className="text-xs text-white/40 font-light leading-relaxed">
                See yourself inside bespoke coats and tailoring in high-fashion editorial compositions before committing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REFRACTED BENTO GRID OF BRAND PRINCIPLES */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-light tracking-wide text-white">
            WHERE COUTURE MEETS <span className="font-light italic text-brand-gold">COMPUTATION.</span>
          </h2>
          <p className="text-xs text-white/40 font-light leading-relaxed">
            Discover a standard of luxury that respects both the tactile heritage of fabric and the intellectual brilliance of deep modeling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Sourcing (Large) */}
          <div className="md:col-span-8 group relative bg-[#090909] border border-white/5 p-8 md:p-12 flex flex-col justify-between h-[360px] overflow-hidden transition-all duration-500 hover:border-white/10">
            <div className="studio-glow bottom-[-50%] left-[-20%] scale-150" />
            <div className="space-y-4 max-w-md z-10">
              <Compass className="w-8 h-8 text-brand-gold stroke-[1]" />
              <h3 className="text-2xl font-light text-white tracking-wide">
                The Sourcing Odyssey
              </h3>
              <p className="text-xs text-white/40 font-light leading-relaxed">
                We trace every fiber of our cashmere to certified nomadic herding cooperatives in the Gobi desert. Every thread of silk originates from cruelty-free mulberry farms, woven meticulously in Como.
              </p>
            </div>
            <div className="pt-6 z-10">
              <button 
                onClick={() => setActiveTab('about')}
                className="text-[10px] tracking-[0.25em] text-white hover:text-brand-gold font-medium flex items-center gap-2 group-hover:translate-x-1.5 transition-all duration-300 cursor-pointer"
              >
                OUR METICULOUS STANDARDS <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Neural Fit (Small) */}
          <div className="md:col-span-4 group relative bg-[#090909] border border-white/5 p-8 flex flex-col justify-between h-[360px] overflow-hidden transition-all duration-500 hover:border-white/10">
            <div className="space-y-4 z-10">
              <Cpu className="w-8 h-8 text-brand-gold stroke-[1]" />
              <h3 className="text-xl font-light text-white tracking-wide">
                Neural Draping
              </h3>
              <p className="text-xs text-white/45 font-light leading-relaxed">
                Using deep learning multi-view mapping, our Try-On model calculates fabric tension, shoulder alignment, and chest drapery to reflect an authentic representation.
              </p>
            </div>
            <div className="pt-6 z-10">
              <button 
                onClick={() => setActiveTab('tryon')}
                className="text-[10px] tracking-[0.25em] text-brand-gold font-medium hover:text-white flex items-center gap-2 transition-colors duration-300 cursor-pointer"
              >
                TEST DIGITAL DRAPE <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Made-to-Measure Guarantee */}
          <div className="md:col-span-4 group relative bg-[#090909] border border-white/5 p-8 flex flex-col justify-between h-[360px] overflow-hidden transition-all duration-500 hover:border-white/10">
            <div className="space-y-4 z-10">
              <ShieldCheck className="w-8 h-8 text-brand-gold stroke-[1]" />
              <h3 className="text-xl font-light text-white tracking-wide">
                Precision Fit Protocol
              </h3>
              <p className="text-xs text-white/45 font-light leading-relaxed">
                If your physical garment does not drop perfectly on your shoulders or feel exactly as promised by our AI Stylist, our private courier will collect it for complimentary adjustments.
              </p>
            </div>
            <div className="pt-6 z-10 text-white/30 text-[9px] font-mono tracking-widest uppercase">
              // ZERO RISK couture
            </div>
          </div>

          {/* Card 4: Seasonal Catalog (Large) */}
          <div className="md:col-span-8 group relative bg-[#090909] border border-white/5 p-8 md:p-12 flex flex-col justify-between h-[360px] overflow-hidden transition-all duration-500 hover:border-white/10">
            <div className="absolute inset-y-0 right-0 w-1/2 hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/40 to-transparent z-10" />
              <img 
                src="/src/assets/images/lookbook_suit_1782826676710.jpg" 
                alt="Atelier Suiting"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="space-y-4 max-w-sm z-10">
              <h3 className="text-2xl font-light text-white tracking-wide">
                Explore the Seasonal Collection
              </h3>
              <p className="text-xs text-white/40 font-light leading-relaxed">
                Curate your tailored look with structured Italian suiting, chunky grade-A Mongolian cashmere turtlenecks, and tech-silk jackets built to survive seasons.
              </p>
            </div>
            <div className="pt-6 z-10">
              <button 
                onClick={() => setActiveTab('shop')}
                className="text-[10px] tracking-[0.25em] text-white hover:text-brand-gold font-medium flex items-center gap-2 group-hover:translate-x-1.5 transition-all duration-300 cursor-pointer"
              >
                VIEW ENTIRE CATALOG <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. THE EDITORIAL SEASONAL LOOKBOOK */}
      <section className="py-24 border-t border-white/5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div className="space-y-2">
            <p className="text-[10px] tracking-[0.3em] font-mono text-brand-gold uppercase">THE FOCUS</p>
            <h2 className="text-3xl font-light text-white">THE EXCLUSIVE CORE</h2>
          </div>
          <button 
            onClick={() => setActiveTab('shop')}
            className="text-xs tracking-[0.25em] text-white hover:text-brand-gold flex items-center gap-2 group transition-colors duration-300 cursor-pointer"
          >
            DISCOVER ALL <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LUXURY_CATALOG.map((garment) => (
            <div 
              key={garment.id}
              className="group flex flex-col space-y-4"
            >
              {/* Product Card Image Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/5 bg-[#121212]">
                <img 
                  src={garment.imageUrl} 
                  alt={garment.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Visual Action Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                  <button
                    onClick={() => handleTryOnNow(garment.id)}
                    className="px-4 py-2.5 bg-white text-black text-[10px] tracking-[0.2em] font-medium hover:bg-brand-gold transition-colors duration-300 focus:outline-none cursor-pointer"
                  >
                    AI TRY-ON
                  </button>
                  <button
                    onClick={() => {
                      setSelectedGarmentId(garment.id);
                      setActiveTab('shop');
                    }}
                    className="px-4 py-2.5 bg-transparent border border-white/30 text-white text-[10px] tracking-[0.2em] font-medium hover:bg-white/10 hover:border-white transition-all duration-300 focus:outline-none cursor-pointer"
                  >
                    DETAILS
                  </button>
                </div>
              </div>

              {/* Card Meta */}
              <div className="flex justify-between items-start pt-1">
                <div className="space-y-1">
                  <h4 className="text-sm font-light text-white tracking-wide hover:text-brand-gold transition-colors duration-300">
                    <button onClick={() => { setSelectedGarmentId(garment.id); setActiveTab('shop'); }} className="text-left cursor-pointer focus:outline-none">
                      {garment.name}
                    </button>
                  </h4>
                  <p className="text-[11px] text-white/40 font-light">{garment.color}</p>
                </div>
                <span className="text-xs font-mono text-white/60">${garment.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
