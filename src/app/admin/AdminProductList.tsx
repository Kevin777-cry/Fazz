'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Produto, SELOS_INFO } from '@/lib/types';
import { Search, Edit3, Trash2, Eye, EyeOff, ExternalLink, Sparkles } from 'lucide-react';

interface AdminProductListProps {
  initialProdutos: Produto[];
}

export default function AdminProductList({ initialProdutos }: AdminProductListProps) {
  const [produtos, setProdutos] = useState<Produto[]>(initialProdutos);
  const [busca, setBusca] = useState('');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const router = useRouter();

  // Filtrar produtos por termo de busca
  const produtosFiltrados = produtos.filter((p) => {
    if (!busca.trim()) return true;
    const termo = busca.toLowerCase();
    return (
      p.nome.toLowerCase().includes(termo) ||
      p.marcas?.nome.toLowerCase().includes(termo) ||
      p.categorias?.nome.toLowerCase().includes(termo)
    );
  });

  // Alternar disponibilidade (disponível / indisponível)
  const handleToggleDisponivel = async (produto: Produto) => {
    setLoadingId(produto.id);
    const novoStatus = !produto.disponivel;

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('produtos')
        .update({ disponivel: novoStatus })
        .eq('id', produto.id);

      if (!error) {
        setProdutos((prev) =>
          prev.map((item) => (item.id === produto.id ? { ...item, disponivel: novoStatus } : item))
        );
      }
    } catch (err) {
      console.error('Erro ao alternar status no Supabase:', err);
    } finally {
      setLoadingId(null);
    }
  };

  // Excluir produto
  const handleDelete = async (id: string, nome: string) => {
    if (!confirm(`Tem certeza de que deseja excluir o produto "${nome}"?`)) return;

    setLoadingId(id);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('produtos').delete().eq('id', id);

      if (!error) {
        setProdutos((prev) => prev.filter((p) => p.id !== id));
      } else {
        // Fallback local se estiver usando dados simulados
        setProdutos((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err) {
      setProdutos((prev) => prev.filter((p) => p.id !== id));
    } finally {
      setLoadingId(null);
      router.refresh();
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6E0D4] p-6 shadow-sm space-y-6">
      
      {/* Barra de busca de produtos no Admin */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-[#F4F1EA]">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2A382A]/40" />
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar produto por nome, marca..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-xs text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
          />
        </div>

        <span className="text-xs font-semibold text-[#2A382A]/60">
          Exibindo {produtosFiltrados.length} de {produtos.length} produtos
        </span>
      </div>

      {/* Tabela de Produtos */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E6E0D4] text-[11px] font-bold text-[#3F5B3F] uppercase tracking-wider bg-[#FAF9F6]">
              <th className="py-3.5 px-4 rounded-l-xl">Produto</th>
              <th className="py-3.5 px-4">Marca / Categoria</th>
              <th className="py-3.5 px-4">Preço</th>
              <th className="py-3.5 px-4">Selos</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right rounded-r-xl">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F1EA] text-xs">
            {produtosFiltrados.map((produto) => {
              const precoFmt = produto.preco != null
                ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(produto.preco)
                : 'Sob consulta';

              return (
                <tr key={produto.id} className="hover:bg-[#FAF9F6]/60 transition-colors">
                  
                  {/* Coluna Produto (Foto + Nome) */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F4F1EA] shrink-0 border border-[#E6E0D4]">
                        {produto.imagem_url ? (
                          <Image
                            src={produto.imagem_url}
                            alt={produto.nome}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
                            Sem Foto
                          </div>
                        )}
                      </div>
                      <div className="space-y-0.5">
                        <Link
                          href={`/produto/${produto.id}`}
                          target="_blank"
                          className="font-bold text-[#2A382A] hover:text-[#3F5B3F] line-clamp-1 inline-flex items-center gap-1"
                        >
                          <span>{produto.nome}</span>
                          <ExternalLink className="w-3 h-3 text-[#2A382A]/40" />
                        </Link>
                        <span className="text-[11px] text-[#2A382A]/60 block">
                          Volume: {produto.volume || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Marca / Categoria */}
                  <td className="py-3.5 px-4">
                    <div className="space-y-1">
                      <span className="font-semibold text-[#3F5B3F] block">
                        {produto.marcas?.nome || 'Sem marca'}
                      </span>
                      <span className="text-[11px] text-[#B08D57] bg-[#F8F4EC] px-2 py-0.5 rounded-md inline-block font-medium">
                        {produto.categorias?.nome || 'Geral'}
                      </span>
                    </div>
                  </td>

                  {/* Preço */}
                  <td className="py-3.5 px-4 font-['Outfit',sans-serif] font-bold text-sm text-[#2A382A]">
                    {precoFmt}
                  </td>

                  {/* Selos */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      {produto.selos?.map((selo) => {
                        const info = SELOS_INFO[selo];
                        if (!info) return null;
                        return (
                          <span
                            key={selo}
                            className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200"
                          >
                            {info.label}
                          </span>
                        );
                      })}
                    </div>
                  </td>

                  {/* Status Toggle */}
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleDisponivel(produto)}
                      disabled={loadingId === produto.id}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                        produto.disponivel
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200'
                          : 'bg-rose-100 text-rose-800 border border-rose-300 hover:bg-rose-200'
                      }`}
                    >
                      {produto.disponivel ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      <span>{produto.disponivel ? 'Visível' : 'Oculto'}</span>
                    </button>
                  </td>

                  {/* Ações (Editar / Excluir) */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/admin/produtos/${produto.id}/editar`}
                        className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E6E0D4] text-[#3F5B3F] hover:bg-[#3F5B3F] hover:text-white transition-colors"
                        title="Editar Produto"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>

                      <button
                        onClick={() => handleDelete(produto.id, produto.nome)}
                        disabled={loadingId === produto.id}
                        className="p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors"
                        title="Excluir Produto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
