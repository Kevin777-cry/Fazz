import AdminSidebar from '@/components/AdminSidebar';
import CategoriasManager from './CategoriasManager';
import { createClient } from '@/lib/supabase/server';
import { MOCK_CATEGORIAS } from '@/lib/mockData';
import { Categoria } from '@/lib/types';
import { Layers } from 'lucide-react';

export const revalidate = 0;

export default async function CategoriasPage() {
  let categorias: Categoria[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase.from('categorias').select('*').order('nome');
    if (data && data.length > 0) categorias = data as Categoria[];
    else categorias = MOCK_CATEGORIAS;
  } catch {
    categorias = MOCK_CATEGORIAS;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
      <AdminSidebar />

      <main className="flex-1 space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#3F5B3F]" />
              <h1 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#2A382A]">
                Gerenciamento de Categorias
              </h1>
            </div>
            <p className="text-xs text-[#2A382A]/70 mt-1">
              Organize os segmentos de produtos da loja (Rosto, Corpo, Aromaterapia, etc.).
            </p>
          </div>
        </div>

        <CategoriasManager initialCategorias={categorias} />
      </main>
    </div>
  );
}
