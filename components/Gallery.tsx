"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      src: "/foto1.jpeg",
      title: "Penerimaan Anggota Baru (PPAB)",
      category: "Kaderisasi",
    },
    {
      src: "/foto2.jpeg",
      title: "Kajian Rutin & Diskusi Pemikiran",
      category: "Intelektual",
    },
    {
      src: "/foto3.jpeg",
      title: "Konsolidasi & Aksi Pengabdian Rakyat",
      category: "Advokasi",
    },
  ];

  return (
    <section id="galeri" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-red-600 uppercase mb-2">Dokumentasi</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Galeri Kegiatan DPK GMNI ITG
          </p>
          <div className="h-1 w-20 bg-red-600 mx-auto mt-4 rounded-full" />
          <p className="text-zinc-500 mt-4 text-sm sm:text-base">
            Potret perjuangan, kebersamaan, dan dinamika pergerakan kader GMNI ITG dalam berbagai aksi kaderisasi, intelektual, dan kemasyarakatan.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-zinc-100 aspect-video md:aspect-[4/3] flex items-center justify-center border border-zinc-100"
              onClick={() => setSelectedImage(img.src)}
            >
              {/* Image component */}
              <Image
                src={img.src}
                alt={img.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                priority={idx === 0}
              />
              
              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" >
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1 block">
                  {img.category}
                </span>
                <h3 className="text-white font-extrabold text-base sm:text-lg leading-tight mb-2">
                  {img.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-white/80 text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" /> Klik untuk memperbesar
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 transition-all duration-300">
          {/* Close Area */}
          <div className="absolute inset-0 cursor-default" onClick={() => setSelectedImage(null)} />
          
          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center z-10">
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 md:-top-12 md:-right-4 text-white hover:text-red-400 bg-black/40 hover:bg-black/80 p-2 rounded-full transition-colors z-20 focus:outline-none"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Modal Image */}
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={selectedImage}
                alt="Lightbox View"
                width={1200}
                height={800}
                className="max-h-[80vh] w-auto h-auto object-contain rounded-lg shadow-2xl border border-white/10"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
