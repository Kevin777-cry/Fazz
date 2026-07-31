import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CatalogClient from './CatalogClient';
import { createClient } from '@/lib/supabase/server';
import { MOCK_CATEGORIAS, MOCK_MARCAS, MOCK_PRODUTOS } from '@/lib/mockData';
import { Categoria, Marca, Produto } from '@/lib/types';

export const revalidate = 60; // Revalidação a cada 60 segundos

export default async function HomePage() {
  let produtos: Produto[] = [];
  let categorias: Categoria[] = [];
  let marcas: Marca[] = [];

  try {
    const supabase = await createClient();

    // Buscar categorias
    const { data: dbCategorias } = await supabase
      .from('categorias')
      .select('*')
      .order('nome');

    // Buscar marcas
    const { data: dbMarcas } = await supabase
      .from('marcas')
      .select('*')
      .order('nome');

    // Buscar produtos com relacionamentos
    const { data: dbProdutos } = await supabase
      .from('produtos')
      .select('*, marcas(*), categorias(*)')
      .order('created_at', { ascending: false });

    if (dbCategorias && dbCategorias.length > 0) {
      categorias = dbCategorias as Categoria[];
    } else {
      categorias = MOCK_CATEGORIAS;
    }

    if (dbMarcas && dbMarcas.length > 0) {
      marcas = dbMarcas as Marca[];
    } else {
      marcas = MOCK_MARCAS;
    }

    if (dbProdutos && dbProdutos.length > 0) {
      produtos = dbProdutos as Produto[];
    } else {
      produtos = MOCK_PRODUTOS;
    }
  } catch (error) {
    console.warn('Usando dados simulados de fallback devido à ausência de credenciais do Supabase:', error);
    categorias = MOCK_CATEGORIAS;
    marcas = MOCK_MARCAS;
    produtos = MOCK_PRODUTOS;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <Header />

      {/* Hero Banner Terroso */}
      <section className="relative bg-[#3F5B3F] text-[#F4F1EA] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden shadow-inner">
        <div className="absolute inset-0 opacity-10 bg-[radial-[#B08D57]_1px,transparent_1px] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B08D57]/20 border border-[#B08D57]/40 text-[#B08D57] text-xs font-bold tracking-wide uppercase">
            <span>🌿 Cosméticos Botânicos & Naturais</span>
          </div>

          <h1 className="font-['Outfit',sans-serif] text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Curadoria Multimarca de <span className="text-[#B08D57]">Beleza Consciente</span>
          </h1>

          <p className="text-sm sm:text-base text-[#F4F1EA]/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Produtos livres de toxinas, 100% veganos e orgânicos para o seu ritual diário de autocuidado. Faça seu pedido diretamente via WhatsApp.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-semibold text-[#F4F1EA]/80">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#B08D57]"></span>
              Ingredientes Limpos
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#B08D57]"></span>
              Entrega Rápida
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#B08D57]"></span>
              Pedido via WhatsApp
            </span>
          </div>
        </div>
      </section>

      {/* Conteúdo Principal do Catálogo (Filtros + Vitrine) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <CatalogClient
          initialProdutos={produtos}
          categorias={categorias}
          marcas={marcas}
        />
      </main>

      <Footer />
    </div>
  );
}
