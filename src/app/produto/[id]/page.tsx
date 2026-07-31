import { createClient } from '@/lib/supabase/server';
import { MOCK_PRODUTOS } from '@/lib/mockData';
import { Produto, SELOS_INFO, BENEFICIOS_INFO } from '@/lib/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MessageCircle, ArrowLeft, Sparkles, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { id } = await params;
  let produto: Produto | null = null;

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('produtos')
      .select('*, marcas(*), categorias(*)')
      .eq('id', id)
      .single();

    if (data) produto = data as Produto;
  } catch {
    // ignore
  }

  if (!produto) {
    produto = MOCK_PRODUTOS.find((p) => p.id === id) || null;
  }

  if (!produto) return { title: 'Produto Não Encontrado | FloraCosméticos' };

  return {
    title: `${produto.nome} | FloraCosméticos`,
    description: produto.descricao_curta || produto.descricao_completa?.slice(0, 160),
    openGraph: {
      title: `${produto.nome} | FloraCosméticos`,
      description: produto.descricao_curta || '',
      images: produto.imagem_url ? [{ url: produto.imagem_url }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  let produto: Produto | null = null;
  let relacionados: Produto[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('produtos')
      .select('*, marcas(*), categorias(*)')
      .eq('id', id)
      .single();

    if (data) {
      produto = data as Produto;
      
      // Buscar produtos relacionados da mesma categoria ou marca
      const { data: relData } = await supabase
        .from('produtos')
        .select('*, marcas(*), categorias(*)')
        .neq('id', id)
        .limit(3);
      if (relData) relacionados = relData as Produto[];
    }
  } catch (error) {
    console.warn('Erro ao carregar produto do Supabase, utilizando mock:', error);
  }

  if (!produto) {
    produto = MOCK_PRODUTOS.find((p) => p.id === id) || null;
    relacionados = MOCK_PRODUTOS.filter((p) => p.id !== id).slice(0, 3);
  }

  if (!produto) {
    notFound();
  }

  const precoFormatado = produto.preco != null
    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(produto.preco)
    : 'Sob consulta';

  // Link do WhatsApp conforme requisito exato:
  // https://wa.me/5516992724233?text=Olá! Tenho interesse no produto: [nome do produto]
  const whatsappText = encodeURIComponent(`Olá! Tenho interesse no produto: ${produto.nome}`);
  const whatsappUrl = `https://wa.me/5516992724233?text=${whatsappText}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Link Voltar ao Catálogo */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E6E0D4] text-[#3F5B3F] hover:bg-[#3F5B3F] hover:text-white font-semibold text-xs transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Catálogo</span>
          </Link>
        </div>

        {/* Detalhe Principal do Produto */}
        <div className="bg-white rounded-3xl border border-[#E6E0D4] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Coluna da Imagem */}
          <div className="space-y-4">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F4F1EA] border border-[#E6E0D4] shadow-inner">
              {produto.imagem_url ? (
                <Image
                  src={produto.imagem_url}
                  alt={produto.nome}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#3F5B3F]/40 font-semibold">
                  Sem foto disponível
                </div>
              )}

              {/* Badge de Disponibilidade */}
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                  produto.disponivel
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-rose-100 text-rose-800 border border-rose-300'
                }`}>
                  {produto.disponivel ? 'Disponível em Estoque' : 'Indisponível no Momento'}
                </span>
              </div>
            </div>
          </div>

          {/* Coluna de Informações do Produto */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              {/* Marca & Categoria */}
              <div className="flex items-center gap-3 flex-wrap">
                {produto.marcas?.nome && (
                  <span className="px-3 py-1 rounded-full bg-[#3F5B3F] text-white text-xs font-bold uppercase tracking-wider">
                    {produto.marcas.nome}
                  </span>
                )}
                {produto.categorias?.nome && (
                  <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E6E0D4] text-[#B08D57] text-xs font-semibold">
                    {produto.categorias.nome}
                  </span>
                )}
                {produto.volume && (
                  <span className="text-xs font-medium text-[#2A382A]/70 bg-[#F4F1EA] px-2.5 py-1 rounded-lg">
                    Volume: {produto.volume}
                  </span>
                )}
              </div>

              {/* Nome do Produto */}
              <h1 className="font-['Outfit',sans-serif] text-2xl sm:text-4xl font-extrabold text-[#2A382A] tracking-tight leading-tight">
                {produto.nome}
              </h1>

              {/* Preço grande */}
              <div className="py-2 border-y border-[#F4F1EA] flex items-baseline gap-3">
                <span className="text-xs font-medium text-[#2A382A]/60 uppercase tracking-wider">Preço:</span>
                <span className="font-['Outfit',sans-serif] text-3xl sm:text-4xl font-extrabold text-[#3F5B3F]">
                  {precoFormatado}
                </span>
              </div>

              {/* Ingrediente Chave Highlight */}
              {produto.ingrediente_chave && (
                <div className="bg-[#F0F4F0] border border-[#3F5B3F]/20 rounded-2xl p-4 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-[#3F5B3F] uppercase tracking-wide block">
                      Ingrediente Chave Botânico
                    </span>
                    <p className="text-sm font-semibold text-[#2A382A] mt-0.5">
                      {produto.ingrediente_chave}
                    </p>
                  </div>
                </div>
              )}

              {/* Selos (Vegano, Clean Beauty, Orgânico) */}
              {produto.selos && produto.selos.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-2">
                    Garantias & Selos
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {produto.selos.map((selo) => {
                      const info = SELOS_INFO[selo];
                      if (!info) return null;
                      return (
                        <div
                          key={selo}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${info.color}`}
                        >
                          <span>{info.icon}</span>
                          <span>{info.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Benefícios */}
              {produto.beneficios && produto.beneficios.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-2">
                    Benefícios para a Pele
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {produto.beneficios.map((ben) => {
                      const info = BENEFICIOS_INFO[ben];
                      if (!info) return null;
                      return (
                        <div
                          key={ben}
                          className="flex items-start gap-2 bg-[#FAF9F6] p-2.5 rounded-xl border border-[#E6E0D4] text-xs"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#3F5B3F] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-[#2A382A] block">{info.label}</span>
                            <span className="text-[#2A382A]/70 text-[11px]">{info.description}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Descrição Completa */}
              {produto.descricao_completa && (
                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-bold text-[#3F5B3F] uppercase tracking-wider">
                    Descrição Detalhada
                  </h3>
                  <p className="text-sm text-[#2A382A]/80 leading-relaxed whitespace-pre-line">
                    {produto.descricao_completa}
                  </p>
                </div>
              )}
            </div>

            {/* BOTÃO PEDIR NO WHATSAPP */}
            <div className="pt-4 border-t border-[#F4F1EA] space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <MessageCircle className="w-6 h-6 fill-white" />
                <span>Pedir no WhatsApp</span>
              </a>

              <p className="text-center text-xs text-[#2A382A]/60 flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#3F5B3F]" />
                Atendimento direto com a equipe da loja para tirar dúvidas e finalizar seu pedido.
              </p>
            </div>

          </div>

        </div>

        {/* Produtos Relacionados */}
        {relacionados.length > 0 && (
          <div className="space-y-6 pt-6">
            <div className="flex items-center justify-between border-b border-[#E6E0D4] pb-4">
              <h2 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#3F5B3F]">
                Você Também Pode Gostar
              </h2>
              <Link href="/" className="text-xs font-bold text-[#B08D57] hover:underline">
                Ver Todo o Catálogo &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relacionados.map((rel) => (
                <ProductCard key={rel.id} produto={rel} />
              ))}
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
