import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Wine, Package, ChevronDown, 
  ShoppingBag, ArrowUpRight, ShieldCheck, Globe, Star 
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
      image: "https://i.pinimg.com/736x/57/a9/5d/57a95d170610c46be05f6248d3b1a023.jpg"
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
      image: "https://i.pinimg.com/736x/79/30/2a/79302a4f75d4c357ddba79aff36fe3cf.jpg"
    },
    {
      id: "prod-004",
      name: "Single Malt Heritage",
      price: 210000,
      displayPrice: "₦210,000",
      category: "Whisky",
      image: "https://i.pinimg.com/736x/19/36/98/193698f5f8a30f8fa196ac94e9006802.jpg"
    }
  ];

  const categories = [
    { id: 'c1', title: 'Wines', subtitle: 'Rare & curated', image: 'https://i.pinimg.com/736x/57/a9/5d/57a95d170610c46be05f6248d3b1a023.jpg' },
    { id: 'c2', title: 'Spirits', subtitle: 'Premium selections', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=800&auto=format&fit=crop' },
    { id: 'c3', title: 'Provisions', subtitle: 'Kitchen essentials', image: 'https://i.pinimg.com/1200x/5d/dc/90/5ddc90f2bef1e692f06a129e63441bf9.jpg' },
    { id: 'c4', title: 'Drinks', subtitle: 'Juices & sodas', image: 'https://i.pinimg.com/736x/b4/d2/38/b4d23827f3784e708c1ce636569737e8.jpg' },
    { id: 'c5', title: 'Beer', subtitle: 'Local & craft', image: 'https://i.pinimg.com/736x/90/00/de/9000de9c58a6579214e23aac9792ce4e.jpg' },
    { id: 'c6', title: 'Coffee & Tea', subtitle: 'Daily brews', image: 'https://i.pinimg.com/736x/07/e9/99/07e99903759795bc3d0de1c0e7612deb.jpg' },
    { id: 'c7', title: 'Snacks', subtitle: 'Bites & treats', image: 'https://i.pinimg.com/736x/12/5d/0a/125d0a435d6af99745eceae5c19f2b9d.jpg' },
    { id: 'c8', title: 'Gifts', subtitle: 'Perfect presents', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop' },
    { id: 'c9', title: 'Household', subtitle: 'Home essentials', image: 'https://i.pinimg.com/1200x/da/5a/dc/da5adcd25bc016002af381ababa2f068.jpg' },
    { id: 'c10', title: 'Wellness', subtitle: 'Health & selfcare', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=800&auto=format&fit=crop' }
  ];

  const heroCardImages = [
    'https://i.pinimg.com/736x/72/68/79/72687911f62be2cac59ee89d7b475ff4.jpg',
    'https://i.pinimg.com/736x/fd/4a/53/fd4a53edc87a7a5f3906eeafa8dd0945.jpg',
    'https://i.pinimg.com/736x/61/2f/03/612f03acca42ac30bbe65bc98a75fbce.jpg',
    'https://i.pinimg.com/736x/30/34/80/3034803e181fda556892713ef0d9931f.jpg',
    'https://i.pinimg.com/1200x/8d/17/db/8d17db39e769ea89a11d9b2ab2418672.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPpKjO13dMak2pjojBBsc2pgfnT8lV0pWSgA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGqcV6fLkK8aaGIdR6b4DXMHS2VE0I6BWAaw&s',
    'https://i.pinimg.com/1200x/6b/d3/9c/6bd39c3db371e8013093f2940f4ba22e.jpg',
    'https://i.pinimg.com/736x/24/21/b2/2421b24b22f4eae1eff66d34ca9a34cc.jpg',
    'https://i.pinimg.com/1200x/6a/b3/03/6ab303704500ab2b434252988040e9c9.jpg',
    'https://i.pinimg.com/1200x/c7/aa/29/c7aa29f916e038558d01fe2bf1be0a00.jpg',
    'https://i.pinimg.com/736x/18/e0/53/18e053243abb09cc32619bc037850ff7.jpg',
    'https://i.pinimg.com/736x/76/b7/b9/76b7b95ad3f5e692ed462efa2d5348fb.jpg',
    'https://i.pinimg.com/736x/87/67/7a/87677a86e9e1d8c7436da0e61ff7e63f.jpg',
    'https://scontent.fiba2-1.fna.fbcdn.net/v/t39.30808-6/486390736_1108075664692118_8954437769767246669_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Sa-42Z9dWicQ7kNvwEqgr2H&_nc_oc=AdksR6phQ_kkcJTCoKqRq4eZSugjNF9-BEPzPmv1oristIv3mAeG5iybqrAp1Id01p4&_nc_zt=23&_nc_ht=scontent.fiba2-1.fna&_nc_gid=Q0vgMATbynDYeVoSTu1qjg&oh=00_AfpQSONWBd3ATi0M0S4_qG1aovs0mxiX5sD-U3OTALy7hQ&oe=697E4881',
    'https://i.pinimg.com/736x/0c/b1/87/0cb187a3154ff1b670bd474e50edcccd.jpg',
    'https://i.pinimg.com/736x/af/3a/14/af3a14ded5ff31ac528ab5a41b864cc2.jpg',
    'https://i.pinimg.com/736x/3b/70/78/3b70780dec7fd591ef157b02d26fb94d.jpg',
    'https://i.pinimg.com/1200x/1f/df/29/1fdf2913dff48db4033f92121a2a8326.jpg',
    'https://www-konga-com-res.cloudinary.com/image/upload/f_auto,fl_lossy,dpr_auto,q_auto,w_1920/media/catalog/product/I/X/203353_1664881659.jpg',
    'https://i.pinimg.com/736x/d4/8c/1f/d48c1f2f0906e9c0442f45306d76a01d.jpg',
    'https://i.pinimg.com/736x/d1/97/d0/d197d02495107c6be86552214e40b2fc.jpg',
    'https://i.pinimg.com/736x/5c/b2/a1/5cb2a1831a3b24a9bb507039b60e5d09.jpg',
    'https://i.pinimg.com/1200x/62/39/9d/62399da671eeca102173422543c49514.jpg',
    'https://i.pinimg.com/736x/77/27/9d/77279d3ef6103dc95e417989b6f0324e.jpg',
    'https://i.pinimg.com/1200x/5d/79/5b/5d795b637fc8be76371a1739c9b6a7a0.jpg',
    'https://i.pinimg.com/1200x/7b/19/f3/7b19f3b04bd0deaee3a9f795fa1754f8.jpg',
    'https://i.pinimg.com/1200x/5d/dc/90/5ddc90f2bef1e692f06a129e63441bf9.jpg',
    'https://i.pinimg.com/736x/4a/e9/00/4ae900303a9b6568ff2a3320ab1c7f10.jpg',
    'https://i.pinimg.com/1200x/51/db/9b/51db9b257d1c151741e55a1a53a407f2.jpg',
    'https://i.pinimg.com/1200x/2a/0e/29/2a0e290d4f4aeb093b0e405022350aaf.jpg',
    'https://i.pinimg.com/1200x/31/8a/59/318a593a93e57f98eb2b88d1c25a9083.jpg',
    'https://i.pinimg.com/1200x/d1/86/13/d18613ff4478b75fe4aab59f49d3e2f6.jpg',
    'https://i.pinimg.com/1200x/0c/00/c3/0c00c3e116c48e5f31131c476cad52de.jpg',
    'https://i.pinimg.com/1200x/9f/1d/4a/9f1d4a10ea673ef2a27e1bacd228190e.jpg',
    'https://i.pinimg.com/736x/d2/fc/5c/d2fc5c00b39d80f8824701b0a593b5f7.jpg',
    'https://i.pinimg.com/1200x/b8/b8/f7/b8b8f784ca79630cf2916419e82683a5.jpg',
    'https://i.pinimg.com/736x/b9/ed/16/b9ed16a5881c40237a3cdb488885f52b.jpg',
    'https://i.pinimg.com/736x/d0/16/1a/d0161ad919c84845ad726102b7cf489b.jpg',
    'https://i.pinimg.com/736x/38/3a/c5/383ac5a8a103b3ef643a0fc27e3022dd.jpg',
    'https://i.pinimg.com/736x/6b/a7/51/6ba75196cf0565f4b2c475894bf88144.jpg',
    'https://i.pinimg.com/1200x/b6/a1/d0/b6a1d008d2497bbba1f73c5ce8131dd2.jpg',
    'https://i.pinimg.com/1200x/13/26/15/13261565c2c2f2c2e60e668b1a576df9.jpg',
    'https://i.pinimg.com/736x/4e/e2/16/4ee216266150bd604cf1d9be55f83ee2.jpg',
    'https://i.pinimg.com/736x/24/8b/fe/248bfe97a40fa67823de1b4f84c8adc7.jpg'
 
  ];

  const imageFallback = 'https://via.placeholder.com/800x600?text=Image+Unavailable';

  return (
    <div className="min-h-screen bg-[#020205] text-white selection:bg-amber-400 selection:text-black font-sans">
      
      {/* --- CSS Animations --- */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes ken-burns {
          from { transform: scale(1); }
          to { transform: scale(1.12); }
        }
        .animate-ken-burns {
          animation: ken-burns 25s ease-in-out infinite alternate;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeInUp 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />

      {/* --- 1. HERO SECTION --- */}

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
            className="w-full h-full object-cover animate-ken-burns opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#020205]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 blur-[150px] rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-7xl px-6 text-center animate-fade-up">
          <div className="flex flex-col items-center">
            <div className="mb-8 flex items-center gap-4 px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full">
               <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-[0.6em] text-amber-200">
                 Celestial Sanctuary Established 2024
               </span>
            </div>

            <h1 className="text-7xl md:text-[12rem] font-black tracking-tighter leading-[0.75] mb-4">
              ROMSHAF
            </h1>
            
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12 mb-12">
               <span className="text-transparent italic font-black text-2xl md:text-5xl uppercase" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>
                 Multipurpose
               </span>
               <div className="h-px w-12 bg-amber-500/50 hidden md:block" />
               <span className="text-white font-black text-2xl md:text-5xl uppercase tracking-tighter">
                 Venture
               </span>
            </div>

            <p className="text-lg md:text-xl font-medium text-slate-400 tracking-[0.2em] uppercase max-w-2xl mb-12">
              Curators of <span className="text-white">Rare Vintages</span>, <span className="text-white">Elite Spirits</span> & <span className="text-white">Essential Provisions</span>
            </p>
            
            <Link to="/shop" className="group bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] px-12 py-6 rounded-full hover:bg-amber-500 transition-all duration-500 flex items-center gap-4">
              Enter The Vault
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
          <ChevronDown className="animate-bounce" size={30} />
        </div>
      </section>

      {/* --- 2. TRUST STATS --- */}
      <div className="relative z-20 -mt-12 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 bg-[#0A0A0F]/80 backdrop-blur-3xl border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
          {[
            { label: 'Rare Artifacts', val: '500+', icon: Star },
            { label: 'Global Sourcing', val: 'Estates', icon: Globe },
            { label: 'Client Base', val: '12k+', icon: ShieldCheck },
            { label: 'Express Logistics', val: '24/7', icon: Package },
          ].map((stat, i) => (
            <div key={i} className="p-10 text-center border-r border-white/5 last:border-r-0 hover:bg-white/5 transition-colors group">
              <stat.icon size={16} className="mx-auto mb-4 text-amber-500/50 group-hover:text-amber-500 transition-colors" />
              <div className="text-3xl font-black text-white mb-1 tracking-tighter italic">{stat.val}</div>
              <div className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* --- 3. TECHNOLOGY PROVIDER SERVICES --- */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-lg border border-white/10 rounded-[4rem] p-8 md:p-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center shadow-3xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">Our Capabilities</h2>
              <h3 className="text-4xl md:text-6xl font-black leading-tight">
                Services for <span className="text-amber-200">Technology Providers</span>
              </h3>
            </div>
            
            <p className="text-slate-400 text-lg leading-relaxed">
              We enable technology providers to focus on product adoption — without worrying about integration and customer onboarding issues.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Integration Development', 'Whitelabel Helpdesk', 'Consultancy', 'Marketplace Management'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-sm font-bold tracking-wider text-slate-200">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" /> {item}
                </li>
              ))}
            </ul>

            <Link to="/services" className="inline-flex items-center gap-4 px-8 py-4 bg-amber-600 text-white font-black text-[10px] uppercase tracking-widest rounded-full hover:bg-amber-500 transition-all group">
              Find out more <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="w-56 h-72 rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-[-4deg]">
              <img src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop" alt="Display" className="w-full h-full object-cover" />
            </div>
            <div className="w-56 h-72 rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-[4deg] -mt-12">
              <img src="https://i.pinimg.com/1200x/73/c7/06/73c70674f0cb38c61fe0a156161a1246.jpg" alt="Display" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. CATEGORY GRID --- */}
      <section id="categories-target" className="py-20 px-8 scroll-mt-24">
  <div className="max-w-7xl mx-auto">
    <div className="flex justify-between items-end mb-16 border-b border-white/5 pb-8">
      <div>
        <h2 className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mb-2">Explore</h2>
        <p className="text-4xl md:text-5xl font-black tracking-tighter italic">Shop By Category</p>
      </div>
      <div className="hidden md:block text-xs font-bold uppercase tracking-[0.2em] text-zinc-600">
        Curated for every discerning need
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {categories.map((col, i) => (
        <div key={col.id} className="animate-fade-up group bg-white/5 rounded-3xl overflow-hidden border border-white/5 hover:border-amber-500/30 transition-all">
          <div className="relative h-64 overflow-hidden">
            <img src={col.image} alt={col.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-xl font-black text-white">{col.title}</h3>
              <p className="text-[10px] uppercase font-bold text-amber-400 tracking-widest">{col.subtitle}</p>
            </div>
          </div>
          <div className="p-4 bg-black/40">
            <Link to={`/products?category=${encodeURIComponent(col.title)}`} className="block w-full text-center py-3 bg-white/5 hover:bg-white text-[10px] font-black uppercase tracking-widest text-white hover:text-black rounded-xl transition-all">
              Browse
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* --- 5. FEATURED GOODS --- */}
      <section className="py-32 px-8 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">The Collection</h2>
              <p className="text-5xl md:text-7xl font-black tracking-tighter">Provisions</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-amber-400 transition-colors">
              Full Archive <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {featuredGoods.map((item) => (
              <div key={item.id} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
                  
                  <button 
                    onClick={() => addToCart(item)}
                    className="absolute bottom-8 right-8 bg-white text-black p-5 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-amber-500 shadow-2xl z-30"
                  >
                    <ShoppingBag size={22} />
                  </button>
                </div>
                <div className="mt-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-500">{item.category}</span>
                    <span className="text-sm font-mono text-zinc-400">{item.displayPrice}</span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight group-hover:text-amber-400 transition-colors">{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. FEATURED PICKS (Visual Feed) --- */}
<section className="py-24 px-8">
  <div className="max-w-7xl mx-auto">
    <div className="flex items-center gap-4 mb-12">
      <div className="h-px flex-1 bg-white/10" />
      <h4 className="text-[10px] text-amber-300 font-black uppercase tracking-[0.5em]">Visual Inspirations</h4>
      <div className="h-px flex-1 bg-white/10" />
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {heroCardImages.map((src, i) => (
        <button 
          key={i} 
          onClick={() => {
            const element = document.getElementById('categories-target');
            if (element) {
              // This is the specific command that moves the page
              element.scrollIntoView({ behavior: 'smooth' });
            } else {
              console.error("Target section not found!");
            }
          }}
          className="group relative block rounded-2xl overflow-hidden shadow-lg bg-zinc-900/30 border border-white/5 w-full text-left"
        >
          <div className="relative aspect-[4/5]">
            <img 
              src={src} 
              alt={`Inspiration ${i + 1}`} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-[10px] font-black uppercase tracking-widest border border-white/20 px-4 py-2 bg-black/40 backdrop-blur-sm">
                Shop Category
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  </div>
</section>

      {/* --- 7. BENTO LUXURY FOOTER SECTION --- */}
      <section className="pb-40 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 relative h-[450px] rounded-[3rem] overflow-hidden group border border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent p-12 md:p-20 flex flex-col justify-end">
            <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
              <Wine size={200} />
            </div>
            <h3 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">Vintner's Circle</h3>
            <p className="text-zinc-400 text-xl max-w-lg leading-relaxed">
              Access rare allocations and limited release spirits from our global network of estates.
            </p>
          </div>
          <div className="h-[450px] rounded-[3rem] border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent p-12 flex flex-col justify-end hover:bg-amber-500/5 transition-all">
            <Package size={50} className="text-amber-500 mb-10" />
            <h3 className="text-3xl font-bold mb-6 tracking-tight">Global Reach</h3>
            <p className="text-zinc-400 leading-relaxed">
              Seamless logistics for the discerning client, delivered with white-glove precision.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}