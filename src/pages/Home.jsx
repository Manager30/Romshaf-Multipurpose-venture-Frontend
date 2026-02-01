import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Wine, Package, ChevronDown, 
  ShoppingBag, ArrowUpRight 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { addToCart } = useCart();

  const featuredGoods = [
    {
      id: "prod-001",
      name: "Vintage Reserve Cabernet",
      price: 145000,
      displayPrice: "₦145,000",
      category: "Rare Wine",
      image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=500&auto=format"
    },
    {
      id: "prod-002",
      name: "Artisanal Gin Collection",
      price: 65000,
      displayPrice: "₦65,000",
      category: "Spirits",
      image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=500&auto=format"
    },
    {
      id: "prod-003",
      name: "Premium Truffle Oil",
      price: 28500,
      displayPrice: "₦28,500",
      category: "Provisions",
      image: "https://images.unsplash.com/photo-1474311048695-177990034658?q=80&w=500&auto=format"
    },
    {
      id: "prod-004",
      name: "Single Malt Heritage",
      price: 210000,
      displayPrice: "₦210,000",
      category: "Whisky",
      image: "https://images.unsplash.com/photo-1527281405159-eb5f403c314a?q=80&w=500&auto=format"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-amber-400 selection:text-black font-sans">
      
      {/* --- CSS Animations (Standard React Style) --- */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes ken-burns {
          from { transform: scale(1); }
          to { transform: scale(1.12); }
        }
        .animate-ken-burns {
          animation: ken-burns 25s ease-in-out infinite alternate;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeInUp 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}} />

      {/* --- HERO SECTION --- */}

<section className="max-w-7xl mx-auto px-6 relative mt-1">
  {/* py-1 makes it incredibly slim, like a subtle status bar */}
  <div className="relative py-1 border-b border-white/5 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent px-4">
    
    {/* Ultra-narrow glow - more like a laser line than a blob */}
    <div className="absolute top-1/2 left-1/3 w-48 h-4 bg-amber-500/10 blur-[30px] rounded-full -translate-y-1/2 -z-10" />
    
    <div className="flex items-center justify-between gap-2">
      
      {/* Brand Identity */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <h1 className="text-base font-black tracking-[calc(-0.02em)] uppercase italic leading-none">
            <span className="bg-gradient-to-r from-amber-200 via-white to-slate-400 bg-clip-text text-transparent">
              Celestial
            </span>
            <span 
              className="ml-1 text-transparent" 
              style={{ WebkitTextStroke: '0.3px rgba(255,255,255,0.5)' }}
            >
              Sanctuary
            </span>
          </h1>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="h-[1px] w-4 bg-amber-500/40" />
            <h2 className="text-[6px] font-bold text-amber-500/50 uppercase tracking-[0.6em] leading-none">
              Global Curators
            </h2>
          </div>
        </div>
      </div>

      {/* Aesthetic Metadata */}
      <div className="hidden sm:flex items-center gap-4">
        <div className="h-6 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <p className="text-[8px] font-medium uppercase tracking-[0.2em] flex items-center gap-2">
          <span className="text-slate-500">Treasury Ops</span>
          <span className="w-1 h-1 rounded-full bg-amber-500/40" />
          <span className="text-white font-black italic tracking-normal bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
            Romshaf Venture
          </span>
        </p>
      </div>

    </div>
  </div>
</section>
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Backdrop" 
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-6xl px-6 text-center animate-fade-up">
          <span className="inline-block text-amber-500 text-[10px] font-black uppercase tracking-[0.6em] mb-8">
            Curating Excellence since 2024
          </span>
          <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter leading-[0.85] mb-6">
            ROMSHAF <p>MULTIPURPOSE VENTURE</p>
          </h1>
          <p className="text-xl md:text-3xl font-serif italic text-amber-200/80 tracking-wide max-w-3xl mx-auto">
            Vintages, Spirits & Essential Provisions
          </p>
          
          <div className="mt-12 flex justify-center">
            <Link to="/shop" className="group bg-white text-black text-xs font-black uppercase tracking-[0.2em] px-14 py-6 rounded-full hover:bg-amber-500 transition-all duration-500 flex items-center gap-4">
              Enter The Shop
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30">
          <ChevronDown className="animate-bounce" size={30} />
        </div>
      </section>

      {/* --- TRUST STATS --- */}
      <div className="relative z-20 -mt-16 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0.5 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {[
            { label: 'Private Labels', val: '450+' },
            { label: 'Sourcing', val: 'Global' },
            { label: 'The Circle', val: '12k+' },
            { label: 'Dispatch', val: '24/7' },
          ].map((stat, i) => (
            <div key={i} className="bg-black/40 p-8 text-center hover:bg-white/5 transition-colors cursor-default">
              <div className="text-3xl font-black text-amber-500 mb-1">{stat.val}</div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-zinc-500 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* --- FEATURED GOODS --- */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">The Collection</h2>
              <p className="text-5xl md:text-7xl font-bold tracking-tighter">Provisions</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-amber-400 transition-colors">
              Full Archive <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredGoods.map((item) => (
              <div key={item.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-zinc-900">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors" />
                  
                  {/* ADD TO CART ACTION */}
                  <button 
                    onClick={() => addToCart(item)}
                    className="absolute bottom-6 right-6 bg-white text-black p-5 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-amber-500 shadow-2xl z-30"
                  >
                    <ShoppingBag size={22} />
                  </button>
                </div>
                <div className="mt-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-500">{item.category}</span>
                    <span className="text-xs font-mono text-zinc-500">{item.displayPrice}</span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight group-hover:text-amber-400 transition-colors">{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BENTO LUXURY --- */}
      <section className="pb-40 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 relative h-[400px] rounded-3xl overflow-hidden group border border-white/5 bg-zinc-900/50 p-12 flex flex-col justify-end">
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
              <Wine size={120} />
            </div>
            <h3 className="text-4xl font-black mb-4">Vintner's Circle</h3>
            <p className="text-zinc-400 text-lg max-w-md">Access rare allocations and limited release spirits from our global network of estates.</p>
          </div>
          <div className="h-[400px] rounded-3xl border border-white/5 bg-zinc-900/50 p-12 flex flex-col justify-end hover:bg-amber-500/5 transition-colors">
            <Package size={40} className="text-amber-500 mb-8" />
            <h3 className="text-2xl font-bold mb-4">Global Reach</h3>
            <p className="text-zinc-400">Seamless logistics for the discerning client, delivered with white-glove precision.</p>
          </div>
        </div>
      </section>
    </div>
  );
}