import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Kegiatan from "@/components/Kegiatan";
import Gallery from "@/components/Gallery";
import JoinForm from "@/components/JoinForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-red-700 selection:text-white antialiased">
      {/* Header / Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* HERO SECTION */}
        <Hero />

        {/* ABOUT SECTION */}
        <About />

        {/* KEGIATAN SECTION */}
        <Kegiatan />

        {/* GALLERY SECTION */}
        <Gallery />

        {/* JOIN FORM SECTION */}
        <JoinForm />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
