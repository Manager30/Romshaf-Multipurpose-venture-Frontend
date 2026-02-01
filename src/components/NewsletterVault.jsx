import React, { useState, useEffect } from 'react';
import { X, Mail, ShieldCheck, ArrowRight } from 'lucide-react';

export default function NewsletterVault() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      
      if (scrollPercent > 0.8 && !hasDismissed && !isVisible) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasDismissed, isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    setHasDismissed(true); 
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center px-6">
      {/* Dark Blur Overlay */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-700"
        onClick={handleDismiss}
      />

      {/* The Vault Card */}
      <div className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        
        {/* Top Glow Decor */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        <button 
          onClick={handleDismiss}
          className="absolute top-6 right-6 p-2 text-slate-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-10 pt-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-400/10 border border-amber-400/20 mb-8 animate-bounce">
            <ShieldCheck className="text-amber-400" size={40} />
          </div>

          <h2 className="text-3xl font-black text-white tracking-tighter mb-4 italic uppercase">
            Unlock the <span className="text-amber-400">Elite</span> Vault
          </h2>
          
          <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8 max-w-[280px] mx-auto">
            Join the inner circle for early access to limited rituals, private drops, and 10% off your first acquisition.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); handleDismiss(); }} className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-400 transition-colors" size={18} />
              <input 
                type="email" 
                required
                placeholder="Enter your email address"
                className="w-full h-16 bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 text-white text-sm font-bold focus:outline-none focus:border-amber-400/50 focus:ring-4 focus:ring-amber-400/5 transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button className="w-full h-16 bg-white text-slate-950 font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-amber-400 transition-all active:scale-[0.98]">
              GRANT ME ACCESS <ArrowRight size={20} />
            </button>
          </form>

          <p className="mt-6 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            Privacy is our priority. No spam. Only excellence.
          </p>
        </div>
      </div>
    </div>
  );
}