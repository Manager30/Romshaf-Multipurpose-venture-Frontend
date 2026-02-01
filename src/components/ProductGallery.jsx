import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingCart, Star, Search, X, CheckCircle2, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import axios from 'axios'; // Ensure axios is installed

const categories = ['All', 'Wines', 'Spirits', 'Provisions', 'Drinks'];

export default function ProductGallery() {
  const [products, setProducts] = useState([]); // Now dynamic
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [lastAdded, setLastAdded] = useState('');
  const { addToCart } = useCart();
  // --- FETCH PRODUCTS FROM BACKEND ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Change this URL to your actual backend URL
        const response = await axios.get('http://localhost:5000/api/products'); 
        setProducts(response.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, products]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setLastAdded(product.name);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  if (loading) {
    return (
      <div className="bg-[#050505] min-h-screen flex flex-col items-center justify-center">
        <Loader2 className="text-amber-500 animate-spin mb-4" size={48} />
        <p className="text-zinc-500 font-black tracking-widest uppercase text-xs">Loading Sanctuary...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] py-24 px-6 relative min-h-screen">
      {/* --- TOAST NOTIFICATION --- */}
      <div className={`fixed top-10 right-10 z-[100] transform transition-all duration-500 ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0 pointer-events-none'}`}>
        <div className="bg-amber-500 text-black px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-black border border-white/20">
          <CheckCircle2 size={20} />
          <span>{lastAdded.toUpperCase()} ADDED</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">The Archive</h2>
            <p className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">
              Shop<span className="text-amber-500">.</span>
            </p>
          </div>

          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-amber-500 transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search spirits, wine, provisions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:bg-zinc-900 transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white">
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-3 mb-16 border-b border-white/5 pb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-2 rounded-full text-[10px] font-black tracking-widest transition-all duration-500 border
                ${activeCategory === category
                  ? 'bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-transparent border-white/10 text-white/40 hover:border-white/40 hover:text-white'
                }`}
            >
              {category.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Grid Results */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {filteredProducts.map(product => (
              <div key={product._id} className="group relative"> {/* Changed id to _id */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-zinc-900 mb-4 border border-white/5 transition-all duration-700 group-hover:border-amber-500/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[0.25] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <button 
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock <= 0}
                      className="p-5 bg-white text-black rounded-full hover:bg-amber-500 transition-colors shadow-2xl active:scale-90 disabled:bg-zinc-700 disabled:text-zinc-500"
                    >
                      <ShoppingCart size={24} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

                <div className="px-3 pb-3">
                  <p className="text-amber-500 text-[9px] font-black uppercase tracking-wider mb-1">{product.category}</p>
                  <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-amber-400 transition-colors">{product.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xl font-black text-white/90 font-mono tracking-tighter">
                      {formatPrice(product.price)}
                    </p>
                    <div className="flex items-center gap-1 opacity-70">
                      <Star className="w-4 h-4 text-amber-500" />
                      <span className="text-sm font-semibold text-zinc-300">{product.rating || '5.0'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-40 text-center">
            <p className="text-zinc-500 text-xl font-serif italic">No items found.</p>
            <button onClick={() => {setSearchQuery(''); setActiveCategory('All');}} className="mt-4 text-amber-500 font-bold underline">Reset Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}