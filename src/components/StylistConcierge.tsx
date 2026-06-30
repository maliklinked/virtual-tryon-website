import { MessageSquare, X, Send, Sparkles, User, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { ChatMessage, LUXURY_CATALOG } from '../types';

interface StylistConciergeProps {
  selectedGarmentId: string | null;
}

export default function StylistConcierge({ selectedGarmentId }: StylistConciergeProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputText, setInputText] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Salutations from the Atelier. I am your Lead AI Styling Director. I can advise you on suiting structures, textile sourcing, custom sizing fits, or layering strategies. How may I assist you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Handle preset suggestions
  const presetSuggestions = [
    { text: "How should I layer the Technical Utility Overshirt?", prompt: "How should I layer the Technical Utility Overshirt? What other items complement it?" },
    { text: "What size Alabaster Turtleneck fits a 180cm/76kg build?", prompt: "I am 180cm tall and weigh 76kg. What size of the Cashmere Turtleneck do you suggest for a fitted look?" },
    { text: "Is the double-breasted suit suitable for summer gala events?", prompt: "Can I wear the Atelier Double-Breasted Wool Suit in warm summer climates or is it strictly winter wool?" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    const activeGarment = LUXURY_CATALOG.find(g => g.id === selectedGarmentId) || null;

    try {
      const response = await fetch('/api/fashion-expert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          selectedGarment: activeGarment
        })
      });

      if (!response.ok) throw new Error('API failed.');

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: data.text || "I apologize, my communication with the tailoring room was briefly disrupted. Please allow me to clarify.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: "My apologies. Our styling ledger is temporarily updating. Please ask me again shortly.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div id="ai-concierge-widget" className="fixed bottom-6 right-6 z-40">
      
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-white text-black hover:bg-brand-gold rounded-full flex items-center justify-center shadow-2xl hover:shadow-brand-gold/15 transition-all duration-300 focus:outline-none border border-white/10 cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </motion.button>

      {/* Expanded Messaging Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[340px] sm:w-[380px] h-[520px] bg-[#0c0c0c] border border-white/5 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4.5 bg-[#050505] border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-ping" />
                <div>
                  <h4 className="text-xs tracking-[0.25em] text-white font-mono uppercase">ATELIER CONCIERGE</h4>
                  <p className="text-[9px] text-white/45 font-light">Lead AI Styling Director // ONLINE</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/40 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {/* Avatar bubble */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center border text-[9px] flex-shrink-0 ${
                    msg.sender === 'user' 
                      ? 'border-white/10 bg-white/5 text-white/80' 
                      : 'border-brand-gold/20 bg-brand-gold/5 text-brand-gold'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                  </div>

                  {/* Message body */}
                  <div className="space-y-1 max-w-[78%]">
                    <div className={`p-3 text-[11px] leading-relaxed rounded-none font-light border ${
                      msg.sender === 'user'
                        ? 'bg-white/5 border-white/5 text-white/90'
                        : 'bg-[#080808] border-brand-gold/10 text-white/80'
                    }`}>
                      {msg.text}
                    </div>
                    <p className={`text-[8px] font-mono text-white/30 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full border border-brand-gold/20 bg-brand-gold/5 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-brand-gold animate-spin" style={{ animationDuration: '3s' }} />
                  </div>
                  <div className="p-3 bg-[#080808] border border-brand-gold/10 text-[10px] text-brand-gold/70 font-mono tracking-widest animate-pulse">
                    TYPING ANALYSIS...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions Shelf */}
            {messages.length === 1 && !isTyping && (
              <div className="p-3 border-t border-white/5 bg-white/[0.01] space-y-2">
                <div className="flex items-center gap-1 text-[8px] font-mono tracking-widest text-white/30 uppercase">
                  <HelpCircle className="w-3 h-3" /> SUGGESTED INQUIRIES
                </div>
                <div className="flex flex-col gap-1.5">
                  {presetSuggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(s.prompt)}
                      className="w-full text-left p-2 bg-[#050505] hover:bg-white/[0.02] border border-white/5 hover:border-brand-gold/20 text-[10px] text-white/50 hover:text-white transition-all duration-300 focus:outline-none cursor-pointer truncate"
                    >
                      {s.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Footer */}
            <div className="p-3 bg-[#050505] border-t border-white/5 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
                placeholder="Ask about suiting, drapes, fabrics..."
                className="flex-1 bg-[#0c0c0c] border border-white/5 focus:border-brand-gold/30 text-xs p-3 focus:outline-none transition-colors text-white rounded-none"
              />
              <button
                onClick={() => handleSendMessage(inputText)}
                className="p-3 bg-white hover:bg-brand-gold text-black transition-colors duration-300 focus:outline-none cursor-pointer flex items-center justify-center rounded-none border border-white"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
