import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  User, ShoppingBag, LogOut, Clock, CheckCircle, 
  Package, ChevronRight, Loader2, Shield, Mail
} from 'lucide-react';

export default function Account() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (user) {
      fetchUserOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchUserOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const res = await axios.get('http://localhost:5000/api/payment/history', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      console.log('📦 Orders received:', res.data);
      
      const ordersData = Array.isArray(res.data) ? res.data : (res.data.data || res.data.orders || []);
      
      setOrders(ordersData);
      console.log(`✅ Loaded ${ordersData.length} orders`);
      
    } catch (err) {
      console.error("Failed to load order history:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user && !loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <User size={80} className="mx-auto text-zinc-700 mb-6" />
          <h1 className="text-3xl font-black mb-4 text-white">Please Login</h1>
          <p className="text-zinc-500 mb-8">You need to be logged in to view your account.</p>
          <div className="flex gap-4 justify-center">
            <Link 
              to="/login"
              className="bg-amber-500 text-black px-8 py-4 rounded-full font-bold hover:bg-amber-400 transition"
            >
              Login
            </Link>
            <Link 
              to="/register"
              className="bg-white/10 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition border border-white/20"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-12">
          <div className="flex items-center gap-6 mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-rose-600 rounded-full flex items-center justify-center">
              <User size={40} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tight">{user.name}</h1>
              <p className="text-zinc-500 mt-1 flex items-center gap-2">
                <Mail size={14} /> {user.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Shield size={14} className="text-emerald-500" />
            <span className="text-emerald-500 font-bold uppercase tracking-widest">Premium Tier</span>
          </div>
        </div>

        <div className="flex gap-4 mb-12 border-b border-white/10 pb-6">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest transition ${
              activeTab === 'profile'
                ? 'bg-amber-500 text-black'
                : 'bg-white/5 text-zinc-400 hover:bg-white/10'
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-widest transition ${
              activeTab === 'orders'
                ? 'bg-amber-500 text-black'
                : 'bg-white/5 text-zinc-400 hover:bg-white/10'
            }`}
          >
            Order History
          </button>
        </div>

        {activeTab === 'profile' && (
          <div className="space-y-8">
            <div className="bg-zinc-900/50 rounded-3xl border border-white/10 p-8">
              <h2 className="text-2xl font-bold mb-6">Account Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-zinc-500 text-sm mb-1">Name</p>
                  <p className="font-medium text-lg">{user.name}</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-sm mb-1">Email</p>
                  <p className="font-medium text-lg">{user.email}</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-sm mb-1">Member Since</p>
                  <p className="font-medium text-lg">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-zinc-500 text-sm mb-1">Account Status</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-emerald-500 font-bold">Active</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-6 py-4 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 rounded-xl transition font-bold"
            >
              <LogOut size={20} />
              Terminate Session
            </button>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-3xl font-black mb-8 uppercase tracking-tight">Order History</h2>

            {orders.length === 0 ? (
              <div className="bg-zinc-900/50 rounded-3xl border border-white/10 p-20 text-center">
                <Package size={80} className="mx-auto text-zinc-700 mb-6" />
                <p className="text-zinc-500 text-xl mb-6">No orders yet</p>
                <button
                  onClick={() => navigate('/shop')}
                  className="bg-amber-500 text-black px-8 py-4 rounded-full font-bold hover:bg-amber-400 transition"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div
                    key={order._id}
                    className="group bg-zinc-900/50 rounded-3xl border border-white/10 p-8 hover:border-amber-500/50 transition cursor-pointer"
                    onClick={() => navigate('/orders')}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition">
                          <ShoppingBag size={24} />
                        </div>
                        <div>
                          <p className="text-zinc-500 text-sm mb-1">Order ID</p>
                          <p className="font-mono font-bold text-lg">
                            #{(order._id || order.orderId)?.slice(-8).toUpperCase()}
                          </p>
                        </div>
                      </div>
                      <div className={`px-6 py-2 rounded-full text-sm font-bold ${
                        order.paymentStatus === 'paid' 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {order.paymentStatus === 'paid' ? (
                          <><CheckCircle size={16} className="inline mr-2" /> PAID</>
                        ) : (
                          <><Clock size={16} className="inline mr-2" /> PENDING</>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <div>
                        <p className="text-zinc-500 text-sm mb-1">Total Amount</p>
                        <p className="text-2xl font-black text-amber-500">
                          ₦{(order.totalAmount || order.totalPrice || 0).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-zinc-500 text-sm mb-1">Status</p>
                        <p className="font-medium capitalize text-white">
                          {order.status || 'Processing'}
                        </p>
                      </div>
                      <div>
                        <p className="text-zinc-500 text-sm mb-1">Date</p>
                        <p className="font-medium text-white">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {order.items && order.items.length > 0 && (
                      <div className="border-t border-white/10 pt-6">
                        <p className="text-zinc-500 text-sm mb-4">Items ({order.items.length})</p>
                        <div className="space-y-2">
                          {order.items.slice(0, 3).map((item, i) => (
                            <div key={i} className="flex justify-between text-sm">
                              <span className="text-zinc-400">
                                {item.name} x {item.quantity}
                              </span>
                              <span className="text-white font-medium">
                                ₦{((item.price || 0) * (item.quantity || 1)).toLocaleString()}
                              </span>
                            </div>
                          ))}
                          {order.items.length > 3 && (
                            <p className="text-xs text-zinc-600 italic">
                              +{order.items.length - 3} more items
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="mt-6 pt-6 border-t border-white/10 flex justify-end">
                      <button className="flex items-center gap-2 text-amber-500 hover:text-amber-400 font-bold text-sm uppercase tracking-widest transition group-hover:gap-4">
                        View Details <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}