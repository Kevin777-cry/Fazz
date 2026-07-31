'use client';

import Link from 'next/link';
import { Leaf, MessageCircle, Heart, ShieldCheck, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2A382A] text-[#F4F1EA] mt-20 border-t border-[#3F5B3F]">
      {/* Guarantees section */}
      <div className="border-b border-white/10 bg-[#3F5B3F]/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#B08D57]/20 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57]">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white">100% Curadoria Limpa</h4>
              <p className="text-xs text-[#F4F1EA]/70">Sem parabenos, sulfatos ou fragrâncias sintéticas</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#B08D57]/20 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Multimarca Selecionada</h4>
              <p className="text-xs text-[#F4F1EA]/70">As melhores marcas botânicas do mercado</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#B08D57]/20 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Atendimento Personalizado</h4>
              <p className="text-xs text-[#F4F1EA]/70">Tire dúvidas e faça seu pedido direto no WhatsApp</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand info */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#3F5B3F] text-[#F4F1EA] flex items-center justify-center">
              <Leaf className="w-5 h-5 text-[#B08D57]" />
            </div>
            <span className="font-['Outfit',sans-serif] text-xl font-bold text-white">
              Flora<span className="text-[#B08D57]">Cosméticos</span>
            </span>
          </div>
          <p className="text-sm text-[#F4F1EA]/80 leading-relaxed max-w-md">
            Catálogo digital de cosméticos naturais, veganos e limpos. Conectamos você ao melhor da beleza consciente com entrega rápida e atendimento via WhatsApp.
          </p>
          <a
            href="https://wa.me/5516992724233?text=Ol%C3%A1!%20Encontrei%20o%20cat%C3%A1logo%20e%20gostaria%20de%20informa%C3%A7%C3%B5es."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Falar no WhatsApp: (16) 99272-4233</span>
          </a>
        </div>

        {/* Categories navigation */}
        <div>
          <h4 className="font-['Outfit',sans-serif] text-base font-semibold text-[#B08D57] mb-3">Categorias</h4>
          <ul className="space-y-2 text-sm text-[#F4F1EA]/80">
            <li><Link href="/?categoria=1" className="hover:text-[#B08D57] transition-colors">Rosto</Link></li>
            <li><Link href="/?categoria=2" className="hover:text-[#B08D57] transition-colors">Corpo e Cabelo</Link></li>
            <li><Link href="/?categoria=3" className="hover:text-[#B08D57] transition-colors">Higiene Íntima e Bebê</Link></li>
            <li><Link href="/?categoria=4" className="hover:text-[#B08D57] transition-colors">Aromaterapia</Link></li>
            <li><Link href="/?categoria=5" className="hover:text-[#B08D57] transition-colors">Kits e Presentes</Link></li>
          </ul>
        </div>

        {/* Administrative */}
        <div>
          <h4 className="font-['Outfit',sans-serif] text-base font-semibold text-[#B08D57] mb-3">Área Restrita</h4>
          <p className="text-xs text-[#F4F1EA]/70 mb-4">Acesso exclusivo para a administração e gestão de produtos da loja.</p>
          <Link
            href="/admin"
            className="inline-block px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-semibold transition-all"
          >
            Acessar Painel Admin &rarr;
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-[#F4F1EA]/60 flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} FloraCosméticos. Todos os direitos reservados.</p>
        <p className="mt-2 sm:mt-0 flex items-center justify-center gap-1">
          Feito com <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 inline" /> para a beleza consciente
        </p>
      </div>
    </footer>
  );
}
