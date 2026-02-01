import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Key, AlertCircle } from 'lucide-react';

export default function AdminSignup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    passkey: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { adminSignup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await adminSignup(
        formData.email,
        formData.password,
        formData.fullName,
        formData.passkey
      );
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'We were unable to create your admin account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
        <h1 className="text-3xl font-bold text-center mb-1 bg-gradient-to-r from-amber-300 to-yellow-200 bg-clip-text text-transparent">
          ROMSHAF
        </h1>
        <p className="text-center text-amber-300 text-sm font-semibold mb-1">Admin Portal</p>
        <p className="text-center text-gray-300 mb-8 text-sm">Create Admin Account</p>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:bg-white/20 transition"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:bg-white/20 transition"
                placeholder="admin@romshaf.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Admin Passkey</label>
            <div className="relative">
              <Key className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="passkey"
                value={formData.passkey}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:bg-white/20 transition"
                placeholder="Enter secure admin passkey"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:bg-white/20 transition"
                placeholder="Create a strong password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-400 to-yellow-300 text-gray-900 font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-amber-400/50 transition disabled:opacity-50"
          >
            {loading ? 'Creating Admin...' : 'Create Admin Account'}
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Already an admin?{' '}
          <Link to="/admin-login" className="text-amber-400 hover:text-amber-300 font-medium">
            Login
          </Link>
        </p>

        <div className="mt-6 pt-6 border-t border-white/20">
          <Link to="/signup" className="block text-center text-gray-400 hover:text-gray-300 text-sm">
            ← Back to User Signup
          </Link>
        </div>
      </div>
    </div>
  );
}
