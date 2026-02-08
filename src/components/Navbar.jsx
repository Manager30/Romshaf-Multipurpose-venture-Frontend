import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  ShoppingBag, LogOut, Menu, X, Search, 
  User, Heart, ChevronDown, Sparkles, Package 
} from 'lucide-react';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // --- THE FIX: HELPER TO CLOSE ALL MENUS ---
  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
  };

  // Automatically close menus when the URL changes (user clicks a link)
  useEffect(() => {
    closeAllMenus();
  }, [location]);

  // Handle scroll for the glassmorphism effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    closeAllMenus();
  };

  return (
    <header className="sticky top-0 z-[100]">
      {/* Luxury Promo Bar */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 text-white text-[10px] md:text-xs font-bold py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-[0.15em] uppercase">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 animate-pulse" />
            <span>Free shipping on orders over $100</span>
          </div>
          <div className="hidden sm:block opacity-90 italic">30-Day Premium Returns</div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`transition-all duration-500 ${
        isScrolled 
        ? 'bg-white/80 backdrop-blur-xl shadow-2xl py-2' 
        : 'bg-white py-5'
      } border-b border-slate-100`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left Section: Logo & Desktop Links */}
            <div className="flex items-center gap-8">
              <Link to="/" onClick={closeAllMenus} className="group relative">
                <span className="text-2xl md:text-3xl font-black tracking-tighter text-slate-900 italic">
                  ROMSHAF<span className="text-orange-500">.</span>
                </span>
                <div className="absolute -bottom-1 left-0 w-0 h-1 bg-orange-500 transition-all duration-300 group-hover:w-full"></div>
              </Link>

              <div className="hidden lg:flex items-center gap-6">
                <button 
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  className={`flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest transition-all ${
                    categoriesOpen ? 'text-orange-500' : 'text-slate-600 hover:text-orange-500'
                  }`}
                >
                  Categories <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${categoriesOpen ? 'rotate-180' : ''}`} />
                </button>
                <Link to="/products" onClick={closeAllMenus} className="text-[11px] font-black uppercase tracking-widest text-slate-600 hover:text-orange-500 transition-colors">All Products</Link>
                <Link to="/private-events" onClick={closeAllMenus} className="text-[11px] font-black uppercase tracking-widest text-slate-600 hover:text-orange-500 transition-colors">Events</Link>
              </div>
            </div>

            {/* Middle Section: Elegant Search */}
            <div className="hidden md:flex flex-1 max-w-md relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Find something extraordinary..." 
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-transparent rounded-full text-sm outline-none focus:ring-2 focus:ring-orange-500/20 focus:bg-white focus:border-orange-500/20 transition-all duration-300"
              />
            </div>

            {/* Right Section: Actions */}
            <div className="flex items-center gap-3 md:gap-5">
              <div className="hidden sm:flex items-center gap-5 border-r border-slate-100 pr-5 mr-1">
                {!isAuthenticated ? (
                  <>
                    <Link to="/login" onClick={closeAllMenus} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-orange-500 transition-colors">Login</Link>
                    <Link to="/signup" onClick={closeAllMenus} className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-orange-500 transition-all">Sign Up</Link>
                  </>
                ) : (
                  <>
                    {/* FIXED: My Orders now prominently displayed for logged in users */}
                    <Link 
                      to="/orders" 
                      onClick={closeAllMenus} 
                      className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:text-orange-500 transition-colors"
                    >
                      <Package className="w-4 h-4" />
                      <span className="hidden lg:inline">My Orders</span>
                    </Link>

                    <Link to="/account" onClick={closeAllMenus} className="text-slate-600 hover:text-orange-500 transition-colors">
                      <User className="w-5 h-5" />
                    </Link>
                    
                    <button onClick={handleLogout} className="text-rose-500 hover:text-rose-600 transition-colors">
                      <LogOut className="w-5 h-5" />
                    </button>
                  </>
                )}
                
                <Link to="/wishlist" onClick={closeAllMenus} className="text-slate-600 hover:text-rose-500 transition-colors relative">
                  <Heart className="w-5 h-5" />
                </Link>
              </div>

              {/* Enchanted Cart Button */}
              <Link 
                to="/cart" 
                onClick={closeAllMenus}
                className="group relative flex items-center justify-center p-3 bg-orange-500 text-white rounded-2xl hover:bg-slate-900 transition-all duration-500 hover:rotate-[360deg] shadow-lg shadow-orange-200"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-slate-900 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center ring-4 ring-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-slate-50 text-slate-900 hover:bg-orange-500 hover:text-white transition-all"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* --- DESKTOP CATEGORIES MEGA-MENU --- */}
        <div className={`hidden lg:block absolute left-0 right-0 bg-white/95 backdrop-blur-3xl border-b border-slate-100 transition-all duration-500 ease-in-out origin-top ${
          categoriesOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'
        }`}>
          <div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-5 gap-10">
            {categoryGroups.map((group, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-500">{group.title}</h4>
                <ul className="space-y-3">
                  {group.links.map((link, i) => (
                    <li key={i}>
                      <Link 
                        to={link.path} 
                        onClick={closeAllMenus}
                        className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-2 group/item"
                      >
                        <div className="w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover/item:w-4"></div>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* --- MOBILE FULLSCREEN MENU --- */}
        <div className={`lg:hidden fixed inset-0 top-[115px] bg-white z-[90] transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6 space-y-10 overflow-y-auto h-full pb-32">
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Main Navigation</p>
              <div className="grid grid-cols-1 gap-2">
                <Link to="/products" onClick={closeAllMenus} className="text-3xl font-black text-slate-900 px-2">Shop All</Link>
                {/* FIXED: Prominent My Orders link for mobile users */}
                {isAuthenticated && (
                  <Link to="/orders" onClick={closeAllMenus} className="text-3xl font-black text-orange-500 px-2">My Orders</Link>
                )}
                <Link to="/private-events" onClick={closeAllMenus} className="text-3xl font-black text-slate-900 px-2">Events</Link>
                <Link to="/wishlist" onClick={closeAllMenus} className="text-3xl font-black text-slate-900 px-2">Wishlist</Link>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Quick Categories</p>
              <div className="grid grid-cols-2 gap-3">
                {['Wine', 'Beer', 'Spirits', 'Provisions'].map((cat) => (
                  <Link 
                    key={cat} 
                    to={`/products/${cat.toLowerCase()}`} 
                    onClick={closeAllMenus}
                    className="p-4 bg-slate-50 rounded-2xl font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-all"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              {!isAuthenticated ? (
                <Link to="/signup" onClick={closeAllMenus} className="block w-full py-5 bg-orange-500 text-white text-center font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-orange-100">Join Romshaf</Link>
              ) : (
                <div className="space-y-4">
                   <Link to="/account" onClick={closeAllMenus} className="flex items-center gap-3 text-slate-900 font-bold text-lg p-2"><User /> My Account</Link>
                   <button onClick={handleLogout} className="flex items-center gap-3 text-rose-500 font-bold text-lg p-2"><LogOut /> Sign Out</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

// Structured Data for the Mega Menu
const categoryGroups = [
  { 
    title: "Beverages", 
    links: [
      { label: "Wine & Spirits", path: "/products/drinks/wine" },
      { label: "Beer & Soda", path: "/products/drinks/soda" },
      { label: "Healthy Juices", path: "/products/drinks/juices" },
      { label: "Milk & Dairy", path: "/products/drinks/milk" }
    ] 
  },
  { 
    title: "Lifestyle", 
    links: [
      { label: "Kitchenware", path: "/products/kitchen" },
      { label: "Home Decor", path: "/products/decor" },
      { label: "Furniture", path: "/products/furniture" }
    ] 
  },
  { 
    title: "Tech & Fashion", 
    links: [
      { label: "Electronics", path: "/products/gadgets" },
      { label: "Men's Style", path: "/products/men" },
      { label: "Women's Style", path: "/products/women" }
    ] 
  },
  { 
    title: "Essentials", 
    links: [
      { label: "Provisions", path: "/products/provisions" },
      { label: "Medicine", path: "/products/medicine" },
      { label: "Gifts", path: "/products/gifts" }
    ] 
  },
  { 
    title: "Support", 
    links: [
      { label: "Track Order", path: "/orders" },
      { label: "My Account", path: "/account" },
      { label: "Contact Us", path: "/contact" }
    ] 
  }
];