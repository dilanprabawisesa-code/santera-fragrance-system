"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 px-10 py-5 flex items-center justify-between ml-64 transition-all">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Santera Fragrance</h2>
          <p className="text-xs font-medium text-indigo-600 tracking-wide">Enterprise Resource Planning</p>
        </div>
      </div>

      <div className="flex items-center gap-6 text-slate-400">
        <div className="flex flex-col items-end mr-2">
          <p className="text-xs font-bold text-slate-800 leading-none mb-1">Administrator</p>
          <span className="text-[10px] font-semibold text-emerald-500 uppercase">Super Admin</span>
        </div>
        
        <button 
          onClick={handleLogout}
          className="bg-rose-50 hover:bg-rose-100 text-rose-500 p-2.5 rounded-xl transition duration-200 group relative"
          title="Sign Out"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </nav>
  );
}