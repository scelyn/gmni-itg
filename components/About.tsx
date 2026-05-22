import { BookOpen, Users, Compass, ShieldAlert } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: <Users className="w-6 h-6 text-amber-500" />,
      title: "Kaderisasi",
      desc: "Membentuk kader bangsa berkarakter nasionalis progresif dengan disiplin organisasi yang kokoh.",
    },
    {
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
      title: "Intelektualitas",
      desc: "Menajamkan nalar berpikir melalui kajian ilmiah, diskusi ideologis, dan penulisan kritis.",
    },
    {
      icon: <Compass className="w-6 h-6 text-emerald-500" />,
      title: "Pengabdian",
      desc: "Turun langsung mengadvokasi masyarakat Marhaen, mengimplementasikan Tri Dharma Perguruan Tinggi.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-red-600 uppercase mb-2">Tentang Kami</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Gerakan Mahasiswa Nasional Indonesia (GMNI) ITG
          </p>
          <div className="h-1 w-20 bg-red-600 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text content (Left side) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-950">
              Mewujudkan Mahasiswa yang Berwatak Kebangsaan, Berpikir Ilmiah, dan Berpihak pada Rakyat Miskin.
            </h3>
            
            <p className="text-zinc-600 leading-relaxed text-base sm:text-lg">
              DPK GMNI ITG (Institut Teknologi Garut) didirikan sebagai wadah berkumpulnya pemuda-pemudi yang rindu akan perubahan sosial berlandaskan pancasila dan ajaran Bung Karno, yaitu Marhaenisme.
            </p>
            
            <p className="text-zinc-600 leading-relaxed text-base">
              Kami bergerak aktif dalam merespon isu-isu lokal maupun nasional, baik di dalam wilayah kampus ITG maupun sosial kemasyarakatan di Kabupaten Garut. Di sini, kami belajar bersuara, berdiskusi secara demokratis, melatih jiwa kepemimpinan, dan mengasah kepekaan sosial.
            </p>

            <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl flex gap-3.5">
              <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-900 text-sm">Azas Perjuangan</h4>
                <p className="text-amber-800 text-xs mt-0.5 leading-relaxed">
                  GMNI adalah organisasi independen yang berasaskan Pancasila 1 Juni 1945 dan bermetodekan perjuangan Marhaenisme.
                </p>
              </div>
            </div>
          </div>

          {/* Cards Pillars (Right side) */}
          <div className="lg:col-span-5 space-y-6">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-zinc-50 border border-zinc-100 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-zinc-200 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex gap-4 items-start">
                  <div className="bg-white p-3.5 rounded-xl shadow-inner border border-zinc-100 group-hover:scale-110 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 text-lg group-hover:text-red-700 transition-colors duration-200">
                      {pillar.title}
                    </h4>
                    <p className="text-zinc-500 text-sm mt-1.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Statistics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-12 border-t border-zinc-100 text-center">
          <div>
            <span className="block text-3xl sm:text-4xl font-extrabold text-red-700">1954</span>
            <span className="text-zinc-500 text-xs sm:text-sm font-medium mt-1 block">Tahun GMNI Lahir</span>
          </div>
          <div>
            <span className="block text-3xl sm:text-4xl font-extrabold text-red-700">100+</span>
            <span className="text-zinc-500 text-xs sm:text-sm font-medium mt-1 block">Kader & Anggota</span>
          </div>
          <div>
            <span className="block text-3xl sm:text-4xl font-extrabold text-red-700">15+</span>
            <span className="text-zinc-500 text-xs sm:text-sm font-medium mt-1 block">Kajian & Diskusi / Thn</span>
          </div>
          <div>
            <span className="block text-3xl sm:text-4xl font-extrabold text-red-700">ITG</span>
            <span className="text-zinc-500 text-xs sm:text-sm font-medium mt-1 block">Fokus Basis Kampus</span>
          </div>
        </div>
      </div>
    </section>
  );
}
