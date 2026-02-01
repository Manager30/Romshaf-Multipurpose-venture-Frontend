import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminAPI, productAPI } from '../services/api';
import {
  LogOut,
  BarChart3,
  Package,
  ShoppingCart,
  MessageSquare,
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
  Star
} from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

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

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const [dashResponse, productsResponse] = await Promise.all([
        adminAPI.getDashboard(),
        productAPI.getAllProducts()
      ]);
      setStats(dashResponse.data);
      setProducts(productsResponse.data.products || []);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const _loadTransactions = async () => {
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);

    try {
      if (!newProduct.name || !newProduct.category || !newProduct.price || !newProduct.stock) {
        setFormError('Please fill all required fields');
        return;
      }

      const payload = {
        ...newProduct,
        price: parseInt(newProduct.price) * 100,
        stock: parseInt(newProduct.stock)
      };

      if (editingProduct) {
        await productAPI.updateProduct(editingProduct.id, payload);
      } else {
        await productAPI.addProduct(payload);
      }

      setNewProduct({ name: '', category: 'Provisions', price: '', description: '', stock: '', image: '' });
      setEditingProduct(null);
      setShowForm(false);
      loadDashboard();
    } catch (error) {
      setFormError(error.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      ...product,
      price: (product.price / 100).toString()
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

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 text-slate-100 font-sans">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center shadow-2xl shadow-amber-500/40">
              <span className="font-black text-3xl text-slate-950 tracking-[-4px]">R</span>
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tighter bg-gradient-to-r from-amber-200 to-rose-200 bg-clip-text text-transparent">
                ROMSHAF MULTIPURPOSE VENTURE
              </h1>
              <p className="text-slate-400 text-sm">Celestial Admin Sanctuary</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all group"
          >
            <LogOut className="group-hover:rotate-12 transition-transform" size={20} />
            <span>Exit Realm</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <nav className="flex flex-wrap gap-4 mb-12 border-b border-white/10 pb-6">
          {[
            { id: 'dashboard', label: 'Overview', icon: BarChart3, color: 'amber' },
            { id: 'products', label: 'Catalogue', icon: Package, color: 'purple' },
            { id: 'orders', label: 'Orders', icon: ShoppingCart, color: 'cyan' },
            { id: 'transactions', label: 'Treasury', icon: CreditCard, color: 'emerald' },
            { id: 'messages', label: 'Whispers', icon: MessageSquare, color: 'rose' }
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowForm(false);
                }}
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
        </nav>

        {loading && activeTab === 'dashboard' ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-14 h-14 border-4 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
            <p className="mt-8 text-slate-400 text-lg">Opening celestial gates...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && stats && (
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
                        <p className="text-5xl font-black mt-4 text-white">{item.value}</p>
                      </div>
                      <item.icon className={`text-${item.accent}-400/70 w-16 h-16`} />
                    </div>
                  </div>
                ))}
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
                          <option value="Spirits">Medicine</option>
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
                      <option value="All">All Categories</option>
                      {['Provisions', 'Wine', 'Drinks', 'Beer', 'Spirits'].map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.length === 0 ? (
                    <div className="col-span-full text-center py-16 text-slate-400 text-xl">
                      No products match your filters
                    </div>
                  ) : (
                    filteredProducts.map((product) => (
                      <div
                        key={product.id}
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
                              ₦{(product.price / 100).toLocaleString()}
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
                              onClick={() => handleDeleteProduct(product.id)}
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

            {activeTab === 'orders' && stats && (
              <div className="space-y-8">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-3xl font-bold tracking-tight">Sacred Orders</h3>
                    <p className="text-slate-400 mt-1">Detailed view of all customer orders</p>
                  </div>
                  <div className="text-sm text-slate-500">Total Orders: {stats.totalOrders || 0}</div>
                </div>

                {stats.recentOrders?.length > 0 ? (
                  stats.recentOrders.map((order) => (
                    <div
                      key={order.id}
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
                              <p className="font-mono font-bold text-2xl text-white">#{order.id}</p>
                            </div>
                          </div>
                          <div className="mt-6">
                            <p className="text-slate-400 text-sm">Created</p>
                            <p className="font-medium">
                              {new Date(order.createdAt).toLocaleDateString('en-NG', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="md:col-span-4 space-y-6">
                          <div>
                            <p className="text-slate-400 text-sm mb-1">Customer</p>
                            <p className="font-semibold">{order.customerName || 'N/A'}</p>
                            <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                              <Mail size={15} /> {order.customerEmail || 'N/A'}
                            </div>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm mb-1">Payment Status</p>
                            <div
                              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-medium ${
                                order.paymentStatus === 'Paid' ? 'bg-emerald-900/50 text-emerald-300' : 'bg-amber-900/50 text-amber-300'
                              }`}
                            >
                              {order.paymentStatus === 'Paid' ? <CheckCircle size={18} /> : <Clock size={18} />}
                              {order.paymentStatus || 'Pending'}
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-4">
                          <div>
                            <p className="text-slate-400 text-sm">Total Amount</p>
                            <p className="text-4xl font-black text-amber-400 mt-1">
                              ₦{(order.totalAmount / 100).toLocaleString()}
                            </p>
                          </div>
                          <div className="mt-6">
                            <p className="text-slate-400 text-sm">Order Status</p>
                            <div className="mt-2 flex items-center gap-3 text-emerald-300 font-medium">
                              <Truck size={18} />
                              {order.status || 'Processing'}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-8 border-t border-white/10 flex justify-end">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center gap-3 bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-3.5 rounded-3xl font-medium text-white hover:brightness-110 transition-all"
                        >
                          <Eye size={20} />
                          View Full Order Details & Tracking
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
              <div className="space-y-12">
              </div>
            )}

            {activeTab === 'messages' && (
              <div>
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
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
