"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "../../../components/Navbar";
import Sidebar from "../../../components/Sidebar";
import PerfumeForm from "../../../components/PerfumeForm";
import api from "../../../lib/api";

function AddEditContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");
  const [perfume, setPerfume] = useState(null);
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    if (id) {
      const fetchPerfume = async () => {
        try {
          const { data } = await api.get("/perfumes");
          const item = data.find(p => p.id === parseInt(id));
          if (item) {
            setPerfume(item);
          } else {
            router.push("/perfumes");
          }
        } catch (err) {
          console.error("Failed to fetch perfume");
          router.push("/perfumes");
        } finally {
          setLoading(false);
        }
      };
      fetchPerfume();
    }
  }, [id, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-slate-100 border-t-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12">
        <button 
          onClick={() => router.push("/perfumes")}
          className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-widest transition-colors mb-6 group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Back to Catalog
        </button>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
          {id ? "Edit Master Record" : "Register New Fragrance"}
        </h1>
        <p className="text-slate-500 mt-4 font-medium text-lg italic">
          {id ? "Modify existing product details in the secure inventory system." : "Initialize a new asset record into the fragrance management ecosystem."}
        </p>
      </div>

      <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100">
        <PerfumeForm 
   perfume={perfume}
   onSuccess={()=>router.push("/perfumes")}
/>
      </div>
    </div>
  );
}

export default function AddPerfumePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar />
      <div className="flex flex-col">
        <Navbar />
        <main className="flex-1 ml-64 p-10 pt-8 animate-fade">
          <Suspense fallback={
            <div className="flex items-center justify-center py-32">
              <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-slate-100 border-t-indigo-600"></div>
            </div>
          }>
            <AddEditContent />
          </Suspense>
        </main>
      </div>
    </div>
  );
}