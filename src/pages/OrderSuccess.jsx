import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, ShieldCheck, Printer, ArrowRight } from 'lucide-react';

export default function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderData] = React.useState(() => {
    const state = location.state;
    const orderId = state?.orderId;
    
    if (orderId) {
      const orders = JSON.parse(localStorage.getItem('user-orders')) || [];
      const order = orders.find(o => o.id === orderId);
      if (order) return order;
    }

    const orders = JSON.parse(localStorage.getItem('user-orders')) || [];
    if (orders.length > 0) {
      return orders[orders.length - 1];
    }
    return null;
  });

  useEffect(() => {
    if (!orderData) {
      setTimeout(() => navigate('/shop'), 5000);
    }
  }, [orderData, navigate]);

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6 pt-20">
      <div className="max-w-2xl w-full text-center">
        <div className="relative inline-block mb-10">
          <div className="absolute inset-0 bg-amber-500 blur-2xl opacity-20 animate-pulse"></div>
          <div className="relative w-24 h-24 rounded-full border-2 border-amber-500 flex items-center justify-center text-amber-500 bg-black">
            <Check size={48} strokeWidth={3} />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase mb-4">
          Acquisition <span className="text-amber-500">Confirmed</span>
        </h1>
        <p className="text-zinc-500 font-serif italic text-lg mb-12">
          Your selections have been secured in our vault and are being prepared for transit.
        </p>

        <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 mb-12 backdrop-blur-sm">
          <div className="grid grid-cols-2 gap-8 text-left">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-2">Order Reference</p>
              <p className="text-white font-mono font-bold tracking-widest">{orderData?.id || 'Loading...'}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-2">Status</p>
              <p className="text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck size={14} /> {orderData?.paymentStatus === 'Paid' ? 'Paid' : 'Processing'}
              </p>
            </div>
            {orderData && (
              <>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-2">Total Amount</p>
                  <p className="text-amber-400 font-bold text-lg">₦{(orderData.totalAmount || 0).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-2">Items</p>
                  <p className="text-white font-bold">{orderData.items?.length || 0} Item(s)</p>
                </div>
              </>
            )}
          </div>
          <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">A confirmation email has been dispatched.</p>
            <button className="text-zinc-400 hover:text-white transition-colors">
              <Printer size={18} />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/shop" className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-full hover:bg-amber-500 transition-all flex items-center justify-center gap-2">
            Continue Exploring <ArrowRight size={16} />
          </Link>
          <Link to="/account" className="px-10 py-5 bg-zinc-900 text-white font-black uppercase tracking-widest text-xs rounded-full border border-white/10 hover:border-white transition-all">
            Track Shipment
          </Link>
        </div>
      </div>
    </div>
  );
}