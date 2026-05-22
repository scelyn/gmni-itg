"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section on scroll
      const sections = ["home", "about", "kegiatan", "galeri", "join"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);

        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (
            scrollPosition >= top &&
            scrollPosition < top + height
          ) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Tentang", href: "#about", id: "about" },
    { name: "Kegiatan", href: "#kegiatan", id: "kegiatan" },
    { name: "Galeri", href: "#galeri", id: "galeri" },
  ];

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setIsOpen(false);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-red-800/95 backdrop-blur-md shadow-lg border-b border-red-700/50 py-3"
          : "bg-gradient-to-b from-black/80 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">

          {/* Logo */}
          <div
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            {/* Logo Image */}
            <div className="relative">
              <img
                src="/logo.png"
                alt="Logo GMNI"
                className="w-11 h-11 object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Text */}
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-wider text-white drop-shadow-md">
                DPK <span className="text-amber-400">GMNI</span> ITG
              </span>

              <p className="text-[9px] text-amber-300/80 tracking-widest uppercase font-semibold -mt-1 block">
                Pejuang Pemikir
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex space-x-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) =>
                      handleScrollTo(e, link.id)
                    }
                    className={`relative text-sm font-medium tracking-wide uppercase transition-colors duration-300 py-2 ${
                      activeSection === link.id
                        ? "text-amber-300 font-bold"
                        : "text-white/90 hover:text-amber-200"
                    }`}
                  >
                    {link.name}

                    {activeSection === link.id && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-400 rounded-full" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#join"
              onClick={(e) =>
                handleScrollTo(e, "join")
              }
              className="bg-amber-400 hover:bg-amber-300 text-red-950 font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 shadow-md shadow-amber-400/25 active:scale-95"
            >
              Gabung Sekarang
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-red-700 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-[60px] left-0 w-full bg-red-900 border-b border-red-700/60 transition-all duration-300 origin-top shadow-xl ${
          isOpen
            ? "scale-y-100 opacity-100 visible"
            : "scale-y-0 opacity-0 invisible"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) =>
                handleScrollTo(e, link.id)
              }
              className={`block px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                activeSection === link.id
                  ? "bg-red-800 text-amber-300 border-l-4 border-amber-400"
                  : "text-white/95 hover:bg-red-800/50 hover:text-white"
              }`}
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 px-4">
            <a
              href="#join"
              onClick={(e) =>
                handleScrollTo(e, "join")
              }
              className="block w-full text-center bg-amber-400 hover:bg-amber-300 text-red-950 font-bold text-sm uppercase tracking-wider py-3.5 rounded-xl transition-colors shadow-lg shadow-amber-400/10"
            >
              Gabung Sekarang
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}