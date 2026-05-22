import { MessageSquare, Shield, Heart } from "lucide-react";

export default function Kegiatan() {
  const listKegiatan = [
    {
      icon: <MessageSquare className="w-8 h-8 text-amber-500" />,
      title: "Diskusi Rutin",
      tagline: "Kajian Ideologis & Isu Sosial",
      desc: "Menghidupkan kultur dialektika melalui bedah buku, pemahaman ajaran Marhaenisme, analisis isu sosial kemasyarakatan, serta politik kontemporer secara berkala.",
    },
    {
      icon: <Shield className="w-8 h-8 text-red-500" />,
      title: "Pelatihan Kader",
      tagline: "Pembentukan Karakter & Intelektual",
      desc: "Mengikuti tahapan kaderisasi formal mulai dari PPAB (Penerimaan Anggota Baru) dan KTD (Kaderisasi Tingkat Dasar) guna menggembleng disiplin organisasi dan kepemimpinan.",
    },
    {
      icon: <Heart className="w-8 h-8 text-emerald-500" />,
      title: "Aksi Pengabdian",
      tagline: "Turun Langsung Bersama Rakyat",
      desc: "Aktivitas nyata di tengah-tengah masyarakat miskin kota maupun desa seperti advokasi hak-hak sosial, pengajaran anak marhaen, bakti sosial, serta bantuan kebencanaan.",
    },
  ];

  return (
    <section id="kegiatan" className="py-24 bg-zinc-50 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold tracking-widest text-red-600 uppercase mb-2">Program Kami</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Kegiatan & Kajian Rutin
          </p>
          <div className="h-1 w-20 bg-red-600 mx-auto mt-4 rounded-full" />
          <p className="text-zinc-500 mt-4 text-sm sm:text-base">
            Kami berkegiatan bukan hanya untuk sekedar berkumpul, melainkan untuk melatih keterampilan berpikir, berorganisasi, serta mengabdikan ilmu bagi masyarakat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {listKegiatan.map((keg, idx) => (
            <div
              key={idx}
              className="bg-white/80 border border-zinc-100 hover:border-red-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden flex flex-col justify-between"
            >
              {/* Subtle hover background highlight */}
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-red-500/5 group-hover:bg-red-500/10 rounded-full blur-2xl transition-colors duration-500" />
              
              <div className="space-y-6">
                {/* Icon Container */}
                <div className="bg-zinc-50 p-4 rounded-2xl w-fit group-hover:bg-red-50 transition-colors duration-300 group-hover:scale-110 duration-300 shadow-inner">
                  {keg.icon}
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-red-600 block">
                    {keg.tagline}
                  </span>
                  <h3 className="text-2xl font-bold text-zinc-900 group-hover:text-red-700 transition-colors duration-300">
                    {keg.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed pt-2">
                    {keg.desc}
                  </p>
                </div>
              </div>

              <div className="pt-8 flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-widest group-hover:translate-x-1.5 transition-transform duration-300 mt-6 cursor-pointer">
                <span>Pelajari Selengkapnya</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
