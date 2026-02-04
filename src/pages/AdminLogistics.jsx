import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { 
  Mail, Package, Trash2, ExternalLink, 
  CheckCircle, Clock, Loader2, ArrowLeft, Truck, MessageSquare, ShieldAlert, Send
} from 'lucide-react';

const AdminLogistics = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('logistics');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/contact/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data.data || []);
    } catch (err) {
      console.error("Failed to load logs", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm("Archive this transmission permanently?")) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/contact/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(messages.filter(m => m._id !== id));
    } catch (err) {
      alert("Archive failed.");
    }
  };

  const handleReply = async (id) => {
    if (!replyText.trim()) {
      alert("Please enter a reply message");
      return;
    }

    setSending(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `http://localhost:5000/api/contact/${id}/reply`,
        { replyMessage: replyText },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      
      setMessages(messages.map(m => 
        m._id === id ? { ...m, status: 'replied', replyMessage: replyText } : m
      ));
      
      setReplyingTo(null);
      setReplyText('');
      alert("✅ Reply sent successfully!");
      
    } catch (err) {
      console.error("Reply failed:", err);
      alert("❌ Failed to send reply: " + (err.response?.data?.message || err.message));
    } finally {
      setSending(false);
    }
  };

  const filteredMessages = messages.filter(m => m.category === activeTab);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-amber-500" size={40} />
        <p className="text-amber-500 font-black uppercase tracking-[0.3em] text-xs">Syncing Command Center...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex justify-between items-center mb-12">
          <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-amber-500 transition-colors group">
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-amber-500/10 transition-colors">
              <ArrowLeft size={18} />
            </div>
            <span className="uppercase text-[10px] font-black tracking-[0.2em]">Return to Dashboard</span>
          </Link>
          
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
            <button 
              onClick={() => setActiveTab('logistics')}
              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'logistics' ? 'bg-amber-500 text-black' : 'text-slate-500 hover:text-white'}`}
            >
              Logistics ({messages.filter(m => m.category === 'logistics').length})
            </button>
            <button 
              onClick={() => setActiveTab('whisper')}
              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'whisper' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' : 'text-slate-500 hover:text-white'}`}
            >
              Whispers ({messages.filter(m => m.category === 'whisper').length})
            </button>
          </div>
        </div>

        <header className="mb-16">
          <div className="flex items-center gap-4 mb-2">
             {activeTab === 'logistics' ? <Truck className="text-amber-500" size={32} /> : <ShieldAlert className="text-purple-500" size={32} />}
             <h1 className="text-5xl font-black italic uppercase tracking-tighter">
                {activeTab === 'logistics' ? 'Logistics Command' : 'Whispers Vault'}
             </h1>
          </div>
          <p className="text-slate-500 text-[10px] tracking-[0.4em] font-bold uppercase">
            {activeTab === 'logistics' ? 'Secure Inbound Transmissions' : 'Encrypted Direct Communications'}
          </p>
        </header>

        <div className="grid gap-6">
          {filteredMessages.map((msg) => (
            <div key={msg._id} className="bg-gradient-to-br from-[#0A0A0A] to-[#050505] border border-white/5 rounded-[2.5rem] p-8 hover:border-amber-500/30 transition-all group relative overflow-hidden">
              
              {msg.status === 'replied' && (
                <div className="absolute top-6 right-6 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle size={12} /> Replied
                </div>
              )}

              <div className="flex flex-wrap justify-between items-start gap-6 relative z-10">
                <div className="flex gap-6">
                  <div className={`w-16 h-16 rounded-3xl flex items-center justify-center border shadow-inner ${activeTab === 'logistics' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-purple-500/10 text-purple-500 border-purple-500/20'}`}>
                    {activeTab === 'logistics' ? <Package size={24} /> : <MessageSquare size={24} />}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-[9px] font-black px-2 py-1 rounded uppercase tracking-widest border ${activeTab === 'logistics' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-purple-500/10 text-purple-500 border-purple-500/20'}`}>
                        {activeTab === 'logistics' ? 'Manifest Inquiry' : 'Direct Whisper'}
                      </span>
                      <h3 className="font-black text-xl text-white tracking-tight">{msg.subject}</h3>
                    </div>
                    <p className="text-slate-500 text-xs flex items-center gap-2 font-bold">
                      <Clock size={14} className="text-amber-500/50" /> {new Date(msg.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button onClick={() => deleteInquiry(msg._id)} className="p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-lg">
                    <Trash2 size={20} />
                  </button>
                  <a href={`mailto:${msg.email}`} className={`px-8 py-4 rounded-2xl text-black hover:bg-white transition-all flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] shadow-lg ${activeTab === 'logistics' ? 'bg-amber-500 shadow-amber-500/20' : 'bg-purple-600 text-white shadow-purple-600/20'}`}>
                    Email <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="mt-8 p-6 bg-white/[0.03] rounded-3xl border border-white/5">
                <p className="text-slate-300 text-sm leading-relaxed italic">"{msg.message}"</p>
              </div>

              {replyingTo === msg._id ? (
                <div className="mt-6 p-6 bg-white/[0.05] rounded-3xl border border-white/10">
                  <label className="block text-xs font-black uppercase tracking-wider text-amber-500 mb-3">
                    Compose Reply
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your reply here..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-all min-h-[120px]"
                  />
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => handleReply(msg._id)}
                      disabled={sending || !replyText.trim()}
                      className="px-6 py-3 bg-amber-500 text-black rounded-xl font-black text-xs uppercase tracking-wider hover:bg-amber-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                      {sending ? 'Sending...' : 'Send Reply'}
                    </button>
                    <button
                      onClick={() => {
                        setReplyingTo(null);
                        setReplyText('');
                      }}
                      className="px-6 py-3 bg-white/5 text-slate-400 rounded-xl font-black text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                msg.status !== 'replied' && (
                  <button
                    onClick={() => setReplyingTo(msg._id)}
                    className="mt-6 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-black text-xs uppercase tracking-wider hover:bg-amber-500 hover:border-amber-500 transition-all flex items-center gap-2"
                  >
                    <MessageSquare size={14} /> Reply to Message
                  </button>
                )
              )}

              {msg.status === 'replied' && msg.replyMessage && (
                <div className="mt-6 p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/20">
                  <label className="block text-xs font-black uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
                    <CheckCircle size={12} /> Your Reply (Sent {new Date(msg.repliedAt).toLocaleString()})
                  </label>
                  <p className="text-slate-300 text-sm leading-relaxed">{msg.replyMessage}</p>
                </div>
              )}

              <div className="mt-6 flex items-center gap-6 border-t border-white/5 pt-6">
                <div className="flex items-center gap-2">
                   <div className={`w-2 h-2 rounded-full animate-pulse ${activeTab === 'logistics' ? 'bg-amber-500' : 'bg-purple-500'}`} />
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">From: {msg.name}</span>
                </div>
                <span className="text-slate-700">•</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 lowercase">
                  <Mail size={12} className="text-slate-600" /> {msg.email}
                </span>
              </div>
            </div>
          ))}

          {filteredMessages.length === 0 && (
            <div className="text-center py-32 border-2 border-dashed border-white/5 rounded-[4rem] bg-white/[0.01]">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-slate-700" size={32} />
              </div>
              <p className="text-slate-500 uppercase tracking-[0.5em] text-[10px] font-black">
                {activeTab === 'logistics' ? 'All manifest logs cleared.' : 'The Whisper Vault is silent.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminLogistics;
