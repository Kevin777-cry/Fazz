import AdminSidebar from '@/components/AdminSidebar';
import ProductForm from '../../ProductForm';
import { createClient } from '@/lib/supabase/server';
import { MOCK_CATEGORIAS, MOCK_MARCAS, MOCK_PRODUTOS } from '@/lib/mockData';
import { Categoria, Marca, Produto } from '@/lib/types';
import { notFound } from 'next/navigation';

interface EditarProdutoPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditarProdutoPage({ params }: EditarProdutoPageProps) {
  const { id } = await params;
  let produto: Produto | null = null;
  let marcas: Marca[] = [];
  let categorias: Categoria[] = [];

  try {
    const supabase = await createClient();
    const { data: dbProduto } = await supabase
      .from('produtos')
      .select('*')
      .eq('id', id)
      .single();

    const { data: dbMarcas } = await supabase.from('marcas').select('*').order('nome');
    const { data: dbCategorias } = await supabase.from('categorias').select('*').order('nome');

    if (dbProduto) produto = dbProduto as Produto;
    if (dbMarcas && dbMarcas.length > 0) marcas = dbMarcas as Marca[];
    else marcas = MOCK_MARCAS;

    if (dbCategorias && dbCategorias.length > 0) categorias = dbCategorias as Categoria[];
    else categorias = MOCK_CATEGORIAS;
  } catch {
    // Fallback para mock data
  }

  if (!produto) {
    produto = MOCK_PRODUTOS.find((p) => p.id === id) || null;
    marcas = MOCK_MARCAS;
    categorias = MOCK_CATEGORIAS;
  }

  if (!produto) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
      <AdminSidebar />

      <main className="flex-1 space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm">
          <h1 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#2A382A]">
            Editar Produto
          </h1>
          <p className="text-xs text-[#2A382A]/70 mt-1">
            Altere os dados de &quot;{produto.nome}&quot;.
          </p>
        </div>

        <ProductForm produtoInicial={produto} marcas={marcas} categorias={categorias} />
      </main>
    </div>
  );
}
