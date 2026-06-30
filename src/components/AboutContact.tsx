import React, { useState } from 'react';
import { Mail, MapPin, Phone, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AboutContactProps {
  section: 'about' | 'contact';
}

export default function AboutContact({ section }: AboutContactProps) {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Bespoke Fitting Inquiry', message: '' });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: 'Bespoke Fitting Inquiry', message: '' });
    }, 4000);
  };

  if (section === 'about') {
    return (
      <div id="about-view" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24 relative">
        <div className="studio-glow top-20 right-0 scale-125" />
        
        {/* Heritage Intro */}
        <div className="space-y-6 text-center max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.3em] font-mono text-brand-gold uppercase">01 // THE ANCESTRY</p>
          <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-white font-display">
            OUR SARTORIAL HERITAGE
          </h1>
          <div className="w-16 h-[1px] bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-white/50 font-light leading-relaxed">
            Founded under the guiding philosophy of structural integrity and quiet elegance, AURA Atelier began as an exclusive tailor house in Brera, Milan. Today, we preserve the precision of classical tailoring while exploring the limitless frontiers of computational fashion.
          </p>
        </div>

        {/* Narrative columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-light text-white tracking-wide">
              Hand-Constructed, <span className="italic text-brand-gold font-light">Digitally Perfected.</span>
            </h3>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Every AURA Atelier suit starts as a pristine block of Italian virgin wool, chosen for its memory and structural drape. Our generational tailors construct each canvas by hand, sewing horn buttons and pressing peak lapels to standards unchanged for over two centuries.
            </p>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              But our quest for excellence led us to integrate generative algorithms. By feeding high-fidelity computer vision models with generational cutting manuals, we can compute precise tissue-tension maps. The result is a digital Try-On experience that matches the precision of a master tailor's studio fitting.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-white/5 bg-[#121212]">
            <img 
              src="/src/assets/images/lookbook_suit_1782826676710.jpg" 
              alt="Atelier Cutting Table" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale brightness-90"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </div>

        {/* Historical timeline */}
        <div className="border-t border-white/5 pt-16 space-y-12">
          <h3 className="text-xs tracking-[0.2em] text-white/40 font-mono uppercase text-center">
            THE CHRONOLOGY OF VANGUARD TAILORING
          </h3>

          <div className="relative border-l border-white/5 pl-8 ml-4 sm:ml-12 space-y-12 max-w-3xl mx-auto">
            
            {/* Milestones */}
            <div className="relative space-y-2">
              <div className="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-brand-gold border-4 border-[#050505]" />
              <span className="text-[10px] font-mono text-brand-gold">MILAN, 2012</span>
              <h4 className="text-lg font-light text-white">The Brera Foundation</h4>
              <p className="text-xs text-white/45 font-light leading-relaxed">
                Opening of our private showroom in Milan, servicing exclusive patrons with made-to-measure virgin wool and silk double-breasted suits.
              </p>
            </div>

            <div className="relative space-y-2">
              <div className="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-white/20 border-4 border-[#050505]" />
              <span className="text-[10px] font-mono text-brand-gold">COMO, 2018</span>
              <h4 className="text-lg font-light text-white">Cru Sourcing Pact</h4>
              <p className="text-xs text-white/45 font-light leading-relaxed">
                Establishing direct agreements with luxury cashmere herders in Outer Mongolia and technical silk weavers in Como to ensure material authenticity.
              </p>
            </div>

            <div className="relative space-y-2">
              <div className="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-white/20 border-4 border-[#050505]" />
              <span className="text-[10px] font-mono text-brand-gold">ATELIER LABS, 2026</span>
              <h4 className="text-lg font-light text-white">Generative Draping Launch</h4>
              <p className="text-xs text-white/45 font-light leading-relaxed">
                The introduction of our virtual styling engine and multimodal try-on room, giving clients across the globe direct visual access to our tailored cuts.
              </p>
            </div>

          </div>
        </div>

      </div>
    );
  }

  // Contact section
  return (
    <div id="contact-view" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 relative">
      <div className="studio-glow bottom-20 left-10 scale-125" />

      {/* Intro */}
      <div className="space-y-6 text-center max-w-2xl mx-auto">
        <p className="text-[10px] tracking-[0.3em] font-mono text-brand-gold uppercase">02 // CLIENT CONCIERGE</p>
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-white font-display">
          INQUIRE AT THE ATELIER
        </h1>
        <div className="w-16 h-[1px] bg-brand-gold mx-auto" />
        <p className="text-xs sm:text-sm text-white/50 font-light leading-relaxed">
          Our global client concierge is available to handle inquiries regarding bespoke sizing fits, custom orders, or personal design consults.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        
        {/* Contact Info */}
        <div className="md:col-span-4 space-y-8">
          <div className="space-y-1">
            <h3 className="text-xs font-mono text-brand-gold tracking-[0.2em] uppercase">Milan HQ</h3>
            <p className="text-xs text-white/60 font-light">Via della Spiga, 4, 20121 Milano MI, Italy</p>
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-mono text-brand-gold tracking-[0.2em] uppercase">General Inquiries</h3>
            <p className="text-xs text-white/60 font-light">concierge@aura-atelier.com</p>
            <p className="text-xs text-white/40 font-light">+39 02 876 5432</p>
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-mono text-brand-gold tracking-[0.2em] uppercase">Atelier Operating Hours</h3>
            <p className="text-xs text-white/60 font-light">Monday – Friday: 09:00 – 18:00 CET</p>
            <p className="text-xs text-white/40 font-light">Saturday: By Appointment Only</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-8 bg-[#080808] border border-white/5 p-8 md:p-10 relative">
          
          <AnimatePresence mode="wait">
            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center mx-auto bg-brand-gold/10">
                  <Check className="w-5 h-5 text-brand-gold" />
                </div>
                <h3 className="text-lg font-light text-white">INQUIRY RECEIVED SECURELY</h3>
                <p className="text-xs text-white/40 max-w-sm mx-auto leading-relaxed">
                  Your details have been logged into the AURA Atelier private registry. Our lead personal styling director will respond within 24 business hours.
                </p>
              </motion.div>
            ) : (
              <motion.form 
                onSubmit={handleFormSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-wider text-white/40 block uppercase">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Charles Sterling"
                      className="w-full bg-[#0c0c0c] border border-white/5 focus:border-brand-gold text-white text-xs p-4 focus:outline-none transition-colors duration-300 rounded-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-wider text-white/40 block uppercase">Your Email</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g., charles@sterling.com"
                      className="w-full bg-[#0c0c0c] border border-white/5 focus:border-brand-gold text-white text-xs p-4 focus:outline-none transition-colors duration-300 rounded-none"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider text-white/40 block uppercase">Inquiry Focus</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#0c0c0c] border border-white/5 focus:border-brand-gold text-white text-xs p-4 focus:outline-none transition-colors duration-300 rounded-none"
                  >
                    <option value="Bespoke Fitting Inquiry">Bespoke Fitting Inquiry</option>
                    <option value="Custom Seasonal Order">Custom Seasonal Order</option>
                    <option value="Technical Sourcing Inquiries">Technical Sourcing Inquiries</option>
                    <option value="Virtual Styling Feedback">Virtual Styling Feedback</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider text-white/40 block uppercase">Your Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your styling requirements, tailoring needs, or boutique comments here..."
                    className="w-full bg-[#0c0c0c] border border-white/5 focus:border-brand-gold text-white text-xs p-4 focus:outline-none transition-colors duration-300 rounded-none resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4.5 bg-white text-black text-xs tracking-[0.25em] font-semibold flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-black transition-all duration-500 rounded-none cursor-pointer border border-white"
                >
                  TRANSMIT INQUIRY <ArrowRight className="w-4 h-4" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>

        </div>
      </div>

    </div>
  );
}
