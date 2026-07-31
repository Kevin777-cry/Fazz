'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Categoria } from '@/lib/types';
import { Plus, Trash2, Layers, Loader2 } from 'lucide-react';

interface CategoriasManagerProps {
  initialCategorias: Categoria[];
}

export default function CategoriasManager({ initialCategorias }: CategoriasManagerProps) {
  const [categorias, setCategorias] = useState<Categoria[]>(initialCategorias);
  const [novaCategoria, setNovaCategoria] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAddCategoria = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!novaCategoria.trim()) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('categorias')
        .insert([{ nome: novaCategoria.trim() }])
        .select()
        .single();

      if (data) {
        setCategorias((prev) => [...prev, data as Categoria]);
      } else {
        const itemMock: Categoria = {
          id: Date.now(),
          nome: novaCategoria.trim(),
        };
        setCategorias((prev) => [...prev, itemMock]);
      }

      setNovaCategoria('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      router.refresh();
    }
  };

  const handleDeleteCategoria = async (id: number, nome: string) => {
    if (!confirm(`Deseja remover a categoria "${nome}"?`)) return;

    try {
      const supabase = createClient();
      await supabase.from('categorias').delete().eq('id', id);
      setCategorias((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setCategorias((prev) => prev.filter((c) => c.id !== id));
    } finally {
      router.refresh();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Formulário de Adicionar Categoria */}
      <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm space-y-4 h-fit">
        <h3 className="font-['Outfit',sans-serif] text-base font-bold text-[#3F5B3F] flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#B08D57]" />
          <span>Nova Categoria</span>
        </h3>

        <form onSubmit={handleAddCategoria} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#2A382A] mb-1">
              Nome da Categoria <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={novaCategoria}
              onChange={(e) => setNovaCategoria(e.target.value)}
              placeholder="Ex: Maquiagem Natural"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-xs text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-[#3F5B3F] hover:bg-[#2F452F] text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4 text-[#B08D57]" />}
            <span>Cadastrar Categoria</span>
          </button>
        </form>
      </div>

      {/* Lista de Categorias */}
      <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm space-y-4">
        <h3 className="font-['Outfit',sans-serif] text-base font-bold text-[#2A382A]">
          Categorias Ativas ({categorias.length})
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {categorias.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E6E0D4] hover:border-[#3F5B3F] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#3F5B3F]/10 text-[#3F5B3F] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-xs text-[#2A382A] block">{cat.nome}</span>
                  <span className="text-[10px] text-[#2A382A]/60">ID: {cat.id}</span>
                </div>
              </div>

              <button
                onClick={() => handleDeleteCategoria(cat.id, cat.nome)}
                className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                title="Excluir categoria"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
