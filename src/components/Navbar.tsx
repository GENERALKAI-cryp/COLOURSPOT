"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/shibu-admin');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className={`bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-4 flex items-center shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${isAdmin ? 'justify-center' : 'justify-between'}`}>
          <Link href="/" className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/20 shrink-0">
              <span className="text-xs text-white">CS</span>
            </div>
            COLOUR SPOT
          </Link>
          
          {!isAdmin && (
            <>
              <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
                <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
                <Link href="/#order" className="hover:text-white transition-colors">Order Now</Link>
              </div>
              <Link href="/#order" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
