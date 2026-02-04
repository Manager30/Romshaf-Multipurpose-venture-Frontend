import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Send, Trash2, Loader2, Package, AlertCircle } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminLogistics() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('logistics');
  const [logistics, setLogistics] = useState([]);
  const [whispers, setWhispers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');

      const [logisticsRes, whispersRes] = await Promise.all([
        axios.get(`${API_URL}/api/logistics/all`, {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: { messages: [] } })),
        axios.get(`${API_URL}/api/contact/all`, {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: { messages: [] } }))
      ]);

      setLogistics(logisticsRes.data.messages || []);
      
      const allWhispers = whispersRes.data.messages || [];
      setWhispers(allWhispers.filter(m => m.category !== 'logistics'));
      
    } catch (error) {
      console.error('Load messages error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    
    setSending(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/api/logistics/create`, 
        { text: newMessage, refId: 'ADMIN-BROADCAST' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setNewMessage('');
      loadMessages();
    } catch (error) {
      console.error('Send error:', error);
      alert('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/api/logistics/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadMessages();
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505] text-white p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link 
            to="/admin-dashboard" 
            className="flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-bold">Return to Dashboard</span>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveTab('logistics')}
            className={`px-6 py-3 rounded-t-xl font-bold transition-all ${
              activeTab === 'logistics' 
                ? 'bg-amber-500 text-black' 
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            Logistics ({logistics.length})
          </button>
          <button
            onClick={() => setActiveTab('whispers')}
            className={`px-6 py-3 rounded-t-xl font-bold transition-all ${
              activeTab === 'whispers' 
                ? 'bg-purple-500 text-black' 
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            Whispers ({whispers.length})
          </button>
        </div>

        {/* Logistics Tab */}
        {activeTab === 'logistics' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
              <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
                <Package className="text-amber-500" size={28} />
                Logistics Command
              </h2>
              <p className="text-zinc-400 text-sm mb-6">Secure Inbound Transmissions</p>

              <div className="space-y-4">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type logistics message..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 h-32 resize-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={sending || !newMessage.trim()}
                  className="w-full bg-amber-500 text-black py-4 rounded-xl font-black uppercase tracking-widest hover:bg-amber-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {sending ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                  {sending ? 'Transmitting...' : 'Send Message'}
                </button>
              </div>
            </div>

            {/* Messages List */}
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-20">
                  <Loader2 className="animate-spin text-amber-500 mx-auto mb-4" size={48} />
                  <p className="text-zinc-500">Loading messages...</p>
                </div>
              ) : logistics.length > 0 ? (
                logistics.map((msg) => (
                  <div key={msg._id} className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-lg">{msg.name || 'Admin'}</p>
                        <p className="text-xs text-zinc-500">{new Date(msg.createdAt).toLocaleString()}</p>
                      </div>
                      <button
                        onClick={() => handleDelete(msg._id)}
                        className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-white">{msg.message}</p>
                    {msg.refId && (
                      <p className="text-xs text-amber-500 mt-2">REF: {msg.refId}</p>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                  <AlertCircle className="mx-auto text-zinc-600 mb-4" size={48} />
                  <p className="text-zinc-500 text-lg">All manifest logs cleared.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Whispers Tab */}
        {activeTab === 'whispers' && (
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-20">
                <Loader2 className="animate-spin text-purple-500 mx-auto mb-4" size={48} />
                <p className="text-zinc-500">Loading whispers...</p>
              </div>
            ) : whispers.length > 0 ? (
              whispers.map((msg) => (
                <div key={msg._id} className="bg-purple-900/20 border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold text-lg">{msg.name}</p>
                      <p className="text-sm text-zinc-400">{msg.email}</p>
                      <p className="text-xs text-zinc-500 mt-1">{new Date(msg.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <p className="text-white">{msg.message}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                <AlertCircle className="mx-auto text-zinc-600 mb-4" size={48} />
                <p className="text-zinc-500 text-lg">No whispers received yet</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}