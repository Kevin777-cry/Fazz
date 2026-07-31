'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import { Categoria, Marca, Produto, FilterState } from '@/lib/types';
import { Filter, SlidersHorizontal, X } from 'lucide-react';

interface CatalogClientProps {
  initialProdutos: Produto[];
  categorias: Categoria[];
  marcas: Marca[];
}

export default function CatalogClient({
  initialProdutos,
  categorias,
  marcas,
}: CatalogClientProps) {
  const [filters, setFilters] = useState<FilterState>({
    categoriaId: '',
    marcaId: '',
    beneficio: '',
    selo: '',
    busca: '',
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filtragem dinâmica de produtos
  const produtosFiltrados = useMemo(() => {
    return initialProdutos.filter((produto) => {
      // Filtro por Categoria
      if (filters.categoriaId && String(produto.categoria_id) !== filters.categoriaId) {
        return false;
      }

      // Filtro por Marca
      if (filters.marcaId && String(produto.marca_id) !== filters.marcaId) {
        return false;
      }

      // Filtro por Selo
      if (filters.selo && (!produto.selos || !produto.selos.includes(filters.selo as any))) {
        return false;
      }

      // Filtro por Benefício
      if (
        filters.beneficio &&
        (!produto.beneficios || !produto.beneficios.includes(filters.beneficio as any))
      ) {
        return false;
      }

      // Filtro por Busca (Nome, descrição ou ingrediente)
      if (filters.busca.trim()) {
        const termo = filters.busca.toLowerCase();
        const nomeMatch = produto.nome.toLowerCase().includes(termo);
        const descCurtaMatch = produto.descricao_curta?.toLowerCase().includes(termo);
        const descCompMatch = produto.descricao_completa?.toLowerCase().includes(termo);
        const ingredienteMatch = produto.ingrediente_chave?.toLowerCase().includes(termo);
        const marcaMatch = produto.marcas?.nome.toLowerCase().includes(termo);

        if (!nomeMatch && !descCurtaMatch && !descCompMatch && !ingredienteMatch && !marcaMatch) {
          return false;
        }
      }

      return true;
    });
  }, [initialProdutos, filters]);

  return (
    <div className="space-y-6">
      
      {/* Botão de abrir filtros em telas menores (Mobile) */}
      <div className="flex lg:hidden items-center justify-between bg-white p-4 rounded-2xl border border-[#E6E0D4] shadow-sm">
        <div>
          <span className="font-['Outfit',sans-serif] text-base font-bold text-[#2A382A]">Produtos</span>
          <span className="text-xs text-[#2A382A]/60 block">{produtosFiltrados.length} item(ns)</span>
        </div>
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3F5B3F] text-white text-xs font-semibold shadow-sm"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#B08D57]" />
          <span>Filtrar Produtos</span>
        </button>
      </div>

      {/* Modal de Filtros Mobile */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end lg:hidden">
          <div className="w-full max-w-xs bg-[#FAF9F6] h-full overflow-y-auto p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6E0D4]">
                <h3 className="font-['Outfit',sans-serif] text-lg font-bold text-[#3F5B3F]">Filtros</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-lg bg-gray-200 text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ProductFilters
                categorias={categorias}
                marcas={marcas}
                filters={filters}
                onFilterChange={setFilters}
                totalResultados={produtosFiltrados.length}
              />
            </div>
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="mt-4 w-full py-3 rounded-xl bg-[#3F5B3F] text-white text-sm font-bold shadow"
            >
              Ver {produtosFiltrados.length} produto(s)
            </button>
          </div>
        </div>
      )}

      {/* Layout Desktop: Sidebar de Filtros + Grid de Produtos */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar de Filtros (Desktop) */}
        <aside className="hidden lg:block lg:col-span-1 sticky top-24">
          <ProductFilters
            categorias={categorias}
            marcas={marcas}
            filters={filters}
            onFilterChange={setFilters}
            totalResultados={produtosFiltrados.length}
          />
        </aside>

        {/* Grade de Produtos */}
        <section className="lg:col-span-3">
          {produtosFiltrados.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {produtosFiltrados.map((produto) => (
                <ProductCard key={produto.id} produto={produto} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E6E0D4] p-12 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[#F4F1EA] text-[#3F5B3F] flex items-center justify-center mx-auto">
                <Filter className="w-8 h-8" />
              </div>
              <h3 className="font-['Outfit',sans-serif] text-xl font-bold text-[#2A382A]">
                Nenhum produto encontrado
              </h3>
              <p className="text-sm text-[#2A382A]/70 max-w-md mx-auto">
                Tente ajustar os termos de busca ou remover alguns filtros para visualizar mais opções do catálogo.
              </p>
              <button
                onClick={() =>
                  setFilters({
                    categoriaId: '',
                    marcaId: '',
                    beneficio: '',
                    selo: '',
                    busca: '',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3F5B3F] text-white font-semibold text-xs shadow hover:bg-[#2F452F] transition-colors"
              >
                Limpar Todos os Filtros
              </button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
