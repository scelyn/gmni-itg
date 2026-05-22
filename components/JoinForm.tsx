"use client";

import { useState } from "react";
import { User, GraduationCap, BookOpen, Phone, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function JoinForm() {
  const [formData, setFormData] = useState({
    nama: "",
    kampus: "",
    jurusan: "",
    no_hp: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });

    // Sederhana Validasi nomor HP (hanya angka & minimal 9 karakter)
    const hpRegex = /^[0-9+]{9,15}$/;
    if (!hpRegex.test(formData.no_hp.replace(/\s+/g, ""))) {
      setStatus({
        type: "error",
        message: "Format nomor HP/WhatsApp tidak valid. Masukkan nomor saja.",
      });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/daftar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Terjadi kesalahan saat menyimpan data.");
      }

      setStatus({
        type: "success",
        message: "Selamat! Data pendaftaran Anda berhasil dikirim. Hubungi pengurus via WA untuk konfirmasi cepat.",
      });
      setFormData({
        nama: "",
        kampus: "",
        jurusan: "",
        no_hp: "",
      });
    } catch (err: any) {
      setStatus({
        type: "error",
        message: err.message || "Gagal menghubungi server. Silakan coba beberapa saat lagi.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="join" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background design elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-red-500 uppercase mb-2">Mari Bergabung</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Form Pendaftaran Anggota Baru
          </p>
          <div className="h-1 w-20 bg-red-600 mx-auto mt-4 rounded-full" />
          <p className="text-zinc-400 mt-4 text-sm sm:text-base">
            Gabung bersama barisan Pejuang Pemikir - Pemikir Pejuang. Isi data diri Anda di bawah ini dan jadilah bagian dari perubahan progresif.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-zinc-900 border border-zinc-800/80 rounded-3xl p-8 sm:p-10 shadow-2xl relative">
            
            {status.type && (
              <div
                className={`mb-6 p-4 rounded-2xl flex gap-3 text-sm leading-relaxed items-start ${
                  status.type === "success"
                    ? "bg-emerald-950/60 border border-emerald-500/30 text-emerald-300"
                    : "bg-red-950/60 border border-red-500/30 text-red-300"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 text-red-400 mt-0.5" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nama Input */}
              <div className="space-y-2">
                <label htmlFor="nama" className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    id="nama"
                    name="nama"
                    required
                    value={formData.nama}
                    onChange={handleChange}
                    placeholder="Contoh: Soekarno Muda"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-white rounded-xl py-3.5 pl-12 pr-4 text-base placeholder-zinc-600 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Kampus Input */}
              <div className="space-y-2">
                <label htmlFor="kampus" className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  Asal Kampus
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    id="kampus"
                    name="kampus"
                    required
                    value={formData.kampus}
                    onChange={handleChange}
                    placeholder="Contoh: Institut Teknologi Garut"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-white rounded-xl py-3.5 pl-12 pr-4 text-base placeholder-zinc-600 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Jurusan Input */}
              <div className="space-y-2">
                <label htmlFor="jurusan" className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  Program Studi / Jurusan
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    id="jurusan"
                    name="jurusan"
                    required
                    value={formData.jurusan}
                    onChange={handleChange}
                    placeholder="Contoh: Teknik Informatika"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-white rounded-xl py-3.5 pl-12 pr-4 text-base placeholder-zinc-600 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* No HP Input */}
              <div className="space-y-2">
                <label htmlFor="no_hp" className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  Nomor HP / WhatsApp
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    id="no_hp"
                    name="no_hp"
                    required
                    value={formData.no_hp}
                    onChange={handleChange}
                    placeholder="Contoh: 081234567890"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-white rounded-xl py-3.5 pl-12 pr-4 text-base placeholder-zinc-600 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-4 rounded-xl text-base uppercase tracking-wider shadow-lg shadow-red-700/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Kirim Pendaftaran
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
