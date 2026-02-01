import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const [updatingItem, setUpdatingItem] = useState(null);
  const navigate = useNavigate();

  const handleUpdateQuantity = (productId, newQuantity) => {
    setUpdatingItem(productId);
    updateQuantity(productId, newQuantity);
    setTimeout(() => setUpdatingItem(null), 300);
  };

  const handleRemoveItem = (productId) => {
    setUpdatingItem(productId);
    removeFromCart(productId);
    setTimeout(() => setUpdatingItem(null), 300);
  };

  const handleCheckout = () => {
    if (!cart?.length) return;
    navigate('/checkout');
  };

  const isEmpty = !cart || cart.length === 0;
  
  const subtotal = cart?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;
  const tax = Math.round(subtotal * 0.02);
  const shipping = 500;
  const total = subtotal + tax + shipping;

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-6">
          <div>
            <Link to="/shop" className="group flex items-center gap-2 text-zinc-500 hover:text-amber-500 transition-colors mb-4 text-xs font-black uppercase tracking-widest">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Archive
            </Link>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
              Your Cart<span className="text-amber-500">.</span>
            </h1>
          </div>
          {!isEmpty && (
             <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-2xl flex items-center gap-3">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Secure Checkout Active</span>
             </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-8">
            {isEmpty ? (
              <div className="bg-zinc-900/30 rounded-3xl border border-white/5 p-20 text-center">
                <div className="inline-flex p-8 rounded-full bg-white/5 mb-8">
                  <ShoppingBag size={48} className="text-zinc-700" />
                </div>
                <p className="text-2xl font-serif italic text-zinc-500 mb-10">Your collection is currently empty.</p>
                <Link to="/shop" className="bg-white text-black text-xs font-black uppercase tracking-widest px-12 py-5 rounded-full hover:bg-amber-500 transition-all">
                  Browse Collection
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item) => {
                  const itemId = String(item.id || item._id);
                  return (
                    <div 
                      key={itemId}
                      className={`relative bg-zinc-900/40 rounded-3xl border border-white/10 p-6 transition-all duration-500 hover:border-amber-500/30 ${updatingItem === itemId ? 'opacity-50 grayscale' : ''}`}
                    >
                      <div className="flex flex-col md:flex-row gap-8 items-center">
                        
                        <div className="w-full md:w-32 aspect-square rounded-2xl bg-zinc-800 overflow-hidden border border-white/5">
                          <img 
                            src={item.image || 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=200'} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 text-center md:text-left">
                          <p className="text-amber-500 text-[9px] font-black uppercase tracking-[0.3em] mb-1">
                            {item.category || 'Premium Selection'}
                          </p>
                          <h3 className="text-2xl font-bold tracking-tight text-white mb-1">{item.name}</h3>
                          <p className="text-xl font-mono font-black text-zinc-400">
                             ₦{(item.price).toLocaleString()} each
                          </p>
                        </div>

                        <div className="flex items-center gap-6 bg-black/40 border border-white/10 rounded-full px-4 py-2">
                          <button
                            onClick={() => handleUpdateQuantity(itemId, item.quantity - 1)}
                            className="text-zinc-500 hover:text-white transition-colors"
                            disabled={updatingItem === itemId}
                          >
                            <Minus size={18} />
                          </button>
                          <span className="text-lg font-black min-w-[20px] text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(itemId, item.quantity + 1)}
                            className="text-zinc-500 hover:text-white transition-colors"
                            disabled={updatingItem === itemId}
                          >
                            <Plus size={18} />
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemoveItem(itemId)}
                          className="p-4 text-zinc-600 hover:text-red-500 transition-colors"
                          disabled={updatingItem === itemId}
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {!isEmpty && (
            <div className="lg:col-span-4">
              <div className="bg-zinc-900/80 rounded-3xl border border-white/10 p-10 sticky top-32 backdrop-blur-xl">
                <h2 className="text-sm font-black uppercase tracking-[0.4em] text-amber-500 mb-10">Order Summary</h2>

                <div className="space-y-6 mb-10 pb-10 border-b border-white/5 text-zinc-400">
                  <div className="flex justify-between font-medium">
                    <span>Subtotal</span>
                    <span className="text-white">₦{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Tax (2%)</span>
                    <span className="text-white">₦{tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Delivery</span>
                    <span className="text-white">₦{shipping.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between text-3xl font-black text-white mb-10">
                  <span className="tracking-tighter uppercase">Total</span>
                  <span className="text-amber-500 font-mono tracking-tighter">₦{total.toLocaleString()}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-white text-black font-black uppercase tracking-[0.2em] py-6 rounded-full hover:bg-amber-500 transition-all duration-500 shadow-2xl hover:shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-3 mb-6"
                >
                  <ShieldCheck size={20} />
                  Complete Purchase
                </button>

                <p className="text-center text-[9px] text-zinc-600 uppercase tracking-widest font-bold">
                  Flat ₦500 Shipping on All Orders
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}