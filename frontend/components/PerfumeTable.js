"use client";

export default function PerfumeTable({ perfumes, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50/50 border-b border-slate-100">
            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Details</th>
            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Brand</th>
            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Valuation</th>
            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Availability</th>
            <th className="px-8 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Operations</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {perfumes?.map((item, index) => (
            <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors duration-200">
              <td className="px-8 py-6">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-200 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                      {item.image_url ? (
                        <img 
                          src={item.image_url} 
                          alt={item.name || "Perfume"} 
                          className="w-full h-full object-cover rounded-2xl"
                          onLoad={() => console.log("Image loaded successfully:", item.image_url)}
                          onError={(e) => {
                            console.error("Image FAILED to load:", item.image_url);
                            e.target.onerror = null; 
                            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name || "P")}&background=6366f1&color=fff&bold=true&size=128`;
                          }}
                        />
                      ) : (
                        <div className="w-full h-full bg-indigo-50 flex items-center justify-center">
                          <span className="text-indigo-600 font-black text-xl">
                            {item.name ? item.name.charAt(0).toUpperCase() : "?"}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100">
                      <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-lg">{item.name}</p>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">Ref: FR-{String(index + 1).padStart(4, '0')}</p>
                  </div>
                </div>
              </td>
              <td className="px-8 py-6">
                <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-200">
                  {item.brand}
                </span>
              </td>
              <td className="px-8 py-6">
                <p className="font-black text-slate-900 text-lg">${item.price}</p>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Market Value</p>
              </td>
              <td className="px-8 py-6">
                <div className="flex flex-col gap-2">
                  <span className={`w-fit px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                    item.stock > 10 ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                  }`}>
                    {item.stock} Units
                  </span>
                  <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${item.stock > 10 ? 'bg-emerald-500' : 'bg-rose-500'}`} 
                      style={{ width: `${Math.min((item.stock / 50) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </td>
              <td className="px-8 py-6">
                <div className="flex justify-end gap-3">
                  <button 
                    onClick={() => onEdit(item)}
                    className="p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Edit System Record"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </button>
                  <button 
                    onClick={() => onDelete(item.id)}
                    className="p-3 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Purge Record"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {(!perfumes || perfumes.length === 0) && (
        <div className="p-32 text-center">
          <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-slate-100 shadow-inner">
            <span className="text-5xl opacity-40">🧴</span>
          </div>
          <p className="text-slate-900 font-black uppercase tracking-[0.3em] text-xs">Registry Empty</p>
          <p className="text-slate-400 mt-3 font-medium text-lg">Initialize the system by adding your first fragrance asset.</p>
        </div>
      )}
    </div>
  );
}