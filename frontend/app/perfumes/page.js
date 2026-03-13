'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import PerfumeTable from '../../components/PerfumeTable';
import api from '../../lib/api';
import Link from 'next/link';

export default function PerfumesPage() {
  const router = useRouter();
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPerfumes = async () => {
    try {
      const { data } = await api.get('/perfumes');
      setPerfumes(data);
    } catch (err) {
      console.error('Failed to fetch perfumes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchPerfumes();
  }, [router]);

  const handleEdit = (perfume) => {
    // Navigate to edit page or open modal
    // For now, let's assume we have an edit page or just use the add page logic
    router.push(`/perfumes/add?id=${perfume.id}`);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this perfume?')) {
      try {
        await api.delete(`/perfumes/${id}`);
        fetchPerfumes();
      } catch (err) {
        alert('Delete failed');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar />
      <div className="flex flex-col">
        <Navbar />
        <main className="flex-1 ml-64 p-10 pt-8 animate-fade">
          <div className="max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Master Inventory</h1>
                <p className="text-slate-500 mt-4 font-medium text-lg italic">Comprehensive catalog of all fragrance assets.</p>
              </div>
              <Link 
                href='/perfumes/add'
                className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 flex items-center gap-3 w-fit active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Register Fragrance
              </Link>
            </header>

            {loading ? (
              <div className="flex items-center justify-center py-32">
                <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-slate-100 border-t-indigo-600"></div>
              </div>
            ) : (
              <PerfumeTable
                perfumes={perfumes}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}