import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, LogOut, Menu, X, Sparkles, Search, User, Heart } from 'lucide-react';

export default function Navbar() {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-amber-600 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div>Free shipping on orders over $100 • 30-day returns</div>
          <div className="hidden sm:block">Need help? Contact support@romshaf.com</div>
        </div>
      </div>

      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 items-center h-20">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="hidden md:flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-50 transition"
              >
                <Menu className="w-5 h-5 text-slate-700" />
                <span className="font-semibold text-slate-700">Categories</span>
              </button>

              <div className="hidden lg:flex items-center gap-4">
                <Link to="/products" className="text-sm text-slate-700 hover:text-amber-600">All Products</Link>
                <Link to="/private-events" className="text-sm text-slate-700 hover:text-amber-600">Events</Link>
                <Link to="/contact" className="text-sm text-slate-700 hover:text-amber-600">Contact</Link>
              </div>
            </div>

            <div className="flex justify-center">
              <Link to="/" className="flex items-center gap-3">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900">ROMSHAF</span>
              </Link>
            </div>

            <div className="flex justify-end items-center gap-4">
              <div className="hidden md:flex items-center bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 w-[420px]">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="search"
                  placeholder="Search products, categories..."
                  className="ml-3 w-full bg-transparent placeholder:text-slate-400 outline-none text-sm"
                />
              </div>

              <div className="hidden md:flex items-center gap-4">
                <Link to="/products" className="text-sm text-slate-700 hover:text-amber-600">All Products</Link>
                {!isAuthenticated ? (
                  <>
                    <Link to="/login" className="text-sm text-slate-700 hover:text-amber-600">Login</Link>
                    <Link to="/signup" className="text-sm text-white bg-amber-600 px-4 py-2 rounded-md hover:brightness-95">Sign Up</Link>
                  </>
                ) : (
                  <>
                    <Link to="/orders" className="text-sm text-slate-700 hover:text-amber-600">My Orders</Link>
                    <Link to="/account" className="flex items-center gap-2 text-sm text-slate-700 hover:text-amber-600">
                      <User className="w-5 h-5" /> Account
                    </Link>
                    <button onClick={handleLogout} className="text-sm text-rose-500">Logout</button>
                  </>
                )}

                <Link to="/wishlist" className="text-slate-700 hover:text-rose-500">
                  <Heart className="w-5 h-5" />
                </Link>

                <Link to="/cart" className="relative flex items-center gap-2 px-3 py-2 bg-amber-600 text-white rounded-lg hover:brightness-95 transition">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="hidden sm:inline font-medium">Cart</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-white text-amber-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border border-amber-600">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </div>

              <div className="flex items-center sm:hidden">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-md hover:bg-slate-50">
                  {mobileMenuOpen ? <X className="w-6 h-6 text-slate-700" /> : <Menu className="w-6 h-6 text-slate-700" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={`max-w-7xl mx-auto px-4 transition-all overflow-hidden ${categoriesOpen ? 'max-h-[420px] py-6' : 'max-h-0 py-0'}`}>
          <div className="grid grid-cols-4 gap-6 bg-white border-t border-slate-100 p-6 rounded-b-md shadow-sm">
            <div>
              <h4 className="font-semibold mb-3">Electronics</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/products/phones" className="hover:text-amber-600">Phones</Link></li>
                <li><Link to="/products/accessories" className="hover:text-amber-600">Accessories</Link></li>
                <li><Link to="/products/gadgets" className="hover:text-amber-600">Gadgets</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Home & Living</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/products/kitchen" className="hover:text-amber-600">Kitchen</Link></li>
                <li><Link to="/products/decor" className="hover:text-amber-600">Decor</Link></li>
                <li><Link to="/products/furniture" className="hover:text-amber-600">Furniture</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Fashion</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/products/men" className="hover:text-amber-600">Men</Link></li>
                <li><Link to="/products/women" className="hover:text-amber-600">Women</Link></li>
                <li><Link to="/products/kids" className="hover:text-amber-600">Kids</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/private-events" className="hover:text-amber-600">Private Events</Link></li>
                <li><Link to="/contact" className="hover:text-amber-600">Support</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Beverages</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/products/drinks/soda" className="hover:text-amber-600">Soda & Soft Drinks</Link></li>
                <li><Link to="/products/drinks/juices" className="hover:text-amber-600">Juices</Link></li>
                <li><Link to="/products/drinks/wine" className="hover:text-amber-600">Wine</Link></li>
                <li><Link to="/products/drinks/beer" className="hover:text-amber-600">Beer</Link></li>
                <li><Link to="/products/drinks/beer" className="hover:text-amber-600">Medicine</Link></li>
                <li><Link to="/products/drinks/spirits" className="hover:text-amber-600">Spirits</Link></li>
                <li><Link to="/products/drinks/energy" className="hover:text-amber-600">Energy Drinks</Link></li>
                <li><Link to="/products/drinks/tea" className="hover:text-amber-600">Tea & Coffee</Link></li>
                <li><Link to="/products/drinks/milk" className="hover:text-amber-600">Milk & Dairy</Link></li>
                <li><Link to="/products/drinks/water" className="hover:text-amber-600">Bottled Water</Link></li>
                <li><Link to="/products/drinks/packaged" className="hover:text-amber-600">Packaged Drinks</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={`md:hidden bg-white border-t border-slate-100 transition-all overflow-hidden ${mobileMenuOpen ? 'max-h-[480px] py-6' : 'max-h-0 py-0'}`}>
          <div className="px-4 space-y-4">
            <div className="flex items-center bg-slate-50 rounded-lg px-3 py-2">
              <Search className="w-5 h-5 text-slate-400" />
              <input className="ml-3 w-full bg-transparent outline-none text-sm" placeholder="Search products..." />
            </div>
            <div className="flex flex-col gap-3">
              <Link to="/products" className="text-base font-medium text-slate-700">All Products</Link>
              <Link to="/cart" className="flex items-center justify-between text-base text-slate-700">Cart <span className="text-amber-600 font-bold">{cartCount}</span></Link>
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="text-base text-slate-700">Login</Link>
                  <Link to="/signup" className="text-base text-amber-600 font-bold">Sign Up</Link>
                </>
              ) : (
                <>
                  <Link to="/orders" className="text-base text-slate-700">My Orders</Link>
                  <button onClick={handleLogout} className="text-base text-rose-500 text-left">Logout</button>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-white/5">
              <p className="text-sm font-semibold text-slate-500 mb-3">Categories</p>
              <div className="grid grid-cols-2 gap-2">
                <Link to="/products/drinks/wine" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Wine</Link>
                <Link to="/products/drinks/beer" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Beer</Link>
                <Link to="/products/drinks/spirits" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Spirits</Link>
                <Link to="/products/drinks/juices" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Juices</Link>
                <Link to="/products/drinks/soda" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Soda</Link>
                <Link to="/products/drinks/energy" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Energy</Link>
                <Link to="/products/provisions" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Provisions</Link>
                <Link to="/products/gifts" className="text-sm text-slate-700 p-2 rounded-md hover:bg-slate-50">Gifts</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}