import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WhisperReplyModal from '../components/WhisperReplyModal';

export default function WhisperVault() {
  const [whispers, setWhispers] = useState([]);
  const [selectedWhisper, setSelectedWhisper] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadWhispers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/messages', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setWhispers(res.data.whispers || []); 
    } catch (err) {
      console.error("Vault sync failed", err);
      setWhispers([]); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadWhispers(); }, []);

  const handleReplyTransmission = async (id, text) => {
    try {
      await axios.post(`http://localhost:5000/api/admin/messages/${id}/reply`, 
        { replyMessage: text }, 
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }}
      );
      loadWhispers();
      setSelectedWhisper(null);
      alert("Encrypted reply sent successfully.");
    } catch (err) {
      alert("Transmission failed.");
    }
  };

  return (
    <div className="p-8 bg-slate-950 min-h-screen text-slate-100">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-purple-500 uppercase tracking-widest leading-none">Whisper Vault</h2>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em] mt-2">Secure Inbound Transmissions</p>
      </div>
      
      {loading ? (
        <div className="flex items-center gap-3 text-purple-500 animate-pulse font-bold tracking-widest">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-ping" />
          DECRYPTING VAULT...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whispers && whispers.length > 0 ? (
            whispers.map((msg) => (
              <div key={msg._id} className="group bg-white/5 border border-white/10 p-6 rounded-3xl hover:border-purple-500/50 hover:bg-white/[0.07] transition-all duration-500 shadow-xl">
                
                <div className="flex justify-between items-start mb-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider w-fit">
                      Secure Whisper
                    </span>
                    <span className={`text-[8px] font-black uppercase tracking-tighter px-2 py-0.5 rounded w-fit ${
                      msg.status === 'replied' 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}>
                      {msg.status === 'replied' ? '✓ Transmitted' : '● Inbound'}
                    </span>
                  </div>
                  <span className="text-slate-600 text-[10px] font-mono">{new Date(msg.createdAt).toLocaleDateString()}</span>
                </div>

                <div className="mb-6">
                  <p className="text-white font-black text-lg tracking-tight mb-1">{msg.name}</p>
                  <p className="text-purple-400/60 text-xs font-medium truncate">{msg.email}</p>
                </div>

                <p className="text-slate-400 text-sm mb-8 line-clamp-3 italic leading-relaxed">
                  "{msg.message}"
                </p>

                <button 
                  onClick={() => setSelectedWhisper(msg)} 
                  className="w-full py-3 bg-purple-600/10 border border-purple-500/20 text-purple-400 rounded-xl font-black text-[10px] tracking-[0.2em] hover:bg-purple-600 hover:text-white transition-all duration-300"
                >
                  OPEN TRANSMISSION
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full py-32 text-center border-2 border-dashed border-white/5 rounded-[40px]">
               <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">The Whisper Vault is currently silent.</p>
            </div>
          )}
        </div>
      )}

      {selectedWhisper && (
        <WhisperReplyModal 
          message={selectedWhisper} 
          onClose={() => setSelectedWhisper(null)} 
          onReplySent={handleReplyTransmission} 
        />
      )}
    </div>
  );
}