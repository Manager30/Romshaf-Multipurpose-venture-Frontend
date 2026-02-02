import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, Download, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';
import confetti from 'canvas-confetti';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [verifying, setVerifying] = useState(true);
  const [status, setStatus] = useState('verifying');
  
  const reference = searchParams.get('reference');
  const [orderDate] = useState(new Date().toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric'
  }));

  const fireConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f59e0b', '#ffffff', '#fbbf24']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f59e0b', '#ffffff', '#fbbf24']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  useEffect(() => {
    const verifyPayment = async () => {
      if (!reference) {
        console.error('❌ No payment reference found in URL');
        setStatus('error');
        setVerifying(false);
        return;
      }

      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          console.error('❌ No auth token found');
          setStatus('error');
          setVerifying(false);
          return;
        }

        console.log('🔍 Verifying payment with reference:', reference);
        console.log('📡 API URL:', API_URL);

        const response = await axios.get(
          `${API_URL}/api/payment/verify/${reference}`,
          { 
            headers: { 
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            } 
          }
        );

        console.log('✅ Verification response:', response.data);

        if (response.data.success || response.data.status === 'success') {
          setStatus('success');
          localStorage.removeItem('cart');
          fireConfetti(); 
        } else {
          console.error('❌ Verification failed:', response.data);
          setStatus('error');
        }
      } catch (err) {
        console.error('❌ Verification error:', err);
        console.error('❌ Error response:', err.response?.data);
        setStatus('error');
      } finally {
        setTimeout(() => setVerifying(false), 1500);
      }
    };

    verifyPayment();
  }, [reference]);

  if (verifying) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-white">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-amber-500 animate-spin" />
          <div className="absolute inset-0 blur-xl bg-amber-500/20 animate-pulse" />
        </div>
        <p className="mt-8 text-xl font-black uppercase tracking-[0.3em] animate-pulse">
          Securing your manifest...
        </p>
        <p className="mt-2 text-zinc-500 text-[10px] uppercase tracking-widest italic text-center px-4">
          Writing transaction to sanctuary stars
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 pt-24">
      <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000 ${
        status === 'success' ? 'bg-emerald-500/10' : 'bg-red-500/10'
      }`} />
      
      <div className="relative w-full max-w-2xl bg-zinc-900/40 backdrop-blur-2xl border border-white/5 rounded-[40px] p-8 md:p-12 shadow-2xl animate-in fade-in zoom-in duration-700">
        
        {status === 'success' ? (
          <>
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                <CheckCircle className="w-10 h-10 text-emerald-400" />
              </div>
              <h1 className="text-4xl font-black text-white uppercase tracking-[0.2em] mb-2">
                Artifact Secured
              </h1>
              <p className="text-zinc-500 font-medium tracking-widest text-xs uppercase">
                Payment verified. Your luxury selection is prepared for transit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-white/5">
              <div className="space-y-1">
                <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Order Reference</p>
                <p className="text-white font-mono text-sm tracking-tighter uppercase">{reference}</p>
              </div>
              <div className="space-y-1 md:text-right">
                <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Date of Acquisition</p>
                <p className="text-white font-bold text-sm uppercase">{orderDate}</p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-white/5 rounded-3xl border border-white/5 flex items-start gap-5 text-left">
              <div className="p-3 bg-amber-500/10 rounded-2xl">
                <Package className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-1 uppercase tracking-wider">Celestial Dispatch</h4>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Our curators are preparing your artifacts. You will receive a whisper (email) once the package leaves the sanctuary.
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
              <Link to="/orders" className="w-full py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-2 hover:bg-amber-500 transition-colors duration-500">
                Track Manifest <Package className="w-4 h-4" />
              </Link>
              <button onClick={() => window.print()} className="w-full py-4 bg-transparent border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
                Download Receipt <Download className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
                <AlertCircle className="w-10 h-10 text-red-400" />
              </div>
              <h1 className="text-3xl font-black text-white uppercase tracking-[0.2em] mb-4">
                Sync Interrupted
              </h1>
              <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                We couldn't verify this transaction automatically. <br />
                Please contact support with your reference: <br />
                <span className="text-white font-mono mt-2 block tracking-tighter">{reference || 'No Reference Found'}</span>
              </p>
              <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">Payment Likely Successful</p>
                <p className="text-zinc-400 text-xs">
                  Your payment was processed by Paystack. Check your orders page or contact support.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link to="/orders" className="w-full py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-2 hover:bg-amber-500 transition-colors">
                  View My Orders <Package className="w-4 h-4" />
                </Link>
                <Link to="/checkout" className="w-full py-4 bg-transparent border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
                  Retry Checkout <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </>
        )}

        <div className="mt-12 text-center">
          <Link to="/" className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em] hover:text-white transition-colors">
            Return to Sanctuary
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
