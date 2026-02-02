import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, ArrowLeft, CreditCard, Truck, Lock } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    phone: ''
  });

  useEffect(() => {
    if (user && user.email) {
      setFormData(prev => ({ ...prev, email: user.email }));
    }
  }, [user]);

  const tax = Math.round(cartTotal * 0.02); 
  const shipping = 500; 
  const grandTotal = cartTotal + tax + shipping;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.firstName || !formData.lastName || !formData.address || !formData.city || !formData.phone) {
      setError('Please fill in all fields.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const orderPayload = {
        orderId: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`, 
        items: cart.map(item => ({
          productId: item.id || item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: grandTotal,
        deliveryAddress: `${formData.address}, ${formData.city}`,
        customerName: `${formData.firstName} ${formData.lastName}`,
        customerEmail: formData.email,
        phone: formData.phone,
        status: 'pending',
        paymentStatus: 'pending'
      };

      console.log('🛒 Creating order...', orderPayload);
      console.log('📡 API URL:', API_URL);

      const orderResponse = await axios.post(`${API_URL}/api/orders/create`, orderPayload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const orderId = orderResponse.data.order._id;
      console.log('✅ Order created:', orderId);

      const paymentPayload = {
        email: formData.email,
        amount: grandTotal,
        orderId: orderId
      };

      console.log('💳 Initializing payment...', paymentPayload);

      const paymentResponse = await axios.post(`${API_URL}/api/payment/initialize`, paymentPayload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log('💰 Payment response:', paymentResponse.data);

      if (paymentResponse.data.status === 'success' && paymentResponse.data.data.authorization_url) {
        console.log('✅ Redirecting to Paystack...');
        console.log('🔗 Payment URL:', paymentResponse.data.data.authorization_url);
        
        clearCart(); 
        
        // Force redirect
        window.location.href = paymentResponse.data.data.authorization_url;
      } else {
        throw new Error("Payment initialization failed");
      }

    } catch (err) {
      console.error('❌ Checkout Error:', err);
      console.error('❌ Error response:', err.response?.data);
      setError(err.response?.data?.message || 'Transaction failed. Please try again.');
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-500 italic mb-6">Your cart is empty.</p>
          <Link to="/shop" className="text-amber-500 font-black uppercase tracking-widest underline">Return to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <Link to="/cart" className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-12 text-[10px] font-black uppercase tracking-[0.3em]">
          <ArrowLeft size={14} /> Back to Cart
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-7">
            {error && (
              <div className="mb-6 bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-400 text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handlePlaceOrder} className="space-y-12">
              
              <section>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/50 flex items-center justify-center text-amber-500 font-bold text-xs">1</div>
                  <h2 className="text-2xl font-bold tracking-tight uppercase text-zinc-100">Contact Info</h2>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  <input required type="email" name="email" value={formData.email} placeholder="Email Address" className="w-full bg-zinc-900/50 border border-white/10 rounded-xl p-5 focus:outline-none focus:border-amber-500 transition-all text-white" onChange={handleInputChange} />
                  <input required type="tel" name="phone" value={formData.phone} placeholder="Phone Number" className="w-full bg-zinc-900/50 border border-white/10 rounded-xl p-5 focus:outline-none focus:border-amber-500 transition-all text-white" onChange={handleInputChange} />
                </div>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/50 flex items-center justify-center text-amber-500 font-bold text-xs">2</div>
                  <h2 className="text-2xl font-bold tracking-tight uppercase text-zinc-100">Delivery Address</h2>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <input required name="firstName" value={formData.firstName} placeholder="First Name" className="bg-zinc-900/50 border border-white/10 rounded-xl p-5 focus:outline-none focus:border-amber-500 transition-all text-white" onChange={handleInputChange} />
                  <input required name="lastName" value={formData.lastName} placeholder="Last Name" className="bg-zinc-900/50 border border-white/10 rounded-xl p-5 focus:outline-none focus:border-amber-500 transition-all text-white" onChange={handleInputChange} />
                  <input required name="address" value={formData.address} placeholder="Street Address" className="col-span-2 bg-zinc-900/50 border border-white/10 rounded-xl p-5 focus:outline-none focus:border-amber-500 transition-all text-white" onChange={handleInputChange} />
                  <input required name="city" value={formData.city} placeholder="City / State" className="col-span-2 bg-zinc-900/50 border border-white/10 rounded-xl p-5 focus:outline-none focus:border-amber-500 transition-all text-white" onChange={handleInputChange} />
                </div>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/50 flex items-center justify-center text-amber-500 font-bold text-xs">3</div>
                  <h2 className="text-2xl font-bold tracking-tight uppercase text-zinc-100">Payment Method</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative border-2 border-amber-500 bg-amber-500/5 p-6 rounded-2xl flex items-center gap-4 cursor-pointer">
                    <CreditCard className="text-amber-500" />
                    <span className="font-bold text-sm uppercase tracking-widest">Paystack</span>
                    <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-amber-500 border-4 border-black"></div>
                  </div>
                  <div className="border border-white/10 bg-zinc-900/50 p-6 rounded-2xl flex items-center gap-4 opacity-50 cursor-not-allowed">
                    <Truck className="text-zinc-500" />
                    <span className="font-bold text-sm uppercase tracking-widest">Cash on Delivery</span>
                  </div>
                </div>
              </section>

              <button type="submit" disabled={loading} className="w-full bg-white text-black font-black uppercase tracking-[0.3em] py-6 rounded-full hover:bg-amber-500 transition-all duration-500 flex items-center justify-center gap-4 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? 'Processing...' : `Pay ₦${grandTotal.toLocaleString()}`}
                {!loading && <ShieldCheck size={20} />}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-zinc-900/80 rounded-3xl border border-white/10 p-10 sticky top-32 backdrop-blur-3xl">
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-amber-500 mb-8 text-center">Order Summary</h2>
              
              <div className="max-h-[300px] overflow-y-auto pr-2 mb-8 space-y-6">
                {cart.map((item) => (
                  <div key={item.id || item._id} className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-zinc-800 overflow-hidden border border-white/5">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white uppercase">{item.name}</p>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-mono font-bold text-zinc-400">₦{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-8 border-t border-white/5 mb-8">
                <div className="flex justify-between text-zinc-400 text-sm">
                  <span>Subtotal</span>
                  <span className="text-white">₦{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400 text-sm">
                  <span>Shipping</span>
                  <span className="text-white">₦{shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400 text-sm">
                  <span>Tax (2%)</span>
                  <span className="text-white">₦{tax.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <p className="text-xs font-black uppercase text-zinc-500">Total</p>
                <p className="text-4xl font-black text-amber-500 font-mono">₦{grandTotal.toLocaleString()}</p>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-start gap-3">
                <Lock size={16} className="text-zinc-500 mt-1" />
                <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-[0.1em] leading-relaxed">
                  Secure payment. All transactions encrypted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}