'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '../../lib/api';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', formData);
      router.push('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Operational failure: Account creation denied.');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none font-medium text-slate-700 placeholder:text-slate-300";
  const labelClasses = "text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1";

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-6">
      <div className="max-w-md w-full animate-fade">
        <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">New Operative</h2>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">Register for Santera ERP Access</p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-rose-50 border-l-4 border-rose-500 text-rose-700 text-xs font-black uppercase tracking-wider rounded-r-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className={labelClasses}>Full Legal Name</label>
              <input
                type="text"
                required
                className={inputClasses}
                placeholder="e.g. Alexander McQueen"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className={labelClasses}>Official Email</label>
              <input
                type="email"
                required
                className={inputClasses}
                placeholder="name@company.com"
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className={labelClasses}>Access Protocol (Password)</label>
              <input
                type="password"
                required
                className={inputClasses}
                placeholder="••••••••"
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : 'Initialize Account →'}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-50 text-center">
            <p className="text-sm text-slate-400 font-medium">
              Already have authorization?{' '}
              <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-black underline decoration-2 underline-offset-8">
                Sign In
              </Link>
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Secure Terminal Protocol v4.0</p>
        </div>
      </div>
    </div>
  );
}