'use client';

import Link from 'next/link';
import { Leaf, Lock, MessageCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E6E0D4] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Header */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-[#3F5B3F] text-[#F4F1EA] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
              <Leaf className="w-6 h-6 text-[#B08D57]" />
            </div>
            <div>
              <span className="font-['Outfit',sans-serif] text-2xl font-bold tracking-tight text-[#3F5B3F] block leading-tight">
                Flora<span className="text-[#B08D57]">Cosméticos</span>
              </span>
              <span className="text-xs font-medium text-[#2A382A]/70 tracking-widest uppercase block">
                Beleza Natural & Botânica
              </span>
            </div>
          </Link>

          {/* Quick Actions (WhatsApp & Admin link) */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="https://wa.me/5516992724233?text=Ol%C3%A1!%20Gostaria%20de%20d%C3%BAvidas%20sobre%20os%20produtos%20do%20cat%C3%A1logo."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white font-medium text-sm hover:bg-emerald-800 transition-all shadow-sm hover:shadow"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp da Loja</span>
            </a>

            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F4F1EA] border border-[#E6E0D4] text-[#3F5B3F] hover:bg-[#3F5B3F] hover:text-white transition-all text-sm font-semibold"
              title="Painel Administrativo"
            >
              <Lock className="w-4 h-4" />
              <span className="hidden md:inline">Painel Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
