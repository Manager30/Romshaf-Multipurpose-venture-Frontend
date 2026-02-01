import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Package, Clock, ChevronRight, Search, 
  Loader2, Download, X, CheckCircle2, MapPin, Mail, ArrowLeft
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isContacting, setIsContacting] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const generateInvoice = (order) => {
    const doc = new jsPDF();
    const gold = [218, 165, 32]; 
    const black = [5, 5, 5];    

    doc.setFillColor(...black);
    doc.rect(0, 0, 210, 50, 'F');
    
    doc.setTextColor(...gold);
    doc.setFont("courier", "bold"); 
    doc.setFontSize(28);
    doc.text("R O M S H A F", 105, 25, { align: "center" }); 

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("MULTIPURPOSE VENTURE | CELESTIAL SANCTUARY", 105, 35, { align: "center", charSpace: 2 });

    doc.setTextColor(...black);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("ACQUISITION DETAILS", 20, 65);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100);
    doc.text(`REFERENCE: #${order._id?.slice(-8) || 'N/A'}`, 20, 72);
    doc.text(`TIMESTAMP: ${new Date(order.createdAt).toLocaleString()}`, 20, 77);
    doc.text(`STATUS: ${order.status?.toUpperCase()}`, 20, 82);

    const tableBody = order.items?.map(item => [
      item.quantity?.toString().padStart(2, '0') || "01",
      item.name?.toUpperCase() || "ARTIFACT",
      `NGN ${item.price?.toLocaleString() || '0'}`
    ]) || [["01", "LUXURY ARTIFACT ACQUISITION", `NGN ${order.totalAmount?.toLocaleString()}`]];

    autoTable(doc, {
      startY: 95,
      head: [["QTY", "ARTIFACT DESCRIPTION", "VALUE"]],
      body: [...tableBody, ["--", "SECURE TRANSIT & INSURANCE", "COMPLIMENTARY"]],
      theme: 'plain',
      headStyles: { fillColor: [20, 20, 20], textColor: [255, 255, 255], fontSize: 8, fontStyle: 'bold', halign: 'center' },
      styles: { fontSize: 9, cellPadding: 8, lineColor: [240, 240, 240], lineWidth: 0.1 },
      columnStyles: { 0: { halign: 'center', cellWidth: 30 }, 2: { halign: 'right', fontStyle: 'bold' } }
    });

    const finalY = doc.lastAutoTable.finalY + 15;
    doc.setDrawColor(...gold);
    doc.setLineWidth(0.5);
    doc.line(140, finalY, 190, finalY);
    doc.setFontSize(12);
    doc.setTextColor(...black);
    doc.text(`TOTAL VALUE:`, 140, finalY + 10);
    doc.text(`NGN ${order.totalAmount?.toLocaleString()}`, 190, finalY + 10, { align: "right" });

    doc.save(`ROMSHAF_MANIFEST_${order._id?.slice(-8)}.pdf`);
  };

  const getProgress = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid': return 25;
      case 'processing': return 50;
      case 'shipped': return 75;
      case 'delivered': return 100;
      default: return 10;
    }
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_URL}/api/payment/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        console.log('📦 Orders response:', response.data);
        
        const ordersData = Array.isArray(response.data) 
          ? response.data 
          : (response.data.data || response.data.orders || []);
        
        setOrders(ordersData);
        console.log(`✅ Loaded ${ordersData.length} orders`);
        
      } catch (err) {
        console.error("Orders fetch error:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleSendInquiry = async (order) => {
    if (!contactMessage.trim()) return;
    setIsSending(true);
    try {
      await axios.post(`${API_URL}/api/contact/submit`, {
        name: order.customerName || "Valued Client",
        email: "system-generated@romshaf.com", 
        subject: `Order Inquiry: #${order._id?.slice(-8)}`,
        message: contactMessage
      });
      alert("Message sent successfully!");
      setContactMessage("");
      setIsContacting(false);
    } catch (err) {
      alert("Failed to send message.");
    } finally {
      setIsSending(false);
    }
  };

  const closeModal = () => {
    setSelectedOrder(null);
    setIsContacting(false);
    setContactMessage("");
  };

  const TrackingModal = ({ order, onClose }) => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
      <div className="bg-[#0A0A0A] border border-white/10 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-8 border-b border-white/5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {isContacting && (
              <button 
                onClick={() => setIsContacting(false)} 
                className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <div>
              <h2 className="text-xl font-black tracking-tighter italic uppercase">
                {isContacting ? "Direct Message" : "Order Tracking"}
              </h2>
              <p className="text-[10px] text-amber-500 font-bold tracking-[0.2em] mt-1">
                REF: #{order._id?.slice(-8)}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/5 rounded-full text-slate-400 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="min-h-[350px]">
          {isContacting ? (
            <div className="p-8 space-y-6">
              <p className="text-xs text-slate-500 leading-relaxed uppercase tracking-widest font-bold">
                Send a message about this order
              </p>
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-sm outline-none focus:border-amber-500 h-48 transition-all resize-none"
                placeholder="Type your message here..."
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
              />
              <button 
                disabled={isSending}
                onClick={() => handleSendInquiry(order)}
                className="w-full py-5 bg-amber-500 text-black font-black uppercase tracking-[0.2em] rounded-2xl text-[10px] shadow-lg disabled:opacity-50 hover:bg-amber-400 transition-all"
              >
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </div>
          ) : (
            <div className="p-8 space-y-8">
              {[
                { label: 'Order Placed', desc: 'Payment verified', status: 'paid' },
                { label: 'Processing', desc: 'Preparing your order', status: 'processing' },
                { label: 'Shipped', desc: 'On the way', status: 'shipped' },
                { label: 'Delivered', desc: 'Order complete', status: 'delivered' }
              ].map((step, idx, arr) => {
                const isCompleted = getProgress(order.status) >= getProgress(step.status);
                const isLast = idx === arr.length - 1;
                return (
                  <div key={step.status} className="flex gap-4 relative">
                    {!isLast && (
                      <div className={`absolute left-[11px] top-7 w-[2px] h-12 ${isCompleted ? 'bg-amber-500' : 'bg-white/5'}`} />
                    )}
                    <div className={`z-10 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-700 ${isCompleted ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.6)]' : 'bg-white/5 text-slate-700'}`}>
                      {isCompleted ? <CheckCircle2 size={14} /> : <div className="w-1.5 h-1.5 bg-current rounded-full" />}
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold uppercase tracking-widest ${isCompleted ? 'text-white' : 'text-slate-600'}`}>
                        {step.label}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">{isCompleted ? step.desc : 'Pending...'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {!isContacting && (
          <div className="p-6 bg-white/[0.02] border-t border-white/5 grid grid-cols-2 gap-4">
            <button 
              onClick={() => setIsContacting(true)}
              className="flex items-center justify-center gap-2 py-4 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-all"
            >
              <Mail size={14} /> Contact
            </button>
            <button 
              onClick={() => generateInvoice(order)}
              className="flex items-center justify-center gap-2 py-4 bg-amber-500 hover:bg-amber-400 text-black rounded-xl text-[10px] font-bold tracking-widest uppercase transition-all"
            >
              <Download size={14} /> Invoice
            </button>
          </div>
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="animate-spin text-amber-500 w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 pt-32">
      {selectedOrder && <TrackingModal order={selectedOrder} onClose={closeModal} />}

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-6">
          <div>
            <h1 className="text-5xl font-black tracking-tighter uppercase italic">My Orders</h1>
            <p className="text-slate-500 text-xs tracking-[0.3em] mt-2 font-bold uppercase">Order History</p>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search orders..." 
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 w-full md:w-72 outline-none focus:border-amber-500 transition-all text-sm font-medium"
            />
          </div>
        </div>

        <div className="grid gap-8">
          {orders
            .filter(o => o._id?.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((order) => (
              <div key={order._id} className="group bg-gradient-to-br from-slate-900/50 to-black border border-white/5 rounded-[3rem] p-8 hover:border-amber-500/40 transition-all duration-700 shadow-2xl">
                
                <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center group-hover:bg-amber-500 transition-all duration-500 group-hover:text-black group-hover:rotate-6">
                      <Package size={28}/>
                    </div>
                    <div>
                      <h3 className="font-black text-xl tracking-tight">#{order._id?.slice(-8).toUpperCase()}</h3>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                        <Clock size={12} /> {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-1">Total</p>
                    <span className="text-2xl font-black text-white italic">
                      ₦{(order.totalAmount || order.totalPrice || 0).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mb-10 cursor-pointer" onClick={() => setSelectedOrder(order)}>
                  <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-3 font-black">
                    <span className="flex items-center gap-2 italic">
                      <MapPin size={10} /> {order.status?.toUpperCase() || 'PROCESSING'}
                    </span>
                    <span className="text-amber-500 group-hover:underline">View Details</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[2px]">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                      style={{ width: `${getProgress(order.status)}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-4 pt-6 border-t border-white/5">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      generateInvoice(order);
                    }}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-[10px] font-black tracking-[0.2em] uppercase flex items-center gap-2"
                  >
                    <Download size={16} /> Invoice
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOrder(order);
                    }}
                    className="px-8 py-4 bg-white text-black hover:bg-amber-500 rounded-2xl transition-all text-[10px] font-black tracking-[0.2em] uppercase flex items-center gap-2 shadow-lg"
                  >
                    Track Order <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-32 border border-dashed border-white/10 rounded-[4rem]">
            <Package className="mx-auto text-slate-900 mb-6" size={64} />
            <p className="text-slate-500 uppercase tracking-[0.3em] text-[10px] font-black">No orders yet</p>
            <Link to="/shop" className="text-amber-500 mt-6 inline-block underline font-bold tracking-widest">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;