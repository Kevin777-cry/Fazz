'use client';

import { Search, Filter, X, Check, RotateCcw } from 'lucide-react';
import { Categoria, Marca, SeloType, BeneficioType, SELOS_INFO, BENEFICIOS_INFO, FilterState } from '@/lib/types';

interface ProductFiltersProps {
  categorias: Categoria[];
  marcas: Marca[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  totalResultados: number;
}

export default function ProductFilters({
  categorias,
  marcas,
  filters,
  onFilterChange,
  totalResultados,
}: ProductFiltersProps) {

  const handleBuscaChange = (val: string) => {
    onFilterChange({ ...filters, busca: val });
  };

  const handleCategoriaSelect = (catId: string) => {
    onFilterChange({ ...filters, categoriaId: filters.categoriaId === catId ? '' : catId });
  };

  const handleMarcaSelect = (marcaId: string) => {
    onFilterChange({ ...filters, marcaId: filters.marcaId === marcaId ? '' : marcaId });
  };

  const handleBeneficioSelect = (ben: string) => {
    onFilterChange({ ...filters, beneficio: filters.beneficio === ben ? '' : ben });
  };

  const handleSeloSelect = (selo: string) => {
    onFilterChange({ ...filters, selo: filters.selo === selo ? '' : selo });
  };

  const clearAllFilters = () => {
    onFilterChange({
      categoriaId: '',
      marcaId: '',
      beneficio: '',
      selo: '',
      busca: '',
    });
  };

  const hasActiveFilters = Boolean(
    filters.categoriaId || filters.marcaId || filters.beneficio || filters.selo || filters.busca
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E6E0D4] p-5 shadow-sm space-y-6">
      
      {/* Cabeçalho dos Filtros + Botão Limpar */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F4F1EA]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#3F5B3F]/10 text-[#3F5B3F] flex items-center justify-center">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-['Outfit',sans-serif] text-base font-bold text-[#2A382A]">Filtros do Catálogo</h2>
            <span className="text-xs text-[#2A382A]/60">{totalResultados} produto(s) encontrado(s)</span>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Limpar</span>
          </button>
        )}
      </div>

      {/* Campo de Busca por Nome */}
      <div>
        <label className="block text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-2">
          Buscar por Nome ou Ingrediente
        </label>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2A382A]/40" />
          <input
            type="text"
            value={filters.busca}
            onChange={(e) => handleBuscaChange(e.target.value)}
            placeholder="Ex: Sérum, Melaleuca, Argila..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] placeholder-[#2A382A]/40 focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30 focus:border-[#3F5B3F] transition-all"
          />
          {filters.busca && (
            <button
              onClick={() => handleBuscaChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2A382A]/40 hover:text-[#2A382A]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filtro de Categorias (Pills) */}
      <div>
        <label className="block text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-2">
          Categoria
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => handleCategoriaSelect('')}
            className={`text-xs font-medium px-3 py-1.5 rounded-xl border transition-all ${
              !filters.categoriaId
                ? 'bg-[#3F5B3F] text-white border-[#3F5B3F]'
                : 'bg-[#FAF9F6] text-[#2A382A] border-[#E6E0D4] hover:bg-[#F4F1EA]'
            }`}
          >
            Todas
          </button>
          {categorias.map((cat) => {
            const isSelected = filters.categoriaId === String(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoriaSelect(String(cat.id))}
                className={`text-xs font-medium px-3 py-1.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-[#3F5B3F] text-white border-[#3F5B3F]'
                    : 'bg-[#FAF9F6] text-[#2A382A] border-[#E6E0D4] hover:bg-[#F4F1EA]'
                }`}
              >
                {cat.nome}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtro de Marcas */}
      <div>
        <label className="block text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-2">
          Marca
        </label>
        <select
          value={filters.marcaId}
          onChange={(e) => handleMarcaSelect(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30 focus:border-[#3F5B3F]"
        >
          <option value="">Todas as Marcas</option>
          {marcas.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nome}
            </option>
          ))}
        </select>
      </div>

      {/* Filtro de Selos (Vegano, Clean Beauty, Orgânico) */}
      <div>
        <label className="block text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-2">
          Selos & Garantias
        </label>
        <div className="space-y-1.5">
          {(Object.keys(SELOS_INFO) as SeloType[]).map((seloKey) => {
            const info = SELOS_INFO[seloKey];
            const isChecked = filters.selo === seloKey;
            return (
              <button
                key={seloKey}
                onClick={() => handleSeloSelect(seloKey)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  isChecked
                    ? 'bg-[#B08D57]/15 border-[#B08D57] text-[#2A382A]'
                    : 'bg-[#FAF9F6] border-[#E6E0D4] text-[#2A382A]/80 hover:bg-[#F4F1EA]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{info.icon}</span>
                  <span>{info.label}</span>
                </div>
                {isChecked && <Check className="w-4 h-4 text-[#B08D57]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtro de Benefícios */}
      <div>
        <label className="block text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-2">
          Benefícios Desejados
        </label>
        <div className="space-y-1.5">
          {(Object.keys(BENEFICIOS_INFO) as BeneficioType[]).map((benKey) => {
            const info = BENEFICIOS_INFO[benKey];
            const isChecked = filters.beneficio === benKey;
            return (
              <button
                key={benKey}
                onClick={() => handleBeneficioSelect(benKey)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border text-left transition-all ${
                  isChecked
                    ? 'bg-[#3F5B3F] text-white border-[#3F5B3F]'
                    : 'bg-[#FAF9F6] border-[#E6E0D4] text-[#2A382A]/80 hover:bg-[#F4F1EA]'
                }`}
              >
                <span>{info.label}</span>
                {isChecked && <Check className="w-4 h-4 text-white" />}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
