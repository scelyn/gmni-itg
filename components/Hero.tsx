"use client";

import { ChevronDown } from "lucide-react";

export default function Hero() {
  const handleScrollToJoin = () => {
    const element = document.getElementById("join");

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-zinc-950"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-[10s] ease-out"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.68), rgba(15, 23, 42, 0.88)), url('/foto1.jpeg')",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Decorative Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 flex flex-col items-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-red-900/60 border border-red-700/60 text-amber-300 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 shadow-lg backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          Dewan Pengurus Komisariat
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-tight">
          Pejuang Pemikir

          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-400 to-red-600 drop-shadow-md">
            Pemikir Pejuang
          </span>
        </h1>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-amber-400 rounded-full mt-8 mb-8" />

        {/* Description */}
        <p className="max-w-3xl text-base sm:text-xl text-zinc-200 leading-relaxed drop-shadow text-center mb-12">
          <span className="font-bold text-white">
            DPK GMNI ITG
          </span>{" "}
          (Institut Teknologi Garut) merupakan wadah kaderisasi,
          intelektualitas, dan perjuangan mahasiswa progresif
          revolusioner yang berlandaskan ajaran Marhaenisme serta
          semangat perjuangan rakyat.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <button
            onClick={handleScrollToJoin}
            className="w-full sm:w-auto bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold px-8 py-4 rounded-full text-base uppercase tracking-wider shadow-lg shadow-red-700/30 hover:shadow-red-500/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Gabung Sekarang
          </button>

          <button
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 font-bold px-8 py-4 rounded-full text-base uppercase tracking-wider backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            Kenali Lebih Jauh
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <button
          onClick={() =>
            document
              .getElementById("about")
              ?.scrollIntoView({
                behavior: "smooth",
              })
          }
          className="text-white/60 hover:text-white transition-colors duration-200"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}