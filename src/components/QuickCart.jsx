import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, Plus, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function QuickCart({ isOpen, onClose }) {
  // Destructure with fallbacks to prevent "undefined" errors
  const context = useCart();
  
  // Checking common variable names to be safe
  const cartItems = context.cartItems || context.cart || [];
  const removeFromCart = context.removeFromCart || (() => {});
  const cartTotal = context.cartTotal || context.total || 0;
  const updateQuantity = context.updateQuantity || (() => {});

  // Upsell items for the "Complete the Look" section
  const upsells = [
    { id: 'acc1', name: "Silk Pocket Square", price: 1500000, img: "https://images.unsplash.com/photo-1589756823215-634c23c205ad?auto=format&fit=crop&q=80&w=150" },
    { id: 'acc2', name: "Premium Cufflinks", price: 2500000, img: "https://images.unsplash.com/photo-1614612852223-eb3e96195543?auto=format&fit=crop&q=80&w=150" }
  ];

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#020617]/95 backdrop-blur-2xl z-[200] border-l border-white/10 shadow-[-20px_0_80px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out transform ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <h2 className="text-xl font-black text-white tracking-widest uppercase italic">Your Bag</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-slate-400 transition-all">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 h-[calc(100vh-320px)] custom-scrollbar">
          {cartItems.length === 0 ? (
            <div className="py-20 text-center">
              <ShoppingBag size={48} className="mx-auto text-slate-800 mb-4 opacity-50" />
              <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">The vault is empty</p>
              <button onClick={onClose} className="mt-4 text-amber-400 text-xs font-black uppercase underline underline-offset-4">Continue Ritual</button>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 group animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="w-20 h-24 bg-white/5 rounded-xl overflow-hidden border border-white/10">
                    <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start text-white">
                        <h3 className="text-xs font-black uppercase tracking-tight w-4/5">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="text-slate-600 hover:text-rose-500 transition-colors">
                          <Trash2 size={14}/>
                        </button>
                      </div>
                      <p className="text-amber-400 font-black text-sm mt-1">₦{(item.price / 100).toLocaleString()}</p>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-3 bg-white/5 w-fit rounded-lg border border-white/10 px-2 py-1">
                      <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="text-slate-400 hover:text-white px-2">-</button>
                      <span className="text-xs font-bold text-white min-w-[12px] text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-slate-400 hover:text-white px-2">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-8 border-t border-white/5">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Complete the Look</h4>
            <div className="space-y-3">
              {upsells.map(acc => (
                <div key={acc.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-amber-400/30 transition-all group">
                  <div className="flex items-center gap-3">
                    <img src={acc.img} className="w-12 h-12 rounded-lg object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
                    <div>
                      <p className="text-xs font-bold text-white">{acc.name}</p>
                      <p className="text-[10px] text-amber-400 font-black">₦{(acc.price / 100).toLocaleString()}</p>
                    </div>
                  </div>
                  <button className="p-2 bg-white/5 hover:bg-amber-400 hover:text-slate-950 rounded-full transition-all">
                    <Plus size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 bg-slate-950/80 backdrop-blur-xl border-t border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.4)]">
          <div className="flex justify-between items-end mb-6 px-2">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Bag Total</span>
            <span className="text-3xl font-black text-white tracking-tighter">₦{(cartTotal / 100).toLocaleString()}</span>
          </div>
          <Link 
            to="/checkout"
            onClick={onClose}
            className="w-full py-5 bg-gradient-to-r from-amber-400 via-rose-300 to-purple-400 text-slate-950 font-black rounded-2xl flex items-center justify-center gap-2 hover:brightness-110 transition-all hover:shadow-[0_0_20px_rgba(251,191,36,0.3)]"
          >
            PROCEED TO CHECKOUT <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </>
  );
}