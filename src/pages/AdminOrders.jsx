import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Package, 
  Search, 
  Truck, 
  ShieldCheck, 
  TrendingUp, 
  RefreshCcw, 
  ExternalLink,
  Trash2,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import SEO from '../components/SEO';

const AdminOrders = () => {
  const [data, setData] = useState({ transactions: [], totalRevenue: 0, paidCount: 0 });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const getProgress = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid': return 25;
      case 'processing': return 50;
      case 'shipped': return 75;
      case 'delivered': return 100;
      default: return 10;
    }
  };

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/orders/admin/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(response.data);
    } catch (err) {
      console.error("Fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAdminData(); }, []);

  const updateStatus = async (mongoId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/orders/${mongoId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      fetchAdminData(); 
    } catch (err) {
      alert("Update failed. Check sanctuary link.");
    }
  };

  const filtered = (data.transactions || []).filter(t => {
    const matchesSearch = 
      t.id?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      t.customer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === 'all' || t.status?.toLowerCase() === filter.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  if (loading) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-cyan-500" size={40} />
      <p className="text-cyan-500 font-mono tracking-[0.3em] text-[10px] animate-pulse">SYNCHRONIZING WITH SANCTUARY VAULT...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-10 font-sans">
      <SEO title="Admin Authority | Master Manifest" />
      
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] backdrop-blur-md">
            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Total Revenue</p>
            <h2 className="text-4xl font-black text-emerald-400">₦{data.totalRevenue?.toLocaleString()}</h2>
            <div className="flex items-center gap-2 mt-2 text-emerald-500/50 text-[10px] font-bold">
              <TrendingUp size={14} /> +12.5% PERFORMANCE GAIN
            </div>
          </div>
          
          <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] backdrop-blur-md">
            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Active Manifests</p>
            <h2 className="text-4xl font-black text-white">{data.paidCount}</h2>
            <div className="flex items-center gap-2 mt-2 text-cyan-500/50 text-[10px] font-bold">
              <CheckCircle2 size={14} /> SYSTEM SECURED
            </div>
          </div>

          <div className="bg-cyan-500 p-8 rounded-[2.5rem] flex items-center justify-between group hover:bg-white transition-all duration-500">
            <div>
              <h2 className="text-black text-2xl font-black uppercase leading-none">Admin<br/>Authority</h2>
              <p className="text-black/60 text-[10px] font-bold uppercase mt-2">Protocol: Level 5</p>
            </div>
            <ShieldCheck className="text-black group-hover:rotate-12 transition-transform" size={40} />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-8 bg-white/5 p-6 rounded-[2rem] border border-white/10 backdrop-blur-sm">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Filter by ID or Client Identity..." 
              className="w-full bg-black/40 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm outline-none focus:border-cyan-500 transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center">
            {['all', 'paid', 'processing', 'shipped', 'delivered'].map((f) => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-cyan-500 text-black' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
              >
                {f}
              </button>
            ))}
            <button onClick={fetchAdminData} className="p-2 text-cyan-500 hover:rotate-180 transition-all duration-500">
              <RefreshCcw size={18} />
            </button>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-[10px] text-slate-500 uppercase tracking-[0.3em] bg-white/[0.02]">
                <tr>
                  <th className="px-8 py-6">Manifest ID</th>
                  <th className="px-8 py-6">Client Identity</th>
                  <th className="px-8 py-6">Logistics Control</th>
                  <th className="px-8 py-6">Visual Progress</th>
                  <th className="px-8 py-6 text-right">Acquisition Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((order) => (
                  <tr key={order._id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-8 font-mono text-cyan-500 text-sm italic">#{order.id}</td>
                    <td className="px-8 py-8">
                      <p className="font-bold text-base">{order.customer}</p>
                      <p className="text-[10px] text-slate-500 tracking-wider uppercase mt-1">{order.email}</p>
                    </td>
                    <td className="px-8 py-8">
                      <select 
                        value={order.status} 
                        onChange={(e) => updateStatus(order._id, e.target.value)}
                        className={`bg-black border border-white/20 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer transition-all ${
                          order.status?.toLowerCase() === 'delivered' ? 'text-emerald-400 border-emerald-400/30' : 'text-amber-500 border-amber-500/30'
                        }`}
                      >
                        <option value="Paid">PAID</option>
                        <option value="Processing">PROCESSING</option>
                        <option value="Shipped">SHIPPED</option>
                        <option value="Delivered">DELIVERED</option>
                      </select>
                    </td>
                    <td className="px-8 py-8 min-w-[200px]">
                       <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ease-out ${order.status?.toLowerCase() === 'delivered' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]'}`}
                            style={{ width: `${getProgress(order.status)}%` }}
                          />
                       </div>
                       <p className="text-[9px] mt-3 font-black uppercase tracking-widest text-slate-600">
                         {order.status} Phase Active
                       </p>
                    </td>
                    <td className="px-8 py-8 text-right">
                      <span className="text-xl font-black tracking-tighter">₦{order.amount?.toLocaleString()}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
               <Package className="mx-auto text-slate-800 mb-4 opacity-20" size={64} />
               <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em]">No matching records in the sanctuary logs</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;