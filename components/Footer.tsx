import { Flame, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-red-700 p-2 rounded-lg text-white">
                <Flame className="w-5 h-5 fill-current" />
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white">
                DPK <span className="text-amber-400">GMNI</span> ITG
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
              Wadah perjuangan dan pembentukan intelektual marhaenis yang tangguh, setia pada pancasila, serta konsisten mengawal kemerdekaan hakiki rakyat marhaen.
            </p>
            <div className="flex space-x-4 pt-2">
              {/* Instagram SVG */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-zinc-900 hover:bg-red-700 hover:text-white p-2.5 rounded-xl transition-colors duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>

              {/* Facebook SVG */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-zinc-900 hover:bg-red-700 hover:text-white p-2.5 rounded-xl transition-colors duration-300"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>

              {/* Youtube SVG */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-zinc-900 hover:bg-red-700 hover:text-white p-2.5 rounded-xl transition-colors duration-300"
                aria-label="Youtube"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-amber-400 transition-colors duration-200 block">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors duration-200 block">Tentang Kami</a>
              </li>
              <li>
                <a href="#kegiatan" className="hover:text-amber-400 transition-colors duration-200 block">Kegiatan & Kajian</a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-amber-400 transition-colors duration-200 block">Galeri Dokumentasi</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Sekretariat</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-zinc-500">
                  Jl. Mayor Syamsu No.1, Jayaraga, Kec. Tarogong Kidul, Kabupaten Garut, Jawa Barat 44151 (Kampus ITG)
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <a href="mailto:gmni.itg@gmail.com" className="hover:text-white transition-colors duration-200">
                  gmni.itg@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-900 mt-12 pt-8 text-center text-xs text-zinc-600 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} DPK GMNI ITG. All rights reserved.</p>
          <p>
            Dirancang dengan rasa hormat untuk perjuangan rakyat Marhaen.
          </p>
        </div>
      </div>
    </footer>
  );
}
