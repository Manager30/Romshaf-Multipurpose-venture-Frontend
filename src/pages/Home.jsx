import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ShoppingBag, Package, Truck, Headphones, Globe } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { addToCart } = useCart();

  // ALL 50+ Product Images from your URLs
  const visualizedProducts = [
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
    'https://i.pinimg.com/736x/a0/0e/b1/a00eb14a75b115f5713957a52791c79c.jpg',
    'https://i.pinimg.com/1200x/58/45/0b/58450b30c3b49c825fa4b4f7c33dc42a.jpg',
    'https://i.pinimg.com/1200x/68/7c/e6/687ce665ae7189fd4ac372fe2fcceb75.jpg',
    'https://i.pinimg.com/1200x/5e/14/69/5e1469e98475c79812f9d9420b9b3897.jpg',
    'https://i.pinimg.com/736x/a2/c4/95/a2c4956de1738d7bd5831ffb43524c78.jpg',
    'https://i.pinimg.com/1200x/1d/cd/82/1dcd82f457f021eb423465c2825a6eec.jpg',
    'https://i.pinimg.com/736x/38/a9/53/38a9539f6edf2974b7df6dc178b544f0.jpg',
    'https://i.pinimg.com/736x/71/b9/7b/71b97b5c95fcca40ed7d2ce78f0f30e5.jpg',
    'https://i.pinimg.com/1200x/92/c1/21/92c1212001857aab518d6978f7ab6309.jpg',
    'https://i.pinimg.com/1200x/8d/f8/b7/8df8b7478889ee6d2dfd989d3fa692ca.jpg',
    'https://i.pinimg.com/1200x/c7/aa/29/c7aa29f916e038558d01fe2bf1be0a00.jpg',
    'https://i.pinimg.com/736x/18/e0/53/18e053243abb09cc32619bc037850ff7.jpg',
    'https://i.pinimg.com/736x/76/b7/b9/76b7b95ad3f5e692ed462efa2d5348fb.jpg',
    'https://i.pinimg.com/736x/87/67/7a/87677a86e9e1d8c7436da0e61ff7e63f.jpg',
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
    'https://i.pinimg.com/736x/24/8b/fe/248bfe97a40fa67823de1b4f84c8adc7.jpg',
    'https://i.pinimg.com/736x/2e/eb/60/2eeb6076ef39487efdee641962c4dbd4.jpg',
    'https://i.pinimg.com/1200x/ee/5b/e9/ee5be97141e019b5e3ba8916a0c156c2.jpg'
  ];

  const categories = [
    { name: 'Provisions', image: 'https://i.pinimg.com/1200x/99/2b/63/992b6308cec94e981d0fde94d3663474.jpg', link: '/shop' },
    { name: 'Provisions', image: 'https://i.pinimg.com/736x/b9/24/e8/b924e81fe138a2350ab0958c1e342895.jpg', link: '/shop' },
    { name: 'Cereals', image: 'https://i.pinimg.com/1200x/37/67/14/376714887527ea368052d4d7bce0f6ed.jpg', link: '/shop' },
    { name: 'Beverages', image: 'https://i.pinimg.com/1200x/be/7e/10/be7e100d7e72da9b31b9c21cc089dcb0.jpg', link: '/shop' },
    { name: 'Spirits', image: 'https://i.pinimg.com/1200x/73/c7/06/73c70674f0cb38c61fe0a156161a1246.jpg', link: '/shop' },
    { name: 'Groceries', image: 'https://i.pinimg.com/1200x/f6/ee/86/f6ee86c6ecaf40a6cf3cc79ac30ac870.jpg', link: '/shop' },
    { name: 'Wine', image: 'https://i.pinimg.com/736x/9e/3d/3c/9e3d3c48fd4801938dd9f7ffe0b0f4db.jpg', link: '/shop' },
    { name: 'Coffee', image: 'https://i.pinimg.com/736x/4e/60/23/4e602362e96f7e6f3e7de1fd5171174f.jpg', link: '/shop' },
    { name: 'Ocado', image: 'https://i.pinimg.com/736x/81/59/d4/8159d45c7da6e7adfa80a9ea94347223.jpg', link: '/shop' },
    { name: 'Toiletres', image: 'https://i.pinimg.com/736x/fb/43/54/fb435481a2405cee3a7cdd9fa62ab187.jpg', link: '/shop' },
  ];

  const services = [
    { icon: Package, title: 'Integration Development', desc: 'We enable technology providers to focus on product adoption through worry-free integration.' },
    { icon: Truck, title: 'Whitelabel Helpdesk', desc: 'Seamless customer support for your technology platform.' },
    { icon: Headphones, title: 'Consulting', desc: 'Expert guidance for marketplace management and growth.' },
    { icon: ShoppingBag, title: 'Marketplace Management', desc: 'End-to-end marketplace operations and optimization.' }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      
      <section className="max-w-7xl mx-auto px-6 relative">
        <div className="relative py-2 border-b border-white/5 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent px-4">
          <div className="absolute top-1/2 left-1/3 w-48 h-4 bg-amber-500/10 blur-[30px] rounded-full -translate-y-1/2 -z-10" />
          
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <h1 className="text-base font-black tracking-tight uppercase italic leading-none">
                  <span className="bg-gradient-to-r from-amber-200 via-white to-slate-400 bg-clip-text text-transparent">
                    Celestial
                  </span>
                  <span className="ml-1 text-transparent" style={{ WebkitTextStroke: '0.3px rgba(255,255,255,0.5)' }}>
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
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format" 
            alt="Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-6xl px-6 text-center">
          <h1 className="text-5xl md:text-[9rem] font-black tracking-tighter leading-[0.85] mb-4">
            ROMSHAF
            <p className="text-3xl md:text-6xl mt-4 font-bold">MULTIPURPOSE VENTURE</p>
          </h1>
          <p className="text-lg md:text-2xl text-amber-200/80 italic mb-8">
            CURATORS OF RARE VINTAGES, ELITE SPIRITS & ESSENTIAL PROVISIONS
          </p>
          
          <Link to="/shop" className="inline-flex items-center gap-4 bg-white text-black px-12 py-5 rounded-full font-black uppercase text-sm hover:bg-amber-500 transition-all">
            Explore Collection <ArrowRight size={20} />
          </Link>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <ChevronDown className="animate-bounce text-white/50" size={32} />
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              Services for <span className="text-amber-500">Technology Providers</span>
            </h2>
            <p className="text-zinc-400 text-base md:text-lg max-w-3xl">
              We enable technology providers to focus on product adoption through worry-free integration and customer onboarding issues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="bg-zinc-900 border border-white/10 rounded-2xl p-6 hover:border-amber-500/50 transition-all group">
                <service.icon className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 bg-[#050505] overflow-hidden">
  <div className="max-w-[1440px] mx-auto">
    
    <div className="text-center mb-10 relative">
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-orange-500/10 blur-[80px] rounded-full"></div>
      <h2 className="text-3xl md:text-5xl font-black mb-2 tracking-tighter text-white uppercase italic">
        Shop <span className="text-orange-500">Categories</span>
      </h2>
      <p className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-[0.3em]">
        Premium Selection • Curated Quality
      </p>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      {categories.map((cat, i) => (
        <div 
          key={i}
          className="group relative h-[280px] md:h-[350px] overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 transition-all duration-500 hover:border-orange-500/40"
        >
          <img 
            src={cat.image}
            alt={cat.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

          <div className="absolute inset-0 p-4 flex flex-col justify-end">
            <h3 className="text-lg md:text-xl font-black text-white uppercase italic mb-1 transform transition-transform duration-300 group-hover:-translate-y-1">
              {cat.name}
            </h3>
            
            <p className="text-zinc-300 text-[9px] md:text-[10px] leading-tight opacity-0 group-hover:opacity-100 transition-all duration-300 mb-3 line-clamp-2">
              {cat.name.toLowerCase() === 'provisions' 
                ? "Top-tier daily essentials for your home."
                : `Hand-picked premium ${cat.name.toLowerCase()} items.`}
            </p>

            <Link 
              to={cat.link}
              className="w-full py-2 bg-white text-black text-[9px] font-bold uppercase tracking-widest text-center rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-orange-500 hover:text-white"
            >
              Shop Now
            </Link>
          </div>

          <div className="absolute top-0 -left-[100%] w-full h-full bg-white/5 skew-x-[-30deg] transition-all duration-700 group-hover:left-[200%]"></div>
        </div>
      ))}
    </div>
  </div>
</section>

      <section className="py-24 md:py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-500">
                VISUALIZED
              </span> COLLECTION
            </h2>
            <p className="text-zinc-400 text-base md:text-lg">Discover our extensive product range</p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 md:gap-3">
            {visualizedProducts.map((img, i) => (
              <Link
                key={i}
                to="/shop"
                className="group relative aspect-square overflow-hidden rounded-lg bg-zinc-900 border border-white/5 hover:border-amber-500/50 transition-all"
              >
                <img 
                  src={img}
                  alt={`Product ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/shop" 
              className="inline-flex items-center gap-3 bg-amber-500 text-black px-10 py-4 rounded-full font-black uppercase text-sm hover:bg-amber-400 transition-all"
            >
              View Full Collection <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gradient-to-r from-amber-500/10 to-rose-500/10 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <Globe className="w-16 h-16 text-amber-500 mx-auto mb-6" />
          <h3 className="text-3xl md:text-5xl font-black mb-4">GLOBAL REACH</h3>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Seamless logistics for the discerning client, delivered with white-glove precision worldwide.
          </p>
        </div>
      </section>
    </div>
  );
}