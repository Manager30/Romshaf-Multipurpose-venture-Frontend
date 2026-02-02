import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingCart, Star, Search, X, CheckCircle2, Loader2, Filter, Grid3x3, List, Eye, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const categories = [
  { id: 'All', name: 'All Collections', icon: '✨' },
  { id: 'Wine', name: 'Fine Wines', icon: '🍷' },
  { id: 'Spirits', name: 'Premium Spirits', icon: '🥃' },
  { id: 'Provisions', name: 'Gourmet Provisions', icon: '🍽️' },
  { id: 'Drinks', name: 'Craft Beverages', icon: '🍹' },
  { id: 'Beer', name: 'Artisan Beers', icon: '🍺' },
  { id: 'Medicine', name: 'Wellness', icon: '💊' }
];

export default function ProductGallery() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [lastAdded, setLastAdded] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [priceRange, setPriceRange] = useState('all'); // 'all', 'low', 'mid', 'high'
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-asc', 'price-desc', 'name'
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_URL}/api/products`);
        setProducts(response.data || []);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setProducts([]);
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
    let filtered = products.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
      
      let matchesPrice = true;
      if (priceRange === 'low') matchesPrice = product.price < 50000;
      if (priceRange === 'mid') matchesPrice = product.price >= 50000 && product.price < 150000;
      if (priceRange === 'high') matchesPrice = product.price >= 150000;

      return matchesCategory && matchesSearch && matchesPrice;
    });

    // Sorting
    if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

    return filtered;
  }, [activeCategory, searchQuery, products, priceRange, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setLastAdded(product.name);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505] min-h-screen flex flex-col items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-amber-500/20 blur-3xl animate-pulse"></div>
          <Loader2 className="relative text-amber-500 animate-spin mb-6" size={64} />
        </div>
        <p className="text-zinc-500 font-black tracking-[0.5em] uppercase text-xs animate-pulse">
          Unlocking the Vault...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505] py-16 md:py-24 px-4 md:px-6 relative min-h-screen">
      
      {/* Floating Toast Notification */}
      <div className={`fixed top-6 right-6 z-[100] transform transition-all duration-700 ${
        showToast ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-24 opacity-0 scale-95 pointer-events-none'
      }`}>
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-black px-8 py-5 rounded-2xl shadow-2xl flex items-center gap-4 font-black border-2 border-amber-300 backdrop-blur-xl">
          <div className="w-3 h-3 bg-black rounded-full animate-ping"></div>
          <CheckCircle2 size={24} strokeWidth={3} />
          <div>
            <p className="text-sm leading-none">{lastAdded.toUpperCase()}</p>
            <p className="text-xs opacity-70 mt-1">Added to Collection</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* Luxury Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-8 bg-gradient-to-b from-amber-500 to-amber-600"></div>
              <h2 className="text-amber-500 text-[9px] md:text-[10px] font-black uppercase tracking-[0.5em]">
                Curated Excellence
              </h2>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase leading-[0.9] mb-2">
              The
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600">
                Archive
              </span>
            </h1>
            <p className="text-zinc-600 font-serif italic text-sm md:text-base mt-3">
              Discover extraordinary provisions for the discerning connoisseur
            </p>
          </div>

          {/* Advanced Search Bar */}
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-amber-500 transition-colors z-10" size={20} />
            <input 
              type="text"
              placeholder="Search the sanctuary..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:bg-zinc-900 transition-all backdrop-blur-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Category Navigation - Horizontal Scroll on Mobile */}
        <div className="mb-10 md:mb-16 border-b border-white/5 pb-6 md:pb-8">
          <div className="flex items-center gap-3 mb-4">
            <Filter size={16} className="text-amber-500" />
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Collections</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-6 md:px-8 py-3 rounded-full text-[10px] font-black tracking-widest transition-all duration-500 border whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 border-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105'
                    : 'bg-transparent border-white/10 text-white/40 hover:border-white/30 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-base">{category.icon}</span>
                {category.name.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Filters & Sort Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-zinc-900/30 border border-white/5 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex flex-wrap gap-3">
            <select 
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-4 py-2 bg-zinc-800/50 border border-white/10 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500"
            >
              <option value="all">All Prices</option>
              <option value="low">Under ₦50,000</option>
              <option value="mid">₦50,000 - ₦150,000</option>
              <option value="high">Above ₦150,000</option>
            </select>

            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-zinc-800/50 border border-white/10 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500 font-bold">{filteredProducts.length} Items</span>
            <div className="flex gap-1 ml-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-amber-500 text-black' : 'bg-zinc-800/50 text-zinc-500 hover:text-white'
                }`}
              >
                <Grid3x3 size={16} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-amber-500 text-black' : 'bg-zinc-800/50 text-zinc-500 hover:text-white'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        {filteredProducts.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8">
              {filteredProducts.map(product => (
                <div key={product._id} className="group relative">
                  
                  {/* Product Image Container */}
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900 mb-4 border border-white/5 transition-all duration-700 group-hover:border-amber-500/50 group-hover:shadow-2xl group-hover:shadow-amber-500/10">
                    <img
                      src={product.image || 'https://via.placeholder.com/400x600?text=ROMSHAF'}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      style={{ filter: 'grayscale(0.3) brightness(0.9)' }}
                      onMouseEnter={(e) => e.target.style.filter = 'grayscale(0) brightness(1)'}
                      onMouseLeave={(e) => e.target.style.filter = 'grayscale(0.3) brightness(0.9)'}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                    
                    {/* Stock Badge */}
                    {product.stock <= 5 && product.stock > 0 && (
                      <div className="absolute top-3 left-3 bg-amber-500 text-black px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider">
                        Only {product.stock} Left
                      </div>
                    )}
                    
                    {product.stock === 0 && (
                      <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                        <span className="text-white font-black text-xl uppercase tracking-widest">Out of Stock</span>
                      </div>
                    )}

                    {/* Quick Actions */}
                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      <button 
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock <= 0}
                        className="p-4 bg-white text-black rounded-full hover:bg-amber-500 transition-all shadow-2xl active:scale-90 disabled:bg-zinc-700 disabled:text-zinc-500 disabled:cursor-not-allowed transform hover:scale-110"
                      >
                        <ShoppingCart size={22} strokeWidth={2.5} />
                      </button>
                      <button className="p-4 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white hover:text-black transition-all shadow-2xl active:scale-90 transform hover:scale-110">
                        <Eye size={22} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="px-2">
                    <p className="text-amber-500 text-[8px] font-black uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                      <span className="w-4 h-px bg-amber-500"></span>
                      {product.category}
                    </p>
                    <h3 className="text-base md:text-lg font-bold text-white tracking-tight group-hover:text-amber-400 transition-colors mb-3 line-clamp-2 leading-tight">
                      {product.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < 4 ? 'text-amber-500 fill-amber-500' : 'text-zinc-700'}`}
                        />
                      ))}
                      <span className="text-xs text-zinc-500 ml-1">(4.8)</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <p className="text-xl md:text-2xl font-black text-white font-mono tracking-tighter">
                        {formatPrice(product.price)}
                      </p>
                      {product.stock > 0 && (
                        <button 
                          onClick={() => handleAddToCart(product)}
                          className="p-2 bg-amber-500/10 text-amber-500 rounded-lg hover:bg-amber-500 hover:text-black transition-all active:scale-95"
                        >
                          <ShoppingCart size={16} strokeWidth={2.5} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // List View
            <div className="space-y-4">
              {filteredProducts.map(product => (
                <div key={product._id} className="group flex gap-6 bg-zinc-900/30 border border-white/5 rounded-2xl p-6 hover:border-amber-500/30 transition-all">
                  <img 
                    src={product.image || 'https://via.placeholder.com/200'} 
                    alt={product.name}
                    className="w-32 h-32 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <p className="text-amber-500 text-[9px] font-black uppercase tracking-wider mb-1">{product.category}</p>
                    <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                    <p className="text-zinc-500 text-sm mb-4 line-clamp-2">{product.description || 'Premium quality product'}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-3xl font-black text-white font-mono">{formatPrice(product.price)}</p>
                      <button 
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock <= 0}
                        className="px-8 py-3 bg-amber-500 text-black rounded-xl font-black hover:bg-amber-400 transition-all disabled:bg-zinc-700 disabled:text-zinc-500"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="py-32 md:py-40 text-center">
            <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-zinc-700" size={32} />
            </div>
            <p className="text-zinc-500 text-xl md:text-2xl font-serif italic mb-2">No treasures found</p>
            <p className="text-zinc-600 text-sm mb-6">Try adjusting your filters</p>
            <button 
              onClick={() => {
                setSearchQuery(''); 
                setActiveCategory('All');
                setPriceRange('all');
              }} 
              className="px-8 py-3 bg-amber-500 text-black font-black uppercase tracking-widest text-xs rounded-full hover:bg-amber-400 transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}