'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Marca } from '@/lib/types';
import { Plus, Trash2, Tag, Loader2, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface MarcasManagerProps {
  initialMarcas: Marca[];
}

export default function MarcasManager({ initialMarcas }: MarcasManagerProps) {
  const [marcas, setMarcas] = useState<Marca[]>(initialMarcas);
  const [novaMarca, setNovaMarca] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAddMarca = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!novaMarca.trim()) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('marcas')
        .insert([{ nome: novaMarca.trim(), logo_url: logoUrl || null }])
        .select()
        .single();

      if (data) {
        setMarcas((prev) => [...prev, data as Marca]);
      } else {
        const itemMock: Marca = {
          id: Date.now(),
          nome: novaMarca.trim(),
          logo_url: logoUrl || null,
        };
        setMarcas((prev) => [...prev, itemMock]);
      }

      setNovaMarca('');
      setLogoUrl('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      router.refresh();
    }
  };

  const handleDeleteMarca = async (id: number, nome: string) => {
    if (!confirm(`Deseja remover a marca "${nome}"?`)) return;

    try {
      const supabase = createClient();
      await supabase.from('marcas').delete().eq('id', id);
      setMarcas((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setMarcas((prev) => prev.filter((m) => m.id !== id));
    } finally {
      router.refresh();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Formulário de Adicionar Marca */}
      <div className="bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm space-y-4 h-fit">
        <h3 className="font-['Outfit',sans-serif] text-base font-bold text-[#3F5B3F] flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#B08D57]" />
          <span>Adicionar Marca</span>
        </h3>

        <form onSubmit={handleAddMarca} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#2A382A] mb-1">
              Nome da Marca <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={novaMarca}
              onChange={(e) => setNovaMarca(e.target.value)}
              placeholder="Ex: Sativa Botanicals"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-xs text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A382A] mb-1">URL do Logo (Opcional)</label>
            <input
              type="url"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-xs text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-[#3F5B3F] hover:bg-[#2F452F] text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4 text-[#B08D57]" />}
            <span>Cadastrar Marca</span>
          </button>
        </form>
      </div>

      {/* Lista de Marcas */}
      <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-[#E6E0D4] shadow-sm space-y-4">
        <h3 className="font-['Outfit',sans-serif] text-base font-bold text-[#2A382A]">
          Marcas Cadastradas ({marcas.length})
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {marcas.map((marca) => (
            <div
              key={marca.id}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E6E0D4] hover:border-[#3F5B3F] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4F1EA] border border-[#E6E0D4] flex items-center justify-center shrink-0 overflow-hidden relative">
                  {marca.logo_url ? (
                    <Image
                      src={marca.logo_url}
                      alt={marca.nome}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <Tag className="w-4 h-4 text-[#3F5B3F]" />
                  )}
                </div>
                <div>
                  <span className="font-bold text-xs text-[#2A382A] block">{marca.nome}</span>
                  <span className="text-[10px] text-[#2A382A]/60">ID: {marca.id}</span>
                </div>
              </div>

              <button
                onClick={() => handleDeleteMarca(marca.id, marca.nome)}
                className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                title="Excluir marca"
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
