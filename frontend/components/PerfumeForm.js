"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/api";

export default function PerfumeForm({ perfume, onSuccess }) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (perfume) {
      setName(perfume.name || "");
      setBrand(perfume.brand || "");
      setPrice(perfume.price || "");
      setStock(perfume.stock || "");
      setImageUrl(perfume.image_url || "");
    }
  }, [perfume]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      // Tambahkan teks dulu
      formData.append("name", name);
      formData.append("brand", brand);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("image_url", imageUrl || "");
      
      // Tambahkan file terakhir
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };

      if (perfume) {
        await api.put(`/perfumes/${perfume.id}`, formData, config);
      } else {
        await api.post("/perfumes", formData, config);
      }
      
      if (onSuccess) onSuccess();
      router.push("/perfumes");
    } catch {
      alert("An error occurred. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "mt-2 w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 placeholder:text-slate-400 font-medium text-slate-700";
  const labelClasses = "text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fade max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="md:col-span-2">
          <label className={labelClasses}>Perfume Designation</label>
          <input
            required
            className={inputClasses}
            placeholder="e.g. Bleu de Chanel"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClasses}>Product Image</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="space-y-2">
              <p className="text-[10px] text-slate-400 font-bold uppercase ml-1">Option A: Upload from Gallery</p>
              <div className="relative group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="w-full bg-indigo-50 border-2 border-dashed border-indigo-200 p-6 rounded-2xl flex flex-col items-center justify-center group-hover:bg-indigo-100/50 transition-colors">
                  <span className="text-2xl mb-1">📁</span>
                  <span className="text-xs font-bold text-indigo-600">
                    {imageFile ? imageFile.name : "Choose File..."}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-[10px] text-slate-400 font-bold uppercase ml-1">Option B: Use External Link</p>
              <input
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 placeholder:text-slate-400 font-medium text-slate-700"
                placeholder="https://example.com/image.jpg"
                value={imageUrl}
                disabled={!!imageFile}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-3 ml-1 font-medium italic">Choosing a file will override the external link.</p>
        </div>

        <div>
          <label className={labelClasses}>Brand House</label>
          <input
            required
            className={inputClasses}
            placeholder="e.g. Chanel"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>Price ($)</label>
            <input
              type="number"
              required
              className={inputClasses}
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div>
            <label className={labelClasses}>Units</label>
            <input
              type="number"
              required
              className={inputClasses}
              placeholder="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-4">
        <button
          disabled={loading}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-black transition-all transform active:scale-[0.98] shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              <span>{perfume ? "Update Master Record" : "Register New Fragrance"}</span>
            </>
          )}
        </button>

        <button 
          type="button"
          onClick={() => router.push("/perfumes")}
          className="px-8 bg-slate-100 hover:bg-slate-200 text-slate-600 py-4 rounded-2xl font-bold transition-all active:scale-[0.98]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}