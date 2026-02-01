import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Identity */}
          <div className="md:col-span-1">
            <h2 className="text-3xl font-black tracking-tighter text-white mb-6 uppercase">
              Romshaf<span className="text-amber-500">.</span>
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
              Curators of the world's most exceptional spirits and artisanal provisions. Defined by rarity, delivered with precision.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-full text-zinc-400 hover:bg-amber-500 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full text-zinc-400 hover:bg-amber-500 hover:text-black transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 mb-8">The Collection</h3>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-zinc-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">Wines</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Spirits</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Provisions</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Medicine</Link></li>
              <li><Link to="/limited" className="hover:text-white transition-colors">Rare Finds</Link></li>
            </ul>
          </div>

          {/* Concierge */}
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 mb-8">Concierge</h3>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-zinc-400">
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Private Events</Link></li>
              <li><Link to="/returns" className="hover:text-white transition-colors">Returns</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 mb-8">Headquarters</h3>
            <ul className="space-y-6 text-zinc-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-500 shrink-0" size={18} />
                <span>DREAM HOTEL $ SUITEs, <br /> Opposite Prevail Filling Station <br /> Yoaco Area <br />Oyo, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-amber-500 shrink-0" size={18} />
                <span>support@romshaf.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600">
            © 2026 ROMSHAF PRIVATE LIMITED. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-zinc-600">
            <a href="#" className="hover:text-zinc-400">Privacy</a>
            <a href="#" className="hover:text-zinc-400">Terms</a>
            <a href="#" className="hover:text-zinc-400">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}