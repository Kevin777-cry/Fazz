import AdminSidebar from '@/components/AdminSidebar';
import AdminProductList from './AdminProductList';
import { createClient } from '@/lib/supabase/server';
import { MOCK_PRODUTOS } from '@/lib/mockData';
import { Produto } from '@/lib/types';
import Link from 'next/link';
import { Plus, Tag, Layers, Package } from 'lucide-react';

export const revalidate = 0; // Desativar cache estático para o painel admin

export default async function AdminDashboardPage() {
  let produtos: Produto[] = [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('produtos')
      .select('*, marcas(*), categorias(*)')
      .order('created_at', { ascending: false });

    if (data && data.length > 0) {
      produtos = data as Produto[];
    } else {
      produtos = MOCK_PRODUTOS;
    }
  } catch {
    produtos = MOCK_PRODUTOS;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
      <AdminSidebar />

      <main className="flex-1 space-y-6">
        
        {/* Cabeçalho do Painel Admin */}
        <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-[#3F5B3F]" />
              <h1 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#2A382A]">
                Gerenciamento de Produtos
              </h1>
            </div>
            <p className="text-xs text-[#2A382A]/70 mt-1">
              Cadastre, edite e acompanhe os itens visíveis no seu catálogo digital.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/produtos/novo"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3F5B3F] hover:bg-[#2F452F] text-white font-bold text-xs transition-all shadow-sm"
            >
              <Plus className="w-4 h-4 text-[#B08D57]" />
              <span>Novo Produto</span>
            </Link>

            <Link
              href="/admin/marcas"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F4F1EA] hover:bg-[#E6E0D4] text-[#3F5B3F] font-semibold text-xs transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Marcas</span>
            </Link>

            <Link
              href="/admin/categorias"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F4F1EA] hover:bg-[#E6E0D4] text-[#3F5B3F] font-semibold text-xs transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Categorias</span>
            </Link>
          </div>
        </div>

        {/* Tabela Interativa de Produtos */}
        <AdminProductList initialProdutos={produtos} />

      </main>
    </div>
  );
}
