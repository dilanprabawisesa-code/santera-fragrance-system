'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import api from '../../lib/api';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState({ total: 0, brands: 0, stock: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const { data } = await api.get('/perfumes');
        const uniqueBrands = new Set(data.map(p => p.brand)).size;
        const totalStock = data.reduce((sum, p) => sum + p.stock, 0);
        setStats({ total: data.length, brands: uniqueBrands, stock: totalStock });
      } catch (err) {
        console.error('Failed to fetch stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [router]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-slate-100 border-t-indigo-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar />
      <div className="flex flex-col">
        <Navbar />
        <main className="flex-1 ml-64 p-10 pt-8 animate-fade">
          <div className="max-w-7xl mx-auto">
            <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none">Dashboard Overview</h1>
                <p className="text-slate-500 mt-3 font-medium text-lg">Detailed analysis of your fragrance inventory.</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-all">
                  Generate Report
                </button>
                <Link href="/perfumes/add" className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
                  + Add New Item
                </Link>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              {/* Stat Card 1 */}
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 group hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">✨</div>
                  <span className="text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">Live</span>
                </div>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.15em] mb-1">Total Products</p>
                <h2 className="text-5xl font-black text-slate-900">{stats.total}</h2>
                <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-slate-400 text-xs font-semibold">Active catalog items</span>
                  <Link href="/perfumes" className="text-indigo-600 font-bold text-xs hover:underline">View All →</Link>
                </div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 group hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">📦</div>
                  <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-emerald-600 text-[10px] font-black uppercase tracking-wider">Healthy</span>
                  </div>
                </div>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.15em] mb-1">Inventory Stock</p>
                <h2 className="text-5xl font-black text-slate-900">{stats.stock}</h2>
                <div className="mt-6 pt-6 border-t border-slate-50">
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[85%] rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 group hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">🏷️</div>
                </div>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.15em] mb-1">Global Brands</p>
                <h2 className="text-5xl font-black text-slate-900">{stats.brands}</h2>
                <div className="mt-6 pt-6 border-t border-slate-50 flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[8px] font-bold text-slate-500">B{i}</div>
                    ))}
                  </div>
                  <span className="text-slate-400 text-xs font-semibold">Diverse supplier network</span>
                </div>
              </div>
            </div>

            <div className="relative p-12 bg-[#0f172a] rounded-[3rem] text-white overflow-hidden shadow-2xl shadow-indigo-900/20">
              <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="space-y-4 max-w-xl text-center md:text-left">
                  <h3 className="text-4xl font-black tracking-tight leading-tight">Sistem Manajemen Inventori Santera Fragrance</h3>
                  <p className="text-slate-400 text-lg font-medium leading-relaxed">Kelola produk parfum, pantau stok secara real-time, dan atur data inventori dengan sistem yang terstruktur dan efisien.</p>
                </div>
                <button 
                  onClick={() => router.push('/perfumes')}
                  className="bg-white text-[#0f172a] px-10 py-5 rounded-2xl font-black hover:bg-slate-50 transition-all shadow-2xl shadow-white/10 whitespace-nowrap text-lg active:scale-95"
                >
                  Manage Catalog
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}