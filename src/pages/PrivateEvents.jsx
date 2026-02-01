import React, { useState } from 'react';
import { Calendar, Users, GlassWater, Clock, ChevronRight, CheckCircle } from 'lucide-react';

export default function PrivateEvents() {
  const [submitted, setSubmitted] = useState(false);

  const eventTypes = [
    { title: 'Private Tasting', desc: 'An intimate journey through our rarest vintages.', icon: <GlassWater /> },
    { title: 'Corporate Gala', desc: 'Premium bar services for high-stakes networking.', icon: <Users /> },
    { title: 'Cellar Curation', desc: 'Consultation for private collectors and home vaults.', icon: <Calendar /> }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <CheckCircle className="w-20 h-20 text-amber-500 mx-auto mb-8" />
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Request Received</h2>
          <p className="text-zinc-500 italic mb-10">Our event concierge will contact you within 24 hours to discuss the finer details.</p>
          <button onClick={() => setSubmitted(false)} className="text-amber-500 font-black uppercase tracking-widest text-xs border-b border-amber-500 pb-1">Submit another request</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h2 className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">Bespoke Experiences</h2>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-8">
              Elevate the <br /><span className="text-amber-500">Moment.</span>
            </h1>
            <p className="text-zinc-400 text-lg font-serif italic leading-relaxed max-w-lg">
              From intimate rooftop tastings in Victoria Island to corporate galas, ROMSHAF provides the spirits and the expertise to make your event legendary.
            </p>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2940&auto=format&fit=crop" 
              alt="Luxury Bar Setup" 
              className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {eventTypes.map((event, i) => (
            <div key={i} className="group p-10 bg-zinc-900/30 border border-white/5 rounded-3xl hover:border-amber-500/50 transition-all">
              <div className="text-amber-500 mb-6 group-hover:scale-110 transition-transform duration-500">
                {React.cloneElement(event.icon, { size: 40 })}
              </div>
              <h3 className="text-xl font-bold uppercase mb-4 tracking-tight">{event.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{event.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-zinc-900/80 rounded-[40px] border border-white/10 p-12 backdrop-blur-xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-black uppercase tracking-widest mb-2">Inquiry Form</h3>
            <p className="text-zinc-500 text-xs uppercase tracking-[0.2em]">Secure your date in the Romshaf calendar</p>
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Full Name</label>
              <input required type="text" className="w-full bg-black border border-white/10 rounded-2xl p-5 focus:border-amber-500 outline-none transition-all" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Email Address</label>
              <input required type="email" className="w-full bg-black border border-white/10 rounded-2xl p-5 focus:border-amber-500 outline-none transition-all" placeholder="john@luxury.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Event Date</label>
              <div className="relative">
                <input required type="date" className="w-full bg-black border border-white/10 rounded-2xl p-5 focus:border-amber-500 outline-none transition-all appearance-none" />
                <Clock className="absolute right-5 top-5 text-zinc-600" size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Guest Count</label>
              <select className="w-full bg-black border border-white/10 rounded-2xl p-5 focus:border-amber-500 outline-none transition-all">
                <option>1 - 10 Guests</option>
                <option>10 - 50 Guests</option>
                <option>50+ Guests</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-4">Special Requests</label>
              <textarea rows="4" className="w-full bg-black border border-white/10 rounded-2xl p-5 focus:border-amber-500 outline-none transition-all" placeholder="Tell us about your vision..."></textarea>
            </div>
            
            <div className="md:col-span-2 pt-6">
              <button type="submit" className="w-full bg-white text-black font-black uppercase tracking-[0.3em] py-6 rounded-full hover:bg-amber-500 transition-all duration-500 flex items-center justify-center gap-4 group">
                Send Request <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}