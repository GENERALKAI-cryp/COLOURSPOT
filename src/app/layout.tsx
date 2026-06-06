import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Colour Spot | Professional Graphic Design",
  description: "Premium DTP, Printing and Online Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-50 antialiased overflow-x-hidden selection:bg-pink-500/30 selection:text-pink-200`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
