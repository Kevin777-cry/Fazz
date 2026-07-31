import AdminSidebar from '@/components/AdminSidebar';
import ProductForm from '../ProductForm';
import { createClient } from '@/lib/supabase/server';
import { MOCK_CATEGORIAS, MOCK_MARCAS } from '@/lib/mockData';
import { Categoria, Marca } from '@/lib/types';
import Link from 'next/link';

export default async function NovoProdutoPage() {
  let marcas: Marca[] = [];
  let categorias: Categoria[] = [];

  try {
    const supabase = await createClient();
    const { data: dbMarcas } = await supabase.from('marcas').select('*').order('nome');
    const { data: dbCategorias } = await supabase.from('categorias').select('*').order('nome');

    if (dbMarcas && dbMarcas.length > 0) marcas = dbMarcas as Marca[];
    else marcas = MOCK_MARCAS;

    if (dbCategorias && dbCategorias.length > 0) categorias = dbCategorias as Categoria[];
    else categorias = MOCK_CATEGORIAS;
  } catch {
    marcas = MOCK_MARCAS;
    categorias = MOCK_CATEGORIAS;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
      <AdminSidebar />

      <main className="flex-1 space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm">
          <h1 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#2A382A]">
            Cadastrar Novo Produto
          </h1>
          <p className="text-xs text-[#2A382A]/70 mt-1">
            Preencha os campos abaixo para disponibilizar o produto no catálogo digital.
          </p>
        </div>

        <ProductForm marcas={marcas} categorias={categorias} />
      </main>
    </div>
  );
}
