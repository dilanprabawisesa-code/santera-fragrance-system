"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: "📊" },
    { name: "Perfumes", href: "/perfumes", icon: "🧴" },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-[#0f172a] text-slate-300 shadow-2xl z-20 transition-all duration-300">
      <div className="p-8 mb-4">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            ✨
          </div>
          <span className="text-xl font-black text-white tracking-tight">Santera Fragrance</span>
        </div>
      </div>

      <nav className="px-4 space-y-2">
        <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Main Menu</p>
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 group ${
              pathname === item.href
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                : "hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className={`text-lg transition-transform group-hover:scale-110 ${pathname === item.href ? "" : "opacity-70"}`}>
              {item.icon}
            </span>
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-8 left-0 w-full px-6">
        <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
          <p className="text-xs text-slate-400 font-medium mb-2">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">All Systems Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
}