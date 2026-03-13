import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8fafc] text-slate-900 p-6 selection:bg-indigo-100 selection:text-indigo-900">
      <div className="text-center space-y-10 max-w-4xl animate-fade">
        <div className="relative inline-block">
          <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-600/30 transform hover:rotate-12 transition-transform duration-500">
            <span className="text-white font-black text-5xl">S</span>
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white animate-pulse"></div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-6xl md:text-7xl font-black tracking-tight text-slate-900 leading-[1.1]">
            Santera <span className="text-indigo-600">Fragrance</span>
          </h1>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.4em] mb-4">Enterprise Fragrance Ecosystem</p>
        </div>

        <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto font-medium">
          The definitive inventory management protocol for luxury perfume houses. 
          Real-time stock synchronization, brand intelligence, and operational excellence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
          <Link href="/login" className="group w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/20 flex items-center justify-center gap-3 active:scale-95">
            Initialize Session
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
          <Link href="/register" className="w-full sm:w-auto px-10 py-5 bg-white text-slate-600 border border-slate-200 rounded-2xl font-black hover:bg-slate-50 transition-all shadow-sm active:scale-95">
            Request Credentials
          </Link>
        </div>
      </div>
      
      <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-500">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">📊</div>
          <h3 className="font-black text-xl text-slate-900 tracking-tight">Real-time Analytics</h3>
          <p className="text-slate-500 mt-3 font-medium leading-relaxed">Precision monitoring of inventory throughput and brand distribution matrices.</p>
        </div>
        
        <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-500">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">🔒</div>
          <h3 className="font-black text-xl text-slate-900 tracking-tight">Secure Protocol</h3>
          <p className="text-slate-500 mt-3 font-medium leading-relaxed">JWT-encrypted authentication layers protecting sensitive fragrance formulations.</p>
        </div>
        
        <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-violet-500/5 transition-all duration-500">
          <div className="w-14 h-14 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">✨</div>
          <h3 className="font-black text-xl text-slate-900 tracking-tight">Luxury UI/UX</h3>
          <p className="text-slate-500 mt-3 font-medium leading-relaxed">A refined interface built for the specific demands of high-end fragrance retailers.</p>
        </div>
      </div>

      <div className="mt-32 pb-12 text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Santera Global Systems © 2026 • Operational Excellence</p>
      </div>
    </div>
  );
}