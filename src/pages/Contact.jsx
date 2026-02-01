import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Send, Truck, MessageSquare, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'logistics',
    orderRef: '' 
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/contact/submit', formData);
      
      if (res.data.status === 'success') {
        setSubmitted(true);
        setFormData({ 
          name: '', email: '', phone: '', subject: '', message: '', 
          category: 'logistics', orderRef: '' 
        });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Transmission failed to reach the vault.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="mb-16">
          <h2 className="text-[10px] font-black text-amber-500 uppercase tracking-[0.8em] mb-4 text-center">Inbound Channel</h2>
          <h1 className="text-6xl font-black text-white text-center uppercase italic tracking-tighter">
            Contact <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>Us</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <div className="space-y-12">
            <div className="space-y-8">
              <ContactInfoItem icon={<Mail size={20}/>} title="Direct Transmission" details={["support@romshaf.com", "cybmanager.dev@gmail.com"]} />
              <ContactInfoItem icon={<Phone size={20}/>} title="Voice Line" details={["+234 8136468012", "+234 9030248223"]} />
              <ContactInfoItem icon={<MapPin size={20}/>} title="Hangar Location" details={["Lagos, Nigeria"]} />
            </div>

            <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 space-y-4">
               <label className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em]">
                Direct Message REF: {formData.orderRef ? `#${formData.orderRef}` : "#RMS-XXXXXX"}
              </label>
              <input 
                type="text" 
                name="orderRef"
                value={formData.orderRef}
                onChange={handleChange}
                placeholder="Enter Manifest ID..." 
                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm font-mono text-white outline-none focus:border-amber-500/50 transition-all"
              />
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest leading-relaxed">
                Communicate directly with our Sanctuary Logistics agents regarding this manifest.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900/40 rounded-[3rem] border border-white/5 p-10 shadow-2xl relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="flex gap-4 p-1 bg-black/50 rounded-2xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, category: 'logistics' })}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-black uppercase text-[9px] tracking-[0.2em] ${
                    formData.category === 'logistics' ? 'bg-amber-500 text-black' : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  <Truck size={14} /> Logistics
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, category: 'whisper' })}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-black uppercase text-[9px] tracking-[0.2em] ${
                    formData.category === 'whisper' ? 'bg-purple-600 text-white' : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  <MessageSquare size={14} /> Whisper
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="AGENT NAME" className="contact-input" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="EMAIL ADDR" className="contact-input" />
              </div>

              <input type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="TRANSMISSION SUBJECT" className="contact-input" />

              <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" placeholder="MESSAGE CONTENT..." className="contact-input resize-none"></textarea>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] transition-all flex items-center justify-center gap-3 ${
                  formData.category === 'logistics' 
                    ? 'bg-amber-500 text-black hover:bg-amber-400' 
                    : 'bg-purple-600 text-white hover:bg-purple-500'
                } shadow-xl shadow-amber-500/5`}
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <><Send size={18} /> Initiate Dispatch</>}
              </button>

              {submitted && <p className="text-emerald-500 text-center text-[10px] font-black uppercase tracking-widest animate-pulse">✓ Dispatch Successful</p>}
              {error && <p className="text-rose-500 text-center text-[10px] font-black uppercase">! {error}</p>}
            </form>
          </div>

        </div>
      </div>

      <style jsx>{`
        .contact-input {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 1rem;
          padding: 1rem 1.25rem;
          color: white;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          outline: none;
          transition: all 0.3s ease;
        }
        .contact-input:focus {
          border-color: rgba(245, 158, 11, 0.5);
          background: rgba(255,255,255,0.06);
        }
      `}</style>
    </div>
  );
}

function ContactInfoItem({ icon, title, details }) {
  return (
    <div className="flex gap-6 group">
      <div className="flex-shrink-0 h-14 w-14 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all duration-500">
        {icon}
      </div>
      <div>
        <h3 className="text-white font-black uppercase tracking-widest text-xs mb-2">{title}</h3>
        {details.map((line, i) => <p key={i} className="text-zinc-500 text-sm font-medium">{line}</p>)}
      </div>
    </div>
  );
}