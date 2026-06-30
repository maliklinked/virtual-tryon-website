import { Upload, Sparkles, Sliders, CheckCircle2, ChevronRight, RefreshCw, AlertCircle, RefreshCcw, Download, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef } from 'react';
import { LUXURY_CATALOG, Garment, TryOnResult } from '../types';

interface TryOnProps {
  selectedGarmentId: string | null;
  setSelectedGarmentId: (id: string | null) => void;
  setActiveTab: (tab: string) => void;
}

// Preset model faces for rapid playground testing
const TEST_PORTRAITS = [
  { id: 'james', name: 'Model James (Golden Undertone)', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600&h=800' },
  { id: 'liam', name: 'Model Liam (Cool Undertone)', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600&h=800' },
  { id: 'david', name: 'Model David (Olive Undertone)', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=800' }
];

export default function TryOn({ selectedGarmentId, setSelectedGarmentId, setActiveTab }: TryOnProps) {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [height, setHeight] = useState<number>(180);
  const [weight, setWeight] = useState<number>(76);
  const [fitPref, setFitPref] = useState<string>('Tailored');
  
  // Loading and Error States
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Result
  const [tryonResult, setTryonResult] = useState<TryOnResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);

  const activeGarment = LUXURY_CATALOG.find(g => g.id === (selectedGarmentId || 'suit')) || LUXURY_CATALOG[0];

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (dragRef.current) {
      dragRef.current.classList.add('border-brand-gold', 'bg-white/[0.03]');
    }
  };

  const handleDragLeave = () => {
    if (dragRef.current) {
      dragRef.current.classList.remove('border-brand-gold', 'bg-white/[0.03]');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleDragLeave();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setErrorMsg(null);
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG or JPEG).');
      return;
    }
    
    // File size constraint (max 8MB for processing)
    if (file.size > 8 * 1024 * 1024) {
      setErrorMsg('Image size too large. Please select a compressed file below 8MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setUserPhoto(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Preset model portrait selection
  const selectPresetPortrait = async (imageUrl: string) => {
    setIsProcessing(true);
    setLoadingStep('Initializing premium test portrait...');
    setErrorMsg(null);
    
    try {
      // Fetch the image and convert to base64 to satisfy API base64 requirements
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result as string);
        setIsProcessing(false);
      };
      reader.onerror = () => {
        setErrorMsg('Failed to process preset image.');
        setIsProcessing(false);
      };
      reader.readAsDataURL(blob);
    } catch (e) {
      // Fallback directly
      setUserPhoto(imageUrl);
      setIsProcessing(false);
    }
  };

  // Run the full AI model virtual try-on call
  const handleGenerateTryOn = async () => {
    if (!userPhoto) {
      setErrorMsg('Please upload a photo or choose a model template first.');
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setTryonResult(null);

    // Dynamic luxurious log simulation steps for aesthetic timing
    const steps = [
      'Scanning facial undertones and background lighting environment...',
      'Mapping posture landmarks and shoulder-line contours...',
      'Isolating textile mesh and warp dimensions...',
      'Synthesizing Italian linen threads with custom camera parameters...',
      'Calibrating shadows and natural ambient light bounce...'
    ];

    let currentStepIdx = 0;
    setLoadingStep(steps[currentStepIdx]);

    const stepInterval = setInterval(() => {
      currentStepIdx++;
      if (currentStepIdx < steps.length) {
        setLoadingStep(steps[currentStepIdx]);
      }
    }, 1500);

    try {
      const response = await fetch('/api/tryon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userImage: userPhoto,
          garmentId: activeGarment.id,
          garmentName: activeGarment.name,
          garmentColor: activeGarment.color,
          height,
          weight,
          fitPreference: fitPref
        })
      });

      clearInterval(stepInterval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server error during digital try-on.');
      }

      const result: TryOnResult = await response.json();
      setTryonResult(result);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'The neural try-on engine failed to compute. Please try again.');
    } finally {
      clearInterval(stepInterval);
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!tryonResult?.tryonImageUrl) return;
    const link = document.createElement('a');
    link.href = tryonResult.tryonImageUrl;
    link.download = `AURA_Atelier_TryOn_${activeGarment.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="tryon-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
      
      {/* Background spotlights */}
      <div className="studio-glow top-0 left-[20%] scale-150" />
      <div className="studio-glow bottom-0 right-[25%] scale-110" />

      {/* Header section */}
      <div className="border-b border-white/5 pb-8 mb-12 space-y-2">
        <div className="flex items-center gap-2 text-[9px] tracking-[0.3em] font-mono text-brand-gold uppercase">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-gold" />
          ATELIER LABS // AI INTEGRATION
        </div>
        <h1 className="text-3xl sm:text-5xl font-extralight tracking-wide text-white font-display">
          VIRTUAL TRY-ON ROOM
        </h1>
        <p className="text-xs text-white/40 max-w-xl font-light">
          Upload a high-resolution portrait or select a portrait archetype. Pick a couture garment, configure your metrics, and let our generative neural mesh model the look on you.
        </p>
      </div>

      {errorMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-red-950/20 border border-red-900/30 text-red-400 text-xs flex items-start gap-3 rounded-none"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">STYLING COURIER NOTICE:</span> {errorMsg}
          </div>
        </motion.div>
      )}

      {/* Try-on Processing Full-screen Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md flex flex-col justify-center items-center p-6"
          >
            <div className="max-w-md text-center space-y-8">
              {/* Luxury loading animation spinner */}
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 rounded-full border-2 border-white/5" />
                <motion.div 
                  className="absolute inset-0 rounded-full border-2 border-t-brand-gold border-r-transparent border-b-transparent border-l-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                />
                <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-brand-gold animate-pulse" />
              </div>

              <div className="space-y-3">
                <h3 className="text-sm tracking-[0.3em] font-mono text-brand-gold uppercase animate-pulse">
                  COMPUTING NEURAL DRAPE...
                </h3>
                <p className="text-xs text-white/40 font-mono tracking-wide h-10 flex items-center justify-center">
                  {loadingStep}
                </p>
              </div>

              <div className="pt-8 border-t border-white/5 text-[9px] font-mono tracking-widest text-white/20 uppercase">
                // AURA GENERATIVE LABS v2.5
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!tryonResult ? (
          // ==================== A: TRY-ON CREATOR PANEL ====================
          <motion.div
            key="creator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            
            {/* Step 1: User Image Source Upload */}
            <div className="lg:col-span-4 space-y-6">
              <h3 className="text-xs tracking-[0.2em] text-white/40 font-mono uppercase flex items-center gap-2">
                01 // CUSTOM PORTRAIT SOURCE
              </h3>

              {userPhoto ? (
                <div className="relative aspect-[3/4] w-full border border-white/10 overflow-hidden bg-[#0a0a0a]">
                  <img 
                    src={userPhoto} 
                    alt="User Portrait" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setUserPhoto(null)}
                    className="absolute bottom-4 right-4 p-2.5 bg-black/80 hover:bg-black text-white text-[10px] tracking-widest font-semibold border border-white/10 flex items-center gap-1.5 cursor-pointer focus:outline-none"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> REMOVE
                  </button>
                </div>
              ) : (
                <div 
                  ref={dragRef}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-[3/4] w-full border border-dashed border-white/10 hover:border-brand-gold/50 bg-white/[0.01] hover:bg-white/[0.02] flex flex-col justify-center items-center p-6 text-center cursor-pointer transition-all duration-300 relative group"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 text-white/30 group-hover:text-brand-gold transition-colors duration-300 stroke-[1] mb-4 animate-bounce" />
                  <p className="text-xs text-white/70 tracking-wider font-light mb-1">
                    DRAG & DROP PORTRAIT HERE
                  </p>
                  <p className="text-[10px] text-white/40 font-light mb-3">
                    or click to browse filesystem
                  </p>
                  <span className="text-[8px] font-mono text-brand-gold tracking-widest uppercase px-2 py-1 bg-white/[0.03] border border-white/5">
                    PNG, JPG UP TO 8MB
                  </span>
                </div>
              )}

              {/* Template Models Selector */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-wider text-white/30">QUICK TESTING PORTRAITS:</span>
                <div className="grid grid-cols-3 gap-2">
                  {TEST_PORTRAITS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => selectPresetPortrait(model.imageUrl)}
                      className="group relative aspect-[3/4] overflow-hidden border border-white/5 hover:border-brand-gold transition-all duration-300 cursor-pointer focus:outline-none"
                    >
                      <img 
                        src={model.imageUrl} 
                        alt={model.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-end p-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[7px] tracking-widest font-mono text-white leading-none">
                          {model.id.toUpperCase()}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Step 2: Choose Garment & Specify Dimensions */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Garment Selector */}
              <div className="space-y-4">
                <h3 className="text-xs tracking-[0.2em] text-white/40 font-mono uppercase flex items-center gap-2">
                  02 // SELECT COUTURE PIECE
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {LUXURY_CATALOG.map((garment) => (
                    <button
                      key={garment.id}
                      onClick={() => setSelectedGarmentId(garment.id)}
                      className={`relative flex flex-col p-4 bg-[#080808] border transition-all duration-300 text-left focus:outline-none cursor-pointer ${
                        activeGarment.id === garment.id
                          ? 'border-brand-gold bg-white/[0.02] shadow-lg shadow-brand-gold/5'
                          : 'border-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-[#0f0f0f] mb-3">
                        <img 
                          src={garment.imageUrl} 
                          alt={garment.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono tracking-widest text-brand-gold uppercase">{garment.color}</span>
                        <h4 className="text-xs text-white font-medium truncate tracking-wide">{garment.name}</h4>
                        <span className="text-[10px] font-mono text-white/40">${garment.price}</span>
                      </div>

                      {activeGarment.id === garment.id && (
                        <div className="absolute top-2 right-2 bg-brand-gold text-black rounded-full p-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 fill-current text-brand-gold" style={{ color: '#050505' }} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders and fit configurations */}
              <div className="space-y-6">
                <h3 className="text-xs tracking-[0.2em] text-white/40 font-mono uppercase flex items-center gap-2">
                  03 // BIOMETRICS & DRAPE PREFERENCE
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-[#080808] border border-white/5 p-6">
                  
                  {/* Height Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-white/40 font-mono">HEIGHT</span>
                      <span className="text-white font-mono">{height} cm</span>
                    </div>
                    <input 
                      type="range" 
                      min="160" 
                      max="210" 
                      value={height}
                      onChange={(e) => setHeight(Number(e.target.value))}
                      className="w-full accent-brand-gold bg-white/10"
                    />
                  </div>

                  {/* Weight Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-white/40 font-mono">WEIGHT</span>
                      <span className="text-white font-mono">{weight} kg</span>
                    </div>
                    <input 
                      type="range" 
                      min="50" 
                      max="120" 
                      value={weight}
                      onChange={(e) => setWeight(Number(e.target.value))}
                      className="w-full accent-brand-gold bg-white/10"
                    />
                  </div>

                  {/* Fit dropdown */}
                  <div className="space-y-2">
                    <span className="text-xs text-white/40 font-mono block">DRAPING INTERACTION</span>
                    <div className="grid grid-cols-3 gap-1 bg-white/[0.02] border border-white/5 p-1">
                      {['Slim', 'Tailored', 'Relaxed'].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setFitPref(opt)}
                          className={`py-1.5 text-[9px] font-mono uppercase tracking-widest transition-all duration-300 focus:outline-none cursor-pointer ${
                            fitPref === opt 
                              ? 'bg-white text-black font-semibold' 
                              : 'text-white/40 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Big Generate Button */}
              <div className="pt-4">
                <button
                  onClick={handleGenerateTryOn}
                  disabled={!userPhoto}
                  className={`w-full py-5 text-xs tracking-[0.3em] font-semibold flex items-center justify-center gap-3.5 transition-all duration-500 rounded-none border ${
                    !userPhoto
                      ? 'border-white/5 text-white/20 bg-transparent cursor-not-allowed'
                      : 'bg-white text-black border-white hover:bg-brand-gold cursor-pointer shadow-lg hover:shadow-brand-gold/10'
                  }`}
                >
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  GENERATE AI TRY-ON
                </button>
                {!userPhoto && (
                  <p className="text-[10px] text-white/30 text-center font-mono mt-2 uppercase tracking-wider">
                    * Please upload or select a portrait above to activate modeling
                  </p>
                )}
              </div>

            </div>

          </motion.div>
        ) : (
          // ==================== B: TRY-ON RESULTS VIEW ====================
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
          >
            {/* Visual results display */}
            <div className="lg:col-span-5 relative flex flex-col space-y-4">
              <h3 className="text-xs tracking-[0.2em] text-white/40 font-mono uppercase">
                // COMPLETED NEURAL DRAPE
              </h3>

              {/* Output Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-[#0a0a0a]">
                <img 
                  src={tryonResult.tryonImageUrl} 
                  alt="Virtual Try-On Result" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Visual Label stamp */}
                <div className="absolute top-6 left-6 px-3 py-1 bg-black/60 border border-white/5 backdrop-blur-sm text-[8px] font-mono tracking-[0.3em] text-brand-gold uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-brand-gold" />
                  {tryonResult.isRealAIImage ? 'AI GENERATED PORTRAIT' : 'PREVIEW COMPOSITE'}
                </div>
              </div>

              {/* Action Rows */}
              <div className="flex gap-4">
                <button
                  onClick={handleDownload}
                  className="flex-1 py-4 bg-[#121212] border border-white/10 hover:border-brand-gold text-white text-[10px] tracking-[0.2em] font-semibold flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                >
                  <Download className="w-4 h-4 text-brand-gold" />
                  DOWNLOAD PORTRAIT
                </button>
                <button
                  onClick={() => setTryonResult(null)}
                  className="py-4 px-6 bg-transparent border border-white/5 hover:border-white/20 text-white/60 hover:text-white text-[10px] tracking-[0.2em] font-semibold flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                >
                  <RefreshCcw className="w-4 h-4" />
                  TRY ANOTHER LOOK
                </button>
              </div>

              {!tryonResult.isRealAIImage && (
                <div className="p-4 bg-white/[0.01] border border-white/5 flex gap-3 text-white/40 text-[10px] leading-relaxed">
                  <Info className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                  <span>
                    Our high-precision lookbook overlay has modeled the exact shoulder scale and color gradient of the {activeGarment.name} onto your uploaded template profile.
                  </span>
                </div>
              )}
            </div>

            {/* AI Textual styling report */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-brand-gold tracking-[0.25em] uppercase block">
                  AURA PERSONAL STYLING DIRECTIVE
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                  BESPOKE ATELIER AUDIT
                </h2>
                <div className="h-[1px] bg-white/5 pt-1" />
              </div>

              {/* Section 1: Personal Analysis */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-white/40 tracking-[0.2em] uppercase">
                  01 // SILHOUETTE COMPLEMENT
                </h4>
                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {tryonResult.stylingReport.personalAnalysis}
                </p>
              </div>

              {/* Section 2: Color Harmony */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-white/40 tracking-[0.2em] uppercase">
                  02 // CHROMATIC HARMONY
                </h4>
                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {tryonResult.stylingReport.colorHarmony}
                </p>
              </div>

              {/* Section 3: Fit Sizing */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-white/40 tracking-[0.2em] uppercase">
                  03 // RECOMMENDED MEASUREMENT & SIZE
                </h4>
                <div className="bg-[#090909] border border-white/5 p-4 flex justify-between items-center">
                  <p className="text-xs text-white/70 font-light">
                    {tryonResult.stylingReport.fitSizing}
                  </p>
                  <span className="px-3 py-1 bg-brand-gold text-black text-[10px] font-mono font-bold tracking-widest">
                    SIZE M
                  </span>
                </div>
              </div>

              {/* Section 4: Style Architecture */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-white/40 tracking-[0.2em] uppercase">
                  04 // TEXTURE & LAYERING RECOMMENDATION
                </h4>
                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {tryonResult.stylingReport.styleArchitecture}
                </p>
              </div>

              {/* Section 5: Suggested Pieces */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                <h4 className="text-xs font-mono text-brand-gold tracking-[0.2em] uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  COMPLETE THE OUTFIT (RECOMMENDED ATELIER ADDITIONS)
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tryonResult.stylingReport.suggestedOutfit.map((piece, index) => (
                    <div 
                      key={index}
                      className="p-3.5 bg-white/[0.01] border border-white/5 flex items-center justify-between text-xs group"
                    >
                      <span className="text-white/60 font-light group-hover:text-white transition-colors">
                        {piece}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-brand-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
