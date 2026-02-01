import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminAPI, productAPI } from '../services/api';
import axios from 'axios';
import api from '../services/api';
import {
  LogOut,
  BarChart3,
  Package,
  ShoppingCart,
  MessageSquare,
  LayoutDashboard, 
  ShoppingBag,
  Plus,
  Edit2,
  Trash2,
  AlertCircle,
  CreditCard,
  Eye,
  Clock,
  CheckCircle,
  TrendingUp,
  X,
  MapPin,
  Phone,
  Mail,
  Truck,
  Search,
  ShieldCheck,
  Star
} from 'lucide-react';

const ExternalLink = ({ size = 16, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalMessages: 0,
    recentOrders: [],
    recentActivities: []
  });
  
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState(''); 
  const [isSending, setIsSending] = useState(false);

  const [transactions, setTransactions] = useState([]);
  const [transactionStats, setTransactionStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [transactionFilter, setTransactionFilter] = useState('all');

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Provisions',
    price: '',
    description: '',
    stock: '',
    image: ''
  });

  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isUpdating, setIsUpdating] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [currentTime, setCurrentTime] = useState(new Date());

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const handleClearLogs = async () => {
    const confirmPurge = window.confirm("Are you sure you want to purify the sanctuary logs? This action is permanent.");
    if (confirmPurge) {
      try {
        await api.delete('/admin/activities/clear');
        setStats(prev => ({ ...prev, recentActivities: [] }));
        console.log("✨ Sanctuary logs purified successfully");
      } catch (error) {
        console.error("Failed to purge logs:", error);
      }
    }
  };

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');

      if (!token) {
        console.error("No authorization token found in storage");
        showToast("Session expired. Please login again.", "error");
        return;
      }

      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };

      const response = await axios.get('http://localhost:5000/api/orders/admin/all', config);
      const txs = response.data?.data || response.data?.transactions || response.data || [];
      
      setTransactions(txs);

      const paid = txs.filter(t => {
        const status = (t.paymentStatus || t.status || '').toLowerCase();
        return ['paid', 'success', 'successful', 'completed'].includes(status);
      });

      const pending = txs.filter(t => {
        const status = (t.paymentStatus || t.status || '').toLowerCase();
        return status === 'pending';
      });

      const totalCount = txs.length;
      const successRate = totalCount > 0 ? Math.round((paid.length / totalCount) * 100) : 0;

      setTransactionStats({
        total: totalCount,
        paidCount: paid.length,
        pendingCount: pending.length,
        successRate: successRate,
        totalRevenue: paid.reduce((sum, t) => sum + (Number(t.totalAmount) || 0), 0),
        pendingRevenue: pending.reduce((sum, t) => sum + (Number(t.totalAmount) || 0), 0)
      });

    } catch (error) {
      const errorMsg = error.response?.data?.message || "Treasury data failed to sync";
      console.error('Treasury Sync Error:', error);
      
      if (error.response?.status === 403) {
        showToast("Access Denied: Admin privileges required", "error");
      } else {
        showToast(errorMsg, "error");
      }

      setTransactionStats({ 
        total: 0, paidCount: 0, pendingCount: 0, successRate: 0, totalRevenue: 0, pendingRevenue: 0 
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    if (activeTab === 'transactions' || activeTab === 'orders') {
      loadTransactions();
    }
  }, [activeTab]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data); 
      } catch (error) {
        console.error("Error loading dashboard:", error);
      }
    };
    fetchDashboardData();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [dashResponse, productsResponse, messagesResponse] = await Promise.all([
        adminAPI.getDashboard().catch(err => {
          console.error("Dashboard Stats Error:", err);
          return { data: { totalOrders: 0, totalRevenue: 0, recentOrders: [] } };
        }),
        productAPI.getAllProducts().catch(err => {
          console.error("Products Error:", err);
          return { data: [] };
        }),
        adminAPI.getMessages().catch(err => {
          console.error("Messages Error:", err);
          return { data: { messages: [] } };
        })
      ]);

      setStats(dashResponse.data);
      
      const productList = Array.isArray(productsResponse.data) 
        ? productsResponse.data 
        : (productsResponse.data.products || []);
      setProducts(productList);

      setMessages(messagesResponse.data.messages || []);

    } catch (error) {
      console.error('Critical Dashboard Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);

    try {
      if (!newProduct.name || !newProduct.category || !newProduct.price || !newProduct.stock) {
        setFormError('Required fields: Name, Category, Price, Stock');
        setSubmitting(false);
        return;
      }

      const payload = {
        ...newProduct,
        price: Number(newProduct.price), 
        stock: parseInt(newProduct.stock),
        taxRate: 0.02
      };

      if (editingProduct) {
        await productAPI.updateProduct(editingProduct._id, payload);
        showToast("Product Manifest Updated");
      } else {
        await productAPI.addProduct(payload);
        showToast("New Product Added to Vault");
      }

      setNewProduct({ name: '', category: 'Provisions', price: '', description: '', stock: '', image: '' });
      setEditingProduct(null);
      setShowForm(false);
      loadDashboard(); 
      
    } catch (error) {
      setFormError(error.response?.data?.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendLogisticsMessage = async (refId) => {
    if (!messageText.trim()) return;
    setIsSending(true);
    try {
      const payload = {
        text: messageText,
        refId: refId || "RMS-GENERAL",
        category: 'logistics',
        isAdmin: true,
        timestamp: new Date()
      };
      await api.post('/messages', payload);
      setMessageText('');
      showToast("Transmission Sent", "success");
      loadDashboard();
    } catch (error) {
      showToast("Transmission Failed", "error");
    } finally {
      setIsSending(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      ...product,
      price: product.price ? product.price.toString() : '', 
      stock: product.stock ? product.stock.toString() : '',
      description: product.description || '',
      image: product.image || '',
      category: product.category || 'Provisions'
    });
    setShowForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await productAPI.deleteProduct(id);
      loadDashboard();
    } catch {
      alert('Failed to delete product');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin-login');
  };

  const transactionStatsMemo = useMemo(() => {
    if (!transactionStats) return null;
    const successRate = transactionStats.total > 0
      ? Math.round((transactionStats.paidCount / transactionStats.total) * 100)
      : 0;
    return { ...transactionStats, successRate };
  }, [transactionStats]);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const uniqueCategories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return ['All', ...Array.from(cats)];
  }, [products]);

  const whisperMessages = messages.filter(m => m.category !== 'logistics');

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 text-slate-100 font-sans">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-600 flex items-center justify-center shadow-2xl shadow-amber-500/20 group hover:rotate-6 transition-transform cursor-pointer">
              <span className="font-black text-4xl text-black tracking-[-5px]">R</span>
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-[calc(-0.05em)] bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent uppercase leading-none">
                ROMSHAF
              </h1>
              <p className="text-amber-500 text-[10px] font-black tracking-[0.5em] uppercase mt-1">
                Multipurpose Venture
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8 bg-white/5 px-6 py-2 rounded-2xl border border-white/5 backdrop-blur-md">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                <span className="text-2xl font-mono font-black tracking-widest text-white">
                  {currentTime.toLocaleTimeString('en-GB', { hour12: false })}
                </span>
              </div>
              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">
                {currentTime.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} • WAT
              </span>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Admin Active</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-5 py-3 bg-rose-500/10 hover:bg-rose-500 text-rose-200 hover:text-white rounded-xl border border-rose-500/20 transition-all group shadow-lg shadow-rose-500/10"
          >
            <LogOut size={18} className="group-hover:rotate-12 transition-transform" />
            <span className="font-bold uppercase text-[10px] tracking-widest hidden lg:block">Exit Realm</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="relative mb-20 py-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full -z-10" />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="text-[10px] font-black text-amber-500 uppercase tracking-[0.8em] mb-4">Authorized Access Only</h2>
              <h1 className="text-7xl md:text-8xl font-black text-white tracking-tighter uppercase italic leading-[0.8]">
                Celestial<br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>Sanctuary</span>
              </h1>
            </div>
            <div className="text-right border-l md:border-l-0 md:border-r border-white/10 px-6">
              <p className="text-slate-400 text-sm max-w-xs font-medium leading-relaxed uppercase tracking-tighter">
                Managing artifacts and treasury for the 
                <span className="text-white block mt-1 font-black underline decoration-amber-500/50 underline-offset-4">
                  Romshaf Multipurpose Venture
                </span>
              </p>
            </div>
          </div>
        </div>

        <nav className="flex flex-wrap gap-4 mb-12 border-b border-white/10 pb-6">
          {[
            { id: 'dashboard', label: 'Overview', icon: BarChart3, color: 'amber' },
            { id: 'products', label: 'Catalogue', icon: Package, color: 'purple' },
            { id: 'orders', label: 'Orders', icon: ShoppingCart, color: 'cyan' },
            { id: 'transactions', label: 'Treasury', icon: CreditCard, color: 'emerald' },
            { id: 'messages', label: 'Whispers', icon: MessageSquare, color: 'rose' }
          ].map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setShowForm(false); }}
                className={`group flex items-center gap-3 px-7 py-4 rounded-3xl font-medium transition-all duration-300 relative ${
                  active
                    ? `bg-gradient-to-br from-${tab.color}-500 to-${tab.color}-600 shadow-xl shadow-${tab.color}-500/40 text-white`
                    : 'bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
                {active && <div className="absolute -bottom-px left-6 right-6 h-0.5 bg-white rounded-full" />}
              </button>
            );
          })}

          <Link 
            to="/admin/logistics" 
            className="group flex items-center gap-3 px-7 py-4 rounded-3xl font-medium transition-all duration-300 bg-white/5 hover:bg-amber-500 hover:text-black border border-white/10 text-slate-300 hover:shadow-xl hover:shadow-amber-500/40"
          >
            <Truck className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="uppercase tracking-widest text-[10px] font-black">Logistics Command</span>
          </Link>

          <Link 
            to="/admin/whispers" 
            className="group flex items-center gap-3 px-7 py-4 rounded-3xl font-medium transition-all duration-300 bg-white/5 hover:bg-purple-600 hover:text-white border border-white/10 text-slate-300 hover:shadow-xl hover:shadow-purple-500/40"
          >
            <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform text-purple-400 group-hover:text-white" />
            <span className="uppercase tracking-widest text-[10px] font-black">Whisper Vault</span>
          </Link>
        </nav>

        {loading && activeTab === 'dashboard' ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-14 h-14 border-4 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
            <p className="mt-8 text-slate-400 text-lg">Opening celestial gates...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && stats && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
                  {[
                    { label: "Sacred Orders", value: stats.totalOrders || 0, icon: ShoppingCart, accent: "cyan" },
                    { label: "Celestial Revenue", value: `₦${((stats.totalRevenue || 0) / 100).toLocaleString()}`, icon: TrendingUp, accent: "emerald" },
                    { label: "Artifacts", value: stats.totalProducts || 0, icon: Package, accent: "purple" },
                    { label: "Whispers", value: stats.totalMessages || 0, icon: MessageSquare, accent: "rose" }
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`group relative bg-gradient-to-br from-slate-900/70 to-slate-950/70 border border-white/10 rounded-3xl p-8 hover:border-${item.accent}-500/50 transition-all duration-500 overflow-hidden`}
                    >
                      <div className="absolute -right-20 -top-20 w-48 h-48 bg-gradient-to-br from-transparent via-white/5 to-transparent rounded-full group-hover:scale-150 transition-transform" />
                      <div className="relative flex justify-between">
                        <div>
                          <p className={`uppercase text-${item.accent}-400 text-xs font-medium tracking-widest`}>{item.label}</p>
                          <p className="text-4xl font-black mt-4 text-white">{item.value}</p>
                        </div>
                        <item.icon className={`text-${item.accent}-400/70 w-12 h-12`} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-md rounded-3xl p-8 border border-white/5 shadow-2xl">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-white font-black uppercase text-xs tracking-[0.3em]">Recent Orders</h3>
                      <button 
                        onClick={() => setActiveTab('orders')} 
                        className="text-amber-500 text-[10px] font-bold uppercase hover:underline tracking-widest"
                      >
                        View All Orders
                      </button>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-separate border-spacing-y-3">
                        <thead>
                          <tr className="text-slate-500 text-[10px] uppercase tracking-[0.2em]">
                            <th className="pb-4 pl-4">Order ID</th>
                            <th className="pb-4">Status</th>
                            <th className="pb-4">Amount</th>
                            <th className="pb-4 text-right pr-4">Date</th>
                          </tr>
                        </thead>
                        <tbody className="space-y-4">
                          {stats.recentOrders?.map((order) => (
                            <tr key={order._id} className="bg-white/5 hover:bg-white/10 transition-colors group">
                              <td className="py-4 pl-4 rounded-l-2xl font-mono text-xs text-slate-300">
                                #{order._id.slice(-6).toUpperCase()}
                              </td>
                              <td className="py-4">
                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${
                                  order.paymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                                }`}>
                                  {order.paymentStatus}
                                </span>
                              </td>
                              <td className="py-4 font-bold text-white text-sm">
                                ₦{(order.totalAmount / 100).toLocaleString()}
                              </td>
                              <td className="py-4 pr-4 text-right rounded-r-2xl text-slate-500 text-[10px]">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <Link 
                    to="/admin/logistics" 
                    className="group relative bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 p-8 rounded-[2.5rem] overflow-hidden hover:border-amber-500/50 transition-all duration-500"
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-amber-500 flex items-center justify-center rounded-2xl text-black rotate-3 group-hover:rotate-12 transition-transform duration-500">
                          <Truck size={28} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Logistics Command</h3>
                          <p className="text-[10px] text-amber-500/60 font-bold tracking-[0.2em] uppercase mt-1">Initiate Delivery Protocols</p>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <Plus size={20} />
                      </div>
                    </div>
                  </Link>

                  <div className="lg:col-span-1">
                    <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-8 border border-white/5 shadow-2xl sticky top-24">
                      <div className="flex items-center justify-between mb-8">
                        <div>
                          <h3 className="text-white font-black uppercase text-xs tracking-[0.3em] mb-1">Live Sanctuary Log</h3>
                          <p className="text-zinc-500 text-[10px] font-medium italic">Real-time pulses</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_#f59e0b]"></div>
                          <button 
                            onClick={handleClearLogs}
                            className="text-[8px] font-black text-zinc-600 hover:text-red-500 uppercase tracking-widest transition-colors"
                          >
                            Purge History
                          </button>
                        </div>
                      </div>

                      <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                        {stats.recentActivities?.length > 0 ? (
                          stats.recentActivities.map((activity, index) => (
                            <div key={activity._id || index} className="relative pl-6 border-l border-amber-500/20 pb-2">
                              <div className="absolute -left-[4.5px] top-1 h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                              <div className="flex flex-col gap-1">
                                <div className="flex items-center justify-between">
                                  <span className="text-white text-sm font-bold tracking-tight">{activity.adminName}</span>
                                  <span className="text-[9px] font-mono text-zinc-600">
                                    {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                </div>
                                <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest leading-none">
                                  {activity.action}
                                </p>
                                <p className="text-zinc-400 text-xs italic leading-relaxed line-clamp-2">
                                  "{activity.details}"
                                </p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="py-10 text-center">
                            <p className="text-zinc-600 text-xs italic tracking-widest uppercase">No pulses detected</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-10">
                {!showForm ? (
                  <button
                    onClick={() => {
                      setShowForm(true);
                      setEditingProduct(null);
                      setNewProduct({ name: '', category: 'Provisions', price: '', description: '', stock: '', image: '' });
                    }}
                    className="flex items-center gap-3 px-9 py-4 bg-gradient-to-r from-amber-500 to-rose-600 rounded-3xl font-bold text-lg shadow-2xl hover:shadow-rose-600/50 transition-all active:scale-[0.98]"
                  >
                    <Plus size={24} /> Add New Product
                  </button>
                ) : (
                  <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/90 border border-white/10 rounded-3xl p-12 backdrop-blur-xl relative overflow-hidden">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                    <h2 className="text-4xl font-black bg-gradient-to-r from-amber-300 to-rose-300 bg-clip-text text-transparent mb-10">
                      {editingProduct ? 'Edit Product' : 'Add New Product'}
                    </h2>

                    {formError && (
                      <div className="mb-8 flex gap-4 bg-red-950/60 border border-red-500/50 rounded-2xl p-6">
                        <AlertCircle className="text-red-400 mt-1" size={26} />
                        <p className="text-red-200">{formError}</p>
                      </div>
                    )}

                    <form onSubmit={handleAddProduct} className="grid md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-slate-300 font-medium mb-3">Name *</label>
                        <input
                          type="text"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-2xl px-6 py-4 focus:border-amber-400 outline-none transition"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-slate-300 font-medium mb-3">Category *</label>
                        <select
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-2xl px-6 py-4 focus:border-amber-400 outline-none transition"
                          required
                        >
                          <option value="Provisions">Provisions</option>
                          <option value="Wine">Wine</option>
                          <option value="Drinks">Drinks</option>
                          <option value="Beer">Beer</option>
                          <option value="Spirits">Spirits</option>
                          <option value="Medicine">Medicine</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-300 font-medium mb-3">Price (₦) *</label>
                        <input
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-2xl px-6 py-4 focus:border-amber-400 outline-none transition"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-slate-300 font-medium mb-3">Stock *</label>
                        <input
                          type="number"
                          value={newProduct.stock}
                          onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-2xl px-6 py-4 focus:border-amber-400 outline-none transition"
                          required
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-slate-300 font-medium mb-3">Description</label>
                        <textarea
                          value={newProduct.description}
                          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                          rows={4}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-2xl px-6 py-4 focus:border-amber-400 outline-none transition"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-slate-300 font-medium mb-3">Image URL</label>
                        <input
                          type="url"
                          value={newProduct.image}
                          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                          className="w-full bg-slate-900/60 border border-slate-700 rounded-2xl px-6 py-4 focus:border-amber-400 outline-none transition"
                        />
                      </div>

                      <div className="md:col-span-2 flex gap-6 pt-6">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="flex-1 py-5 bg-gradient-to-r from-amber-500 to-rose-600 rounded-3xl font-bold text-lg transition-all hover:shadow-2xl disabled:opacity-60"
                        >
                          {submitting ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowForm(false);
                            setEditingProduct(null);
                            setFormError('');
                          }}
                          className="flex-1 py-5 bg-slate-800/80 border border-slate-700 rounded-3xl font-medium hover:bg-slate-700 transition-all"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="relative md:col-span-2">
                      <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search catalogue..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:bg-white/20 transition"
                      />
                    </div>

                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-400 focus:bg-white/20 transition"
                    >
                      {uniqueCategories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.length === 0 ? (
                    <div className="col-span-full text-center py-16 text-slate-400 text-xl">
                      {products.length === 0 ? 'No products available yet' : 'No products match your filters'}
                    </div>
                  ) : (
                    filteredProducts.map((product) => (
                      <div
                        key={product._id}
                        className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/50 transition-all hover:shadow-2xl hover:shadow-amber-400/10"
                      >
                        <div className="relative h-48 overflow-hidden bg-white/5">
                          <img
                            src={product.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                          />
                          <div className="absolute top-3 right-3 bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                            {product.category}
                          </div>
                        </div>

                        <div className="p-5">
                          <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">{product.name}</h3>
                          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                            {product.description || 'No description available'}
                          </p>

                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-gray-400">(42)</span>
                          </div>

                          <div className="mb-4">
                            <div className="text-2xl font-bold text-amber-400">
                              ₦{Number(product.price).toLocaleString()}
                            </div>
                            <p className="text-xs text-gray-400">
                              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditProduct(product)}
                              className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg transition text-sm font-medium"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => handleDeleteProduct(product._id)}
                              className="flex-1 bg-red-900/40 hover:bg-red-800/60 text-white py-2 rounded-lg transition text-sm font-medium flex items-center justify-center gap-2"
                            >
                              <Trash2 size={16} /> Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-3xl font-bold tracking-tight text-white">Sacred Orders</h3>
                    <p className="text-slate-400 mt-1">Detailed view of all customer orders</p>
                  </div>
                  <div className="text-sm text-slate-500">Total Orders: {transactions.length}</div>
                </div>

                {loading ? (
                  <div className="text-center py-24 bg-white/[0.02] rounded-3xl border border-white/10">
                    <div className="inline-block w-12 h-12 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
                    <p className="mt-6 text-slate-500 uppercase tracking-widest text-xs font-bold">Summoning Orders...</p>
                  </div>
                ) : transactions.length > 0 ? (
                  transactions.map((order) => (
                    <div
                      key={order._id}
                      className="group bg-gradient-to-br from-slate-900/70 to-slate-950/70 border border-slate-700/40 rounded-3xl p-9 hover:border-cyan-500/50 transition-all"
                    >
                      <div className="grid md:grid-cols-12 gap-8">
                        <div className="md:col-span-4">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center">
                              <ShoppingCart className="text-cyan-400" size={28} />
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-widest text-slate-400">Order ID</p>
                              <p className="font-mono font-bold text-2xl text-white">#{order._id.slice(-6).toUpperCase()}</p>
                            </div>
                          </div>

                          <div className="mt-6">
                            <p className="text-slate-400 text-sm">Created</p>
                            <p className="font-medium text-white">
                              {new Date(order.createdAt).toLocaleDateString('en-NG', {
                                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="md:col-span-4 space-y-6">
                          <div>
                            <p className="text-slate-400 text-sm mb-1">Customer</p>
                            <p className="font-semibold text-white">{order.customerName || 'Guest'}</p>
                            <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                              <Mail size={15} /> {order.customerEmail || 'N/A'}
                            </div>
                          </div>

                          <div>
                            <p className="text-slate-400 text-sm mb-1">Payment Status</p>
                            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-medium ${
                              ['paid', 'completed'].includes((order.paymentStatus || '').toLowerCase()) ? 'bg-emerald-900/50 text-emerald-300' : 'bg-amber-900/50 text-amber-300'
                            }`}>
                              {['paid', 'completed'].includes((order.paymentStatus || '').toLowerCase()) ? <CheckCircle size={18} /> : <Clock size={18} />}
                              {order.paymentStatus || 'Pending'}
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-4">
                          <p className="text-slate-400 text-sm">Total Amount</p>
                          <p className="text-4xl font-black text-amber-400 mt-1">₦{Number(order.totalAmount || 0).toLocaleString()}</p>

                          <div className="mt-6 flex items-center gap-3 text-emerald-300 font-medium">
                            <Truck size={18} />
                            {order.status || 'Processing'}
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-8 border-t border-white/10 flex justify-end">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center gap-3 bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-3.5 rounded-3xl font-medium text-white hover:brightness-110 transition-all"
                        >
                          <Eye size={20} /> View Full Order Details
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-white/5 rounded-3xl p-20 text-center border border-white/10">
                    <ShoppingCart size={80} className="mx-auto text-slate-600 mb-6" />
                    <p className="text-2xl font-medium text-slate-400">No orders have manifested yet</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="space-y-12 animate-fade-in">
                {transactionStatsMemo ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
                    {[
                      { label: "Total Revenue", value: `₦${Number(transactionStatsMemo.totalRevenue || 0).toLocaleString()}`, accent: "emerald", icon: TrendingUp },
                      { label: "Pending Revenue", value: `₦${Number(transactionStatsMemo.pendingRevenue || 0).toLocaleString()}`, accent: "amber", icon: Clock },
                      { label: "All Transactions", value: transactionStatsMemo.total, accent: "blue", icon: CreditCard },
                      { label: "Success Rate", value: `${transactionStatsMemo.successRate}%`, accent: "purple", icon: CheckCircle }
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="group relative bg-gradient-to-br from-slate-900/70 to-slate-950/70 border border-white/10 rounded-3xl p-8 transition-all-smooth overflow-hidden"
                      >
                        <div className="relative z-10">
                          <div className="flex justify-between items-start mb-5">
                            <p className={`uppercase text-${stat.accent}-400 text-[10px] font-black tracking-[3px]`}>{stat.label}</p>
                            <stat.icon size={18} className={`text-${stat.accent}-500/50`} />
                          </div>
                          <p className="text-4xl font-black text-white tracking-tighter">{stat.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-24 bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
                    <div className="inline-block w-12 h-12 border-4 border-amber-400/20 border-t-amber-400 rounded-full animate-spin" />
                    <p className="mt-6 text-slate-500 font-bold uppercase tracking-widest text-xs">Gathering treasury records...</p>
                  </div>
                )}
                
                <div className="flex gap-4 flex-wrap items-center justify-between">
                  <div className="flex gap-3">
                    {['all', 'paid', 'pending'].map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setTransactionFilter(filter)}
                        className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 ${
                          transactionFilter === filter
                            ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-black shadow-lg shadow-amber-500/20'
                            : 'bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    Showing: {transactionFilter} Records
                  </p>
                </div>

                <div className="space-y-4">
                  {transactions && transactions.length > 0 ? (
                    transactions
                      .filter((tx) => {
                        const status = (tx.paymentStatus || tx.status || '').toLowerCase();
                        if (transactionFilter === 'paid') return ['paid', 'success', 'successful', 'completed'].includes(status);
                        if (transactionFilter === 'pending') return status === 'pending';
                        return true;
                      })
                      .map((tx) => (
                        <div
                          key={tx._id}
                          className="group bg-gradient-to-br from-slate-900/40 to-slate-950/60 border border-white/5 rounded-[2rem] p-7 hover:border-white/20 transition-all-smooth hover:translate-x-1"
                        >
                          <div className="grid md:grid-cols-6 gap-6 items-center">
                            <div className="md:col-span-1">
                              <p className="text-slate-500 uppercase text-[9px] font-black tracking-widest mb-1">Order Ref</p>
                              <p className="font-mono font-bold text-cyan-400 text-sm">#{tx._id?.slice(-8) || "N/A"}</p>
                            </div>

                            <div className="md:col-span-1">
                              <p className="text-slate-500 uppercase text-[9px] font-black tracking-widest mb-1">Treasury Value</p>
                              <p className="text-xl font-black text-white">₦{Number(tx.totalAmount || 0).toLocaleString()}</p>
                            </div>

                            <div className="md:col-span-1 text-center md:text-left">
                              <p className="text-slate-500 uppercase text-[9px] font-black tracking-widest mb-1">Source</p>
                              <p className="text-slate-300 font-bold truncate text-sm">{tx.customerEmail || "Guest User"}</p>
                            </div>

                            <div className="md:col-span-1">
                              <p className="text-slate-500 uppercase text-[9px] font-black tracking-widest mb-1">Date</p>
                              <p className="text-slate-400 font-medium text-xs">
                                {tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : 'Recent'}
                              </p>
                            </div>

                            <div className="md:col-span-1">
                              <p className="text-slate-500 uppercase text-[9px] font-black tracking-widest mb-2">Status</p>
                              <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                ['paid', 'completed'].includes((tx.paymentStatus || tx.status || '').toLowerCase())
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {['paid', 'completed'].includes((tx.paymentStatus || tx.status || '').toLowerCase()) ? <CheckCircle size={12} /> : <Clock size={12} />}
                                {tx.paymentStatus || tx.status || 'Pending'}
                              </div>
                            </div>

                            <div className="md:col-span-1 flex justify-end">
                              <button
                                onClick={() => setSelectedTransaction(tx)}
                                className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-white transition-all-smooth group-hover:scale-105"
                                title="View Ledger"
                              >
                                <Eye size={20} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                  ) : (
                    <div className="text-center py-32 bg-white/[0.01] rounded-[3rem] border-2 border-dashed border-white/5">
                      <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CreditCard size={32} className="text-slate-700" />
                      </div>
                      <p className="text-slate-500 uppercase tracking-[0.4em] text-[10px] font-black">
                        Treasury Ledger Empty
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-6">
                <h3 className="text-3xl font-bold mb-8">Realm Whispers</h3>
                {whisperMessages.length === 0 ? (
                  <div className="bg-white/5 rounded-3xl p-20 text-center border border-white/10">
                    <MessageSquare size={72} className="mx-auto text-slate-600 mb-8" />
                    <p className="text-2xl font-medium text-slate-400">No whispers received yet</p>
                  </div>
                ) : (
                  whisperMessages.map((msg) => (
                    <div
                      key={msg._id || msg.id}
                      className="bg-gradient-to-br from-slate-900/70 to-slate-950/70 border border-slate-700/40 rounded-3xl p-9 hover:border-rose-500/40 transition-all"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-lg">{msg.name || 'Anonymous'}</p>
                          <p className="text-slate-400 text-sm">{msg.email || 'No email provided'}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-slate-500">
                            {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'Recent'}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-slate-300">{msg.message || msg.text}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}

        {selectedOrder && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
            onClick={() => setSelectedOrder(null)}
          >
            <div
              className="bg-gradient-to-br from-slate-900 to-slate-950 border border-cyan-500/30 rounded-[40px] w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-gradient-to-r from-cyan-700 to-blue-700 p-10 flex justify-between items-center border-b border-cyan-400/20 z-10">
                <div>
                  <p className="uppercase tracking-[4px] text-cyan-200 text-xs font-medium">Order Details</p>
                  <h2 className="text-4xl font-black text-white">Order #{selectedOrder._id?.slice(-6)}</h2>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="text-white hover:bg-white/10 p-4 rounded-full transition-colors">
                  <X size={32} />
                </button>
              </div>

              <div className="p-10 space-y-12">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white/5 rounded-3xl p-8 border border-white/5">
                    <p className="uppercase text-xs tracking-widest text-slate-400 mb-3">Customer</p>
                    <p className="font-semibold text-xl">{selectedOrder.customerName}</p>
                    <div className="flex items-center gap-2 mt-4 text-slate-400">
                      <Mail size={18} /> {selectedOrder.customerEmail}
                    </div>
                    {selectedOrder.phone && (
                      <div className="flex items-center gap-2 mt-2 text-slate-400">
                        <Phone size={18} /> {selectedOrder.phone}
                      </div>
                    )}
                  </div>

                  <div className="bg-white/5 rounded-3xl p-8 border border-white/5">
                    <p className="uppercase text-xs tracking-widest text-slate-400 mb-3">Payment Status</p>
                    <div className={`inline-flex items-center gap-3 px-6 py-4 rounded-3xl ${
                      selectedOrder.paymentStatus === 'Paid' ? 'bg-emerald-900/60 text-emerald-300' : 'bg-amber-900/60 text-amber-300'
                    }`}>
                      {selectedOrder.paymentStatus === 'Paid' ? <CheckCircle size={26} /> : <Clock size={26} />}
                      <span className="font-medium text-lg">{selectedOrder.paymentStatus}</span>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-3xl p-8 border border-white/5">
                    <p className="uppercase text-xs tracking-widest text-slate-400 mb-3">Order Status</p>
                    <div className="font-medium text-xl flex items-center gap-3 text-emerald-400 capitalize">
                      <Truck size={26} />
                      {selectedOrder.status || 'Processing'}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="uppercase text-xs tracking-widest text-slate-400 mb-2">Total Amount</p>
                    <p className="text-6xl font-black text-amber-400">₦{Number(selectedOrder.totalAmount || 0).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="uppercase text-xs tracking-widest text-slate-400 mb-3">Delivery Address</p>
                    <div className="flex items-start gap-4">
                      <MapPin className="text-cyan-400 mt-1" size={26} />
                      <div>
                        <p className="leading-relaxed">{selectedOrder.deliveryAddress}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedOrder.items?.length > 0 && (
                  <div>
                    <p className="uppercase text-xs tracking-widest text-slate-400 mb-6">Items Ordered</p>
                    <div className="space-y-4">
                      {selectedOrder.items.map((item, i) => (
                        <div key={i} className="flex justify-between bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                          <div>
                            <p className="font-medium">Product ID: {item.productId}</p>
                            <p className="text-slate-400 text-sm">Quantity: {item.quantity}</p>
                          </div>
                          <p className="font-black text-amber-400 text-lg">₦{Number(item.price || 0).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-12 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Truck className="text-amber-500 w-5 h-5" />
                    <h4 className="text-amber-500 font-black uppercase tracking-widest text-sm">Logistics Transmission</h4>
                  </div>
                  
                  <p className="text-slate-400 text-xs mb-4 uppercase tracking-widest">Target REF: #{selectedOrder._id}</p>

                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 focus-within:border-amber-500/50 transition-colors">
                    <textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Enter manifest details or shipping instructions for logistics agents..."
                      className="w-full bg-transparent text-white border-none focus:ring-0 resize-none h-24 placeholder:text-slate-600"
                    />
                    <button 
                      onClick={() => handleSendLogisticsMessage(selectedOrder._id)}
                      disabled={isSending || !messageText.trim()}
                      className="mt-4 w-full py-4 bg-amber-500 text-black font-black uppercase tracking-tighter rounded-xl hover:bg-amber-400 transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
                    >
                      {isSending ? 'Transmitting...' : 'Send to Logistics Command'}
                    </button>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-wrap justify-end gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      disabled={isUpdating}
                      onClick={async () => {
                        setIsUpdating(true);
                        try {
                          const token = localStorage.getItem('token');
                          const id = selectedOrder._id || selectedOrder.id;
                          const res = await axios.put(`http://localhost:5000/api/orders/${id}/status`, 
                            { status: 'shipped' },
                            { headers: { Authorization: `Bearer ${token}` } }
                          );
                          if (res.data.success) {
                            setSelectedOrder({ ...selectedOrder, status: 'shipped' });
                            showToast("Database Updated: Manifest Shipped!");
                            loadDashboard();
                          }
                        } catch (err) {
                          showToast("Sync Error: Backend Connection Lost", "error");
                        } finally {
                          setIsUpdating(false);
                        }
                      }}
                      className={`px-8 py-4 bg-amber-500 text-black rounded-3xl font-bold transition-all active:scale-95 ${
                        isUpdating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-amber-400'
                      }`}
                    >
                      {isUpdating ? 'Syncing...' : 'Mark as Shipped'}
                    </button>

                    <button
                      disabled={isUpdating}
                      onClick={async () => {
                        setIsUpdating(true);
                        try {
                          const token = localStorage.getItem('token');
                          const id = selectedOrder._id || selectedOrder.id;
                          const res = await axios.put(`http://localhost:5000/api/orders/${id}/status`, 
                            { status: 'delivered' },
                            { headers: { Authorization: `Bearer ${token}` } }
                          );
                          if (res.data.success) {
                            setSelectedOrder({ ...selectedOrder, status: 'delivered' });
                            showToast("Database Updated: Manifest Delivered!");
                            loadDashboard();
                          }
                        } catch (err) {
                          showToast("Sync Error: Server unreachable", "error");
                        } finally {
                          setIsUpdating(false);
                        }
                      }}
                      className={`px-8 py-4 bg-emerald-500 text-black rounded-3xl font-bold transition-all active:scale-95 ${
                        isUpdating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-emerald-400'
                      }`}
                    >
                      {isUpdating ? 'Syncing...' : 'Mark as Delivered'}
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="px-12 py-5 bg-slate-800 text-white rounded-3xl font-bold text-lg hover:bg-slate-700 transition-all active:scale-95"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {toast.show && (
          <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[200] animate-in fade-in slide-in-from-top-5 duration-300">
            <div className={`flex items-center gap-3 px-8 py-4 rounded-3xl shadow-2xl border backdrop-blur-md ${
              toast.type === 'success' 
                ? 'bg-emerald-500/90 border-emerald-400 text-white' 
                : 'bg-red-500/90 border-red-400 text-white'
            }`}>
              {toast.type === 'success' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
              <p className="font-bold tracking-wide">{toast.message}</p>
            </div>
          </div>
        )}

        {selectedTransaction && (
          <div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4"
            onClick={() => setSelectedTransaction(null)}
          >
            <div
              className="bg-[#050505] border border-white/10 rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`p-10 flex justify-between items-center border-b border-white/5 ${
                selectedTransaction.paymentStatus === 'Paid' 
                  ? 'bg-gradient-to-r from-emerald-600/20 to-transparent' 
                  : 'bg-gradient-to-r from-amber-600/20 to-transparent'
              }`}>
                <div>
                  <p className="uppercase text-slate-500 text-[10px] font-black tracking-[0.3em] mb-1">Secure Vault Record</p>
                  <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Transaction Detail</h2>
                </div>
                <button onClick={() => setSelectedTransaction(null)} className="p-3 bg-white/5 rounded-full hover:bg-white/10 text-white transition-all">
                  <X size={24} />
                </button>
              </div>

              <div className="p-10 space-y-8">
                <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-8 text-center shadow-inner relative overflow-hidden group">
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2 z-10 relative">Total Transferred</p>
                  <h3 className="text-6xl font-black text-white italic z-10 relative">
                    ₦{Number(selectedTransaction.totalAmount || 0).toLocaleString()}
                  </h3>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="grid gap-3">
                  {[
                    { label: "Manifest Ref", value: `#${selectedTransaction._id?.slice(-8)}`, icon: Package },
                    { label: "Origin Identity", value: selectedTransaction.customerEmail || "Guest User", icon: Mail },
                    { label: "Payment Channel", value: "Sanctuary Gateway", icon: CreditCard },
                    { label: "Transmission Time", value: new Date(selectedTransaction.createdAt).toLocaleString(), icon: Clock },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl group hover:border-white/10 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-white/5 rounded-lg text-slate-400 group-hover:text-amber-500 transition-colors">
                          <item.icon size={16} />
                        </div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{item.label}</span>
                      </div>
                      <span className="text-sm font-bold text-slate-200 truncate max-w-[220px]">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full animate-pulse ${
                        selectedTransaction.paymentStatus === 'Paid' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]'
                      }`} />
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                        Status: <span className={selectedTransaction.paymentStatus === 'Paid' ? 'text-emerald-400' : 'text-amber-400'}>{selectedTransaction.paymentStatus}</span>
                      </span>
                    </div>
                    
                    <button
                      onClick={() => alert("Decrypting & Downloading Receipt...")}
                      className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors group"
                    >
                      Download Receipt <ExternalLink size={12} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedTransaction(null)}
                    className="w-full py-6 bg-white text-black rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] hover:bg-amber-500 transition-all active:scale-[0.98] shadow-xl hover:shadow-amber-500/20"
                  >
                    Close Ledger
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}