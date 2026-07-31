import AdminSidebar from '@/components/AdminSidebar';
import { createClient } from '@/lib/supabase/server';
import { MOCK_CATEGORIAS, MOCK_MARCAS, MOCK_PRODUTOS } from '@/lib/mockData';
import { Categoria, Marca, Produto } from '@/lib/types';
import Link from 'next/link';
import { Package, Tag, Layers, Plus, ExternalLink, ShieldCheck, ArrowRight, Eye } from 'lucide-react';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  let produtos: Produto[] = [];
  let marcas: Marca[] = [];
  let categorias: Categoria[] = [];

  try {
    const supabase = await createClient();

    const { data: dbProdutos } = await supabase.from('produtos').select('*, marcas(*), categorias(*)');
    const { data: dbMarcas } = await supabase.from('marcas').select('*');
    const { data: dbCategorias } = await supabase.from('categorias').select('*');

    if (dbProdutos && dbProdutos.length > 0) produtos = dbProdutos as Produto[];
    else produtos = MOCK_PRODUTOS;

    if (dbMarcas && dbMarcas.length > 0) marcas = dbMarcas as Marca[];
    else marcas = MOCK_MARCAS;

    if (dbCategorias && dbCategorias.length > 0) categorias = dbCategorias as Categoria[];
    else categorias = MOCK_CATEGORIAS;
  } catch {
    produtos = MOCK_PRODUTOS;
    marcas = MOCK_MARCAS;
    categorias = MOCK_CATEGORIAS;
  }

  const produtosAtivos = produtos.filter((p) => p.disponivel).length;

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
      <AdminSidebar />

      <main className="flex-1 space-y-6">
        
        {/* Cabeçalho do Dashboard */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6E0D4] shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3F5B3F]/10 text-[#3F5B3F] text-xs font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Painel Administrativo da Loja</span>
            </div>
            <h1 className="font-['Outfit',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#2A382A]">
              Visão Geral do Catálogo
            </h1>
            <p className="text-xs sm:text-sm text-[#2A382A]/70 mt-1">
              Acompanhe as métricas de produtos, marcas e categorias em tempo real.
            </p>
          </div>

          <Link
            href="/admin/produtos/novo"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#3F5B3F] hover:bg-[#2F452F] text-white font-bold text-xs shadow-md transition-all shrink-0"
          >
            <Plus className="w-4 h-4 text-[#B08D57]" />
            <span>Cadastrar Novo Produto</span>
          </Link>
        </div>

        {/* Cards de Métricas do Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#3F5B3F] text-[#F4F1EA] flex items-center justify-center shrink-0">
              <Package className="w-6 h-6 text-[#B08D57]" />
            </div>
            <div>
              <span className="text-2xl font-extrabold font-['Outfit',sans-serif] text-[#2A382A] block">
                {produtos.length}
              </span>
              <span className="text-xs font-semibold text-[#2A382A]/70">Produtos Cadastrados</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-300">
              <Eye className="w-6 h-6 text-emerald-700" />
            </div>
            <div>
              <span className="text-2xl font-extrabold font-['Outfit',sans-serif] text-[#2A382A] block">
                {produtosAtivos}
              </span>
              <span className="text-xs font-semibold text-[#2A382A]/70">Visíveis no Catálogo</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F8F4EC] text-[#B08D57] flex items-center justify-center shrink-0 border border-[#B08D57]/30">
              <Tag className="w-6 h-6 text-[#B08D57]" />
            </div>
            <div>
              <span className="text-2xl font-extrabold font-['Outfit',sans-serif] text-[#2A382A] block">
                {marcas.length}
              </span>
              <span className="text-xs font-semibold text-[#2A382A]/70">Marcas Parceiras</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0 border border-sky-300">
              <Layers className="w-6 h-6 text-sky-700" />
            </div>
            <div>
              <span className="text-2xl font-extrabold font-['Outfit',sans-serif] text-[#2A382A] block">
                {categorias.length}
              </span>
              <span className="text-xs font-semibold text-[#2A382A]/70">Categorias Ativas</span>
            </div>
          </div>

        </div>

        {/* Módulos e Atalhos Rápidos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#3F5B3F]/10 text-[#3F5B3F] flex items-center justify-center mb-3">
                <Package className="w-5 h-5" />
              </div>
              <h3 className="font-['Outfit',sans-serif] text-lg font-bold text-[#2A382A]">
                Gestão de Produtos
              </h3>
              <p className="text-xs text-[#2A382A]/70 mt-1">
                Visualize a tabela completa de produtos, faça alterações de preço, estoque e edições.
              </p>
            </div>
            <Link
              href="/admin/produtos"
              className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF9F6] hover:bg-[#3F5B3F] text-[#3F5B3F] hover:text-white font-semibold text-xs border border-[#E6E0D4] transition-all"
            >
              <span>Gerenciar Produtos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#B08D57]/10 text-[#B08D57] flex items-center justify-center mb-3">
                <Tag className="w-5 h-5" />
              </div>
              <h3 className="font-['Outfit',sans-serif] text-lg font-bold text-[#2A382A]">
                Gerenciamento de Marcas
              </h3>
              <p className="text-xs text-[#2A382A]/70 mt-1">
                Adicione novas marcas parceiras de cosméticos ou edite as já existentes.
              </p>
            </div>
            <Link
              href="/admin/marcas"
              className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF9F6] hover:bg-[#3F5B3F] text-[#3F5B3F] hover:text-white font-semibold text-xs border border-[#E6E0D4] transition-all"
            >
              <span>Gerenciar Marcas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-3">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-['Outfit',sans-serif] text-lg font-bold text-[#2A382A]">
                Gerenciamento de Categorias
              </h3>
              <p className="text-xs text-[#2A382A]/70 mt-1">
                Cadastre novas divisões de produtos (Rosto, Corpo, Aromaterapia, etc.).
              </p>
            </div>
            <Link
              href="/admin/categorias"
              className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF9F6] hover:bg-[#3F5B3F] text-[#3F5B3F] hover:text-white font-semibold text-xs border border-[#E6E0D4] transition-all"
            >
              <span>Gerenciar Categorias</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </main>
    </div>
  );
}
