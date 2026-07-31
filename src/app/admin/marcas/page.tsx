import AdminSidebar from '@/components/AdminSidebar';
import MarcasManager from './MarcasManager';
import { createClient } from '@/lib/supabase/server';
import { MOCK_MARCAS } from '@/lib/mockData';
import { Marca } from '@/lib/types';
import { Tag } from 'lucide-react';

export const revalidate = 0;

export default async function MarcasPage() {
  let marcas: Marca[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase.from('marcas').select('*').order('nome');
    if (data && data.length > 0) marcas = data as Marca[];
    else marcas = MOCK_MARCAS;
  } catch {
    marcas = MOCK_MARCAS;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
      <AdminSidebar />

      <main className="flex-1 space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-[#3F5B3F]" />
              <h1 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#2A382A]">
                Gerenciamento de Marcas
              </h1>
            </div>
            <p className="text-xs text-[#2A382A]/70 mt-1">
              Cadastre e organize as marcas parceiras de cosméticos do catálogo.
            </p>
          </div>
        </div>

        <MarcasManager initialMarcas={marcas} />
      </main>
    </div>
  );
}
