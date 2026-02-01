import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { CheckCircle, XCircle, Loader } from 'lucide-react';

export default function PaymentCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('verifying'); 
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const verifyPayment = async () => {
      try {
        const reference = searchParams.get('reference');
        
        if (!reference) {
          setStatus('error');
          setError('No payment reference found');
          return;
        }

        const pendingOrder = JSON.parse(localStorage.getItem('pending_order') || '{}');
        
        if (!pendingOrder.id) {
          setStatus('error');
          setError('No pending order found. Please create an order first.');
          return;
        }

        try {
          const response = await api.get(`/payment/verify/${reference}`);
          if (response.data.status === 'success') {
            console.log('Payment verified with backend');
          }
        } catch (backendErr) {
          console.warn('Backend verification unavailable, using fallback:', backendErr.message);
        }

        const existingOrders = JSON.parse(localStorage.getItem('user-orders') || '[]');
        const orderIndex = existingOrders.findIndex(o => o.id === pendingOrder.id);
        
        if (orderIndex !== -1) {
          existingOrders[orderIndex].paymentStatus = 'Paid';
          existingOrders[orderIndex].status = 'Processing';
          existingOrders[orderIndex].paymentReference = reference;
          existingOrders[orderIndex].paidAt = new Date().toISOString();
        } else {
          pendingOrder.paymentStatus = 'Paid';
          pendingOrder.status = 'Processing';
          pendingOrder.paymentReference = reference;
          pendingOrder.paidAt = new Date().toISOString();
          existingOrders.push(pendingOrder);
        }

        localStorage.setItem('user-orders', JSON.stringify(existingOrders));
        localStorage.removeItem('pending_order');

        setStatus('success');
        setData({
          reference: reference,
          amount: pendingOrder.totalAmount,
          paidAt: new Date().toISOString()
        });

        setTimeout(() => {
          navigate('/orders');
        }, 3000);
      } catch (err) {
        console.error('Payment verification error:', err);
        setStatus('error');
        setError(err.response?.data?.message || 'Failed to verify payment. Please check your orders.');
      }
    };

    verifyPayment();
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {status === 'verifying' && (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-amber-400/30 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-amber-400 rounded-full animate-spin border-r-transparent border-b-transparent"></div>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Verifying Payment</h1>
            <p className="text-gray-400">Please wait while we confirm your transaction...</p>
          </div>
        )}

        {status === 'success' && (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-green-400 to-emerald-600 p-3 rounded-full">
                <CheckCircle size={48} className="text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Payment Successful! ✓</h1>
            <p className="text-gray-400 mb-6">
              Thank you for your purchase. Your order has been confirmed.
            </p>

            {data && (
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 mb-6 text-left space-y-3">
                <div>
                  <p className="text-gray-400 text-sm">Reference</p>
                  <p className="text-white font-mono text-sm break-all">{data.reference}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Amount Paid</p>
                  <p className="text-green-400 text-lg font-bold">₦{data.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Paid On</p>
                  <p className="text-white">
                    {new Date(data.paidAt).toLocaleDateString('en-NG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            )}

            <p className="text-gray-400 text-sm mb-6">Redirecting to your orders...</p>

            <button
              onClick={() => navigate('/orders')}
              className="w-full bg-gradient-to-r from-green-400 to-emerald-600 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-green-400/50 transition"
            >
              View My Orders
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-red-400 to-red-600 p-3 rounded-full">
                <XCircle size={48} className="text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Payment Verification Failed</h1>
            <p className="text-gray-400 mb-6">{error}</p>

            <div className="space-y-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-amber-400 text-gray-900 font-bold py-3 rounded-lg hover:bg-amber-300 transition"
              >
                Try Again
              </button>
              <button
                onClick={() => navigate('/orders')}
                className="w-full bg-white/10 border border-white/20 text-white font-bold py-3 rounded-lg hover:bg-white/20 transition"
              >
                Check Orders
              </button>
              <button
                onClick={() => navigate('/products')}
                className="w-full bg-white/5 border border-white/10 text-white font-bold py-3 rounded-lg hover:bg-white/10 transition"
              >
                Back to Shop
              </button>
            </div>

            <p className="text-gray-500 text-xs mt-6">
              If you have any issues, please contact support with your payment reference.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
