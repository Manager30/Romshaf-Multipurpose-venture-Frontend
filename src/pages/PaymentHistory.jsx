import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Download, Mail, Calendar, DollarSign, Eye, TrendingUp, Clock, CheckCircle } from 'lucide-react';

export default function PaymentHistory() {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [resendingId, setResendingId] = useState(null);
  const [totalStats, setTotalStats] = useState({ 
    total: 0, 
    count: 0, 
    paidCount: 0, 
    pendingCount: 0,
    totalAmount: 0,
    pendingAmount: 0
  });
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchPaymentHistory();
  }, [user]);

  const fetchPaymentHistory = async () => {
    try {
      setLoading(true);
      const response = await api.get('/payment/history');
      const paymentData = response.data.data || [];
      
      setPayments(paymentData);
      setTotalStats({
        total: response.data.total || 0,
        count: response.data.total || 0,
        paidCount: response.data.paidCount || 0,
        pendingCount: response.data.pendingCount || 0,
        totalAmount: response.data.totalAmount || 0,
        pendingAmount: response.data.pendingAmount || 0
      });
      setError('');
    } catch (err) {
      console.error('Error fetching payment history:', err);
      setError('Failed to load payment history');
    } finally {
      setLoading(false);
    }
  };

  const handleResendReceipt = async (orderId) => {
    try {
      setResendingId(orderId);
      await api.post(`/payment/resend-receipt/${orderId}`);
      alert('Receipt sent to your email!');
    } catch (err) {
      console.error('Error resending receipt:', err);
      alert('Failed to resend receipt. Please try again.');
    } finally {
      setResendingId(null);
    }
  };

  const getStatusBadge = (paymentStatus) => {
    if (paymentStatus === 'Paid') {
      return {
        bg: 'bg-emerald-500/20',
        text: 'text-emerald-300',
        border: 'border-emerald-400/30',
        icon: <CheckCircle size={16} />,
        label: 'Paid'
      };
    } else {
      return {
        bg: 'bg-amber-500/20',
        text: 'text-amber-300',
        border: 'border-amber-400/30',
        icon: <Clock size={16} />,
        label: 'Pending'
      };
    }
  };

  const filteredPayments = payments.filter(p => {
    if (filterStatus === 'paid') return p.paymentStatus === 'Paid';
    if (filterStatus === 'pending') return p.paymentStatus === 'Pending';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl">
              <DollarSign size={28} className="text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              Payment History
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Track all your transactions and payments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="group relative bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition overflow-hidden border border-emerald-400/30">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-400/10 rounded-full group-hover:scale-150 transition duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium opacity-90">Total Paid</p>
                  <p className="text-3xl font-bold mt-2">₦{totalStats.totalAmount.toLocaleString()}</p>
                  <p className="text-emerald-200 text-xs mt-2">{totalStats.paidCount} paid transactions</p>
                </div>
                <TrendingUp size={40} className="opacity-30" />
              </div>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-amber-600 to-orange-700 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition overflow-hidden border border-amber-400/30">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-amber-400/10 rounded-full group-hover:scale-150 transition duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-amber-100 text-sm font-medium opacity-90">Pending</p>
                  <p className="text-3xl font-bold mt-2">₦{totalStats.pendingAmount.toLocaleString()}</p>
                  <p className="text-amber-200 text-xs mt-2">{totalStats.pendingCount} pending transactions</p>
                </div>
                <Clock size={40} className="opacity-30" />
              </div>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition overflow-hidden border border-blue-400/30">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-400/10 rounded-full group-hover:scale-150 transition duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium opacity-90">Total Orders</p>
                  <p className="text-3xl font-bold mt-2">{totalStats.count}</p>
                  <p className="text-blue-200 text-xs mt-2">All transactions</p>
                </div>
                <Download size={40} className="opacity-30" />
              </div>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition overflow-hidden border border-purple-400/30">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-purple-400/10 rounded-full group-hover:scale-150 transition duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium opacity-90">Completion Rate</p>
                  <p className="text-3xl font-bold mt-2">{totalStats.count > 0 ? Math.round((totalStats.paidCount / totalStats.count) * 100) : 0}%</p>
                  <p className="text-purple-200 text-xs mt-2">Success rate</p>
                </div>
                <CheckCircle size={40} className="opacity-30" />
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl mb-8 backdrop-blur">
            {error}
          </div>
        )}

        {loading && (
          <div className="text-center py-20">
            <div className="inline-block">
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 border-4 border-amber-400/30 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-amber-400 rounded-full animate-spin border-r-transparent border-b-transparent"></div>
              </div>
            </div>
            <p className="text-gray-400 text-lg">Loading payment transactions...</p>
          </div>
        )}

        {!loading && payments.length > 0 && (
          <div className="flex gap-3 mb-8 pb-6 border-b border-white/10">
            {[
              { id: 'all', label: 'All Transactions', count: totalStats.count },
              { id: 'paid', label: 'Paid', count: totalStats.paidCount },
              { id: 'pending', label: 'Pending', count: totalStats.pendingCount }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-6 py-3 rounded-xl font-medium transition flex items-center gap-2 ${
                  filterStatus === tab.id
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 shadow-lg shadow-amber-500/50'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/20'
                }`}
              >
                {tab.label}
                <span className="bg-white/20 px-2 py-1 rounded text-sm font-bold">{tab.count}</span>
              </button>
            ))}
          </div>
        )}

        {!loading && payments.length === 0 && !error && (
          <div className="text-center py-20 bg-gradient-to-br from-white/5 to-white/2 rounded-2xl border border-white/10 backdrop-blur">
            <div className="mb-4">
              <DollarSign size={64} className="mx-auto text-gray-600 mb-6" />
            </div>
            <p className="text-gray-400 text-xl font-medium">No transactions yet</p>
            <p className="text-gray-500 text-sm mt-2">Start shopping to see your payment history</p>
          </div>
        )}

        {!loading && filteredPayments.length > 0 && (
          <div className="space-y-4">
            {filteredPayments.map((payment, index) => {
              const statusInfo = getStatusBadge(payment.paymentStatus);
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-r from-white/10 to-white/5 backdrop-blur border border-white/20 rounded-2xl hover:border-amber-400/50 transition overflow-hidden hover:shadow-2xl hover:shadow-amber-500/10"
                >
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
                      <div className="lg:col-span-1">
                        <p className="text-gray-400 text-xs font-medium uppercase mb-1">Order ID</p>
                        <p className="text-white font-bold text-lg font-mono">{payment.orderId}</p>
                      </div>

                      <div className="lg:col-span-1">
                        <p className="text-gray-400 text-xs font-medium uppercase mb-1">Amount</p>
                        <p className="text-amber-400 font-bold text-2xl">
                          ₦{(payment.amount / 100).toLocaleString()}
                        </p>
                      </div>

                      <div className="lg:col-span-1">
                        <p className="text-gray-400 text-xs font-medium uppercase mb-1">Date</p>
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-amber-400" />
                          <p className="text-white">
                            {new Date(payment.createdAt).toLocaleDateString('en-NG', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-1">
                        <p className="text-gray-400 text-xs font-medium uppercase mb-1">Items</p>
                        <div className="inline-block bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-blue-200 px-4 py-2 rounded-lg text-sm font-medium border border-blue-400/30">
                          {payment.itemsCount} item{payment.itemsCount !== 1 ? 's' : ''}
                        </div>
                      </div>

                      <div className="lg:col-span-1 flex items-center justify-between gap-3">
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm border ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border}`}>
                          {statusInfo.icon}
                          {statusInfo.label}
                        </div>
                        
                        <button
                          onClick={() => setSelectedPayment(payment)}
                          className="p-2 bg-white/10 hover:bg-amber-500/30 text-amber-400 rounded-lg transition border border-white/20 hover:border-amber-400/50"
                          title="View details"
                        >
                          <Eye size={20} />
                        </button>
                      </div>
                    </div>

                    {payment.reference && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <p className="text-gray-500 text-xs">Payment Reference</p>
                        <p className="text-gray-300 font-mono text-sm break-all">{payment.reference}</p>
                      </div>
                    )}

                    <div className="mt-4 flex gap-3 flex-wrap">
                      {payment.paymentStatus === 'Paid' && (
                        <button
                          onClick={() => handleResendReceipt(payment.orderId)}
                          disabled={resendingId === payment.orderId}
                          className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 text-white px-5 py-2 rounded-lg transition-all text-sm font-medium shadow-lg hover:shadow-emerald-500/50"
                        >
                          <Mail size={16} />
                          {resendingId === payment.orderId ? 'Sending...' : 'Resend Receipt'}
                        </button>
                      )}
                      {payment.paymentStatus === 'Pending' && (
                        <button
                          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-5 py-2 rounded-lg transition-all text-sm font-medium shadow-lg hover:shadow-amber-500/50 cursor-default opacity-75"
                        >
                          <Clock size={16} />
                          Awaiting Payment
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && filterStatus !== 'all' && filteredPayments.length === 0 && payments.length > 0 && (
          <div className="text-center py-16 bg-gradient-to-br from-white/5 to-white/2 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-lg">No {filterStatus} transactions</p>
          </div>
        )}

        {!loading && filteredPayments.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 backdrop-blur">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <p className="text-gray-400 text-sm font-medium mb-2">Transactions Shown</p>
                <p className="text-3xl font-bold text-white">{filteredPayments.length}</p>
              </div>
              <div className="text-center border-l border-r border-white/10 px-8">
                <p className="text-gray-400 text-sm font-medium mb-2">Total Value</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                  ₦{filteredPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                </p>
              </div>
              <div className="text-center">
                <p className="text-gray-400 text-sm font-medium mb-2">Average Value</p>
                <p className="text-3xl font-bold text-emerald-400">
                  ₦{filteredPayments.length > 0 ? Math.round(filteredPayments.reduce((sum, p) => sum + p.amount, 0) / filteredPayments.length).toLocaleString() : 0}
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedPayment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setSelectedPayment(null)}>
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-white/20 max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-8 flex justify-between items-center sticky top-0">
                <div>
                  <p className="text-amber-100 text-sm font-medium">Transaction Details</p>
                  <h2 className="text-3xl font-bold text-white mt-1">Order {selectedPayment.orderId}</h2>
                </div>
                <button
                  onClick={() => setSelectedPayment(null)}
                  className="text-white hover:bg-white/20 p-2 rounded-lg transition"
                >
                  ✕
                </button>
              </div>

              <div className="p-8 space-y-8">
                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6">
                  <p className="text-emerald-200 text-sm font-medium mb-2">Amount Paid</p>
                  <p className="text-4xl font-bold text-emerald-300">₦{(selectedPayment.amount / 100).toLocaleString()}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-3">Payment Status</p>
                    <div className={`flex items-center gap-3 p-4 rounded-xl font-semibold border ${getStatusBadge(selectedPayment.paymentStatus).bg} ${getStatusBadge(selectedPayment.paymentStatus).text} ${getStatusBadge(selectedPayment.paymentStatus).border}`}>
                      {getStatusBadge(selectedPayment.paymentStatus).icon}
                      {getStatusBadge(selectedPayment.paymentStatus).label}
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-3">Order Status</p>
                    <div className="bg-blue-500/20 text-blue-300 border border-blue-400/30 p-4 rounded-xl font-semibold flex items-center gap-2">
                      <span className="w-3 h-3 bg-blue-400 rounded-full"></span>
                      {selectedPayment.orderStatus}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <p className="text-gray-400 text-sm font-medium mb-2">Payment Reference</p>
                    <p className="text-white font-mono text-sm break-all">{selectedPayment.reference || 'N/A'}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <p className="text-gray-400 text-sm font-medium mb-2">Transaction Date</p>
                    <p className="text-white font-semibold">
                      {new Date(selectedPayment.createdAt).toLocaleDateString('en-NG', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <p className="text-gray-400 text-sm font-medium mb-2">Number of Items</p>
                    <p className="text-white font-semibold text-2xl">{selectedPayment.itemsCount}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <p className="text-gray-400 text-sm font-medium mb-2">Estimated Delivery</p>
                    <p className="text-white font-semibold">
                      {new Date(selectedPayment.estimatedDelivery).toLocaleDateString('en-NG')}
                    </p>
                  </div>
                </div>

                {selectedPayment.items && selectedPayment.items.length > 0 && (
                  <div>
                    <h3 className="text-white font-bold text-lg mb-4">Items Purchased</h3>
                    <div className="space-y-3">
                      {selectedPayment.items.map((item, idx) => (
                        <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/10 flex justify-between items-center">
                          <div>
                            <p className="text-white font-medium">Product ID: {item.productId}</p>
                            <p className="text-gray-400 text-sm">Quantity: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            {item.price && (
                              <p className="text-amber-400 font-bold">₦{(item.price / 100).toLocaleString()}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedPayment.deliveryAddress && (
                  <div>
                    <h3 className="text-white font-bold text-lg mb-4">Delivery Information</h3>
                    <div className="space-y-3">
                      <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <p className="text-gray-400 text-sm font-medium mb-2">Address</p>
                        <p className="text-white">{selectedPayment.deliveryAddress}</p>
                      </div>
                      {selectedPayment.phone && (
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                          <p className="text-gray-400 text-sm font-medium mb-2">Contact Number</p>
                          <p className="text-white text-lg font-semibold">{selectedPayment.phone}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-6 border-t border-white/10">
                  {selectedPayment.paymentStatus === 'Paid' && (
                    <button
                      onClick={() => {
                        handleResendReceipt(selectedPayment.orderId);
                        setSelectedPayment(null);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl transition-all text-sm font-medium shadow-lg hover:shadow-emerald-500/50"
                    >
                      <Mail size={18} />
                      Resend Receipt
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedPayment(null)}
                    className="flex-1 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-all text-sm font-medium border border-white/20"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
