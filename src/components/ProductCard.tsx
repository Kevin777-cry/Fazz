'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Produto, SELOS_INFO } from '@/lib/types';

interface ProductCardProps {
  produto: Produto;
}

export default function ProductCard({ produto }: ProductCardProps) {
  // WhatsApp link customizado conforme especificação
  const whatsappText = encodeURIComponent(`Olá! Tenho interesse no produto: ${produto.nome}`);
  const whatsappUrl = `https://wa.me/5516992724233?text=${whatsappText}`;

  const precoFormatado = produto.preco != null
    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(produto.preco)
    : 'Sob consulta';

  return (
    <div className="group bg-white rounded-2xl border border-[#E6E0D4] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      
      {/* Imagem do Produto + Selos em Overlay */}
      <div className="relative aspect-square w-full bg-[#F4F1EA] overflow-hidden">
        <Link href={`/produto/${produto.id}`} className="block w-full h-full">
          {produto.imagem_url ? (
            <Image
              src={produto.imagem_url}
              alt={produto.nome}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#3F5B3F]/40 font-medium text-sm">
              Sem Imagem
            </div>
          )}
        </Link>

        {/* Marca Badge */}
        {produto.marcas?.nome && (
          <div className="absolute top-3 left-3 bg-[#FAF9F6]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#E6E0D4] text-xs font-semibold text-[#3F5B3F] shadow-sm">
            {produto.marcas.nome}
          </div>
        )}

        {/* Volume Badge */}
        {produto.volume && (
          <div className="absolute top-3 right-3 bg-[#2A382A]/80 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-medium text-white shadow-sm">
            {produto.volume}
          </div>
        )}
      </div>

      {/* Conteúdo do Card */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Categoria */}
          {produto.categorias?.nome && (
            <span className="text-xs font-semibold text-[#B08D57] uppercase tracking-wider block mb-1">
              {produto.categorias.nome}
            </span>
          )}

          {/* Nome do Produto */}
          <Link href={`/produto/${produto.id}`} className="group-hover:text-[#3F5B3F] transition-colors">
            <h3 className="font-['Outfit',sans-serif] text-lg font-bold text-[#2A382A] line-clamp-2 leading-snug">
              {produto.nome}
            </h3>
          </Link>

          {/* Descrição curta */}
          {produto.descricao_curta && (
            <p className="text-xs text-[#2A382A]/70 line-clamp-2 mt-1.5 leading-relaxed">
              {produto.descricao_curta}
            </p>
          )}

          {/* Ingrediente Chave */}
          {produto.ingrediente_chave && (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-[#3F5B3F] bg-[#F0F4F0] px-2.5 py-1 rounded-lg w-fit">
              <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
              <span className="font-medium line-clamp-1">Ingrediente: {produto.ingrediente_chave}</span>
            </div>
          )}

          {/* Badges de Selos */}
          {produto.selos && produto.selos.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {produto.selos.map((selo) => {
                const info = SELOS_INFO[selo];
                if (!info) return null;
                return (
                  <span
                    key={selo}
                    className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${info.color}`}
                  >
                    <span>{info.icon}</span>
                    <span>{info.label}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Rodapé do Card: Preço e Ações */}
        <div className="pt-3 border-t border-[#F4F1EA] flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-[#2A382A]/60 font-medium">Preço</span>
            <span className="font-['Outfit',sans-serif] text-xl font-extrabold text-[#3F5B3F]">
              {precoFormatado}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/produto/${produto.id}`}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-[#F4F1EA] hover:bg-[#E6E0D4] text-[#3F5B3F] font-semibold text-xs transition-colors"
            >
              <span>Detalhes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs transition-all shadow-sm hover:shadow"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Pedir WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
