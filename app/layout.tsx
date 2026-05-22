import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "DPK GMNI ITG | Pejuang Pemikir - Pemikir Pejuang",
  description: "Website Resmi Dewan Pengurus Komisariat Gerakan Mahasiswa Nasional Indonesia Institut Teknologi Garut (DPK GMNI ITG). Wadah kaderisasi, intelektualitas, dan pengabdian marhaenis.",
  keywords: "GMNI, ITG, Institut Teknologi Garut, Garut, Marhaenisme, Soekarno, Mahasiswa Nasionalis, Pejuang Pemikir",
  authors: [{ name: "DPK GMNI ITG" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased text-zinc-900 bg-zinc-950">
        {children}
      </body>
    </html>
  );
}
