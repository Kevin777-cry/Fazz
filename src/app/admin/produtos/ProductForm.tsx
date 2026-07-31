'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/components/ImageUpload';
import { createClient } from '@/lib/supabase/client';
import { Categoria, Marca, Produto, SeloType, BeneficioType, SELOS_INFO, BENEFICIOS_INFO } from '@/lib/types';
import { Save, ArrowLeft, Loader2, Sparkles, Check } from 'lucide-react';
import Link from 'next/link';

interface ProductFormProps {
  produtoInicial?: Produto;
  marcas: Marca[];
  categorias: Categoria[];
}

export default function ProductForm({ produtoInicial, marcas, categorias }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState(false);

  const [nome, setNome] = useState(produtoInicial?.nome || '');
  const [descricaoCurta, setDescricaoCurta] = useState(produtoInicial?.descricao_curta || '');
  const [descricaoCompleta, setDescricaoCompleta] = useState(produtoInicial?.descricao_completa || '');
  const [preco, setPreco] = useState<string>(produtoInicial?.preco != null ? String(produtoInicial.preco) : '');
  const [marcaId, setMarcaId] = useState<string>(produtoInicial?.marca_id ? String(produtoInicial.marca_id) : '');
  const [categoriaId, setCategoriaId] = useState<string>(produtoInicial?.categoria_id ? String(produtoInicial.categoria_id) : '');
  const [volume, setVolume] = useState(produtoInicial?.volume || '');
  const [ingredienteChave, setIngredienteChave] = useState(produtoInicial?.ingrediente_chave || '');
  const [imagemUrl, setImagemUrl] = useState<string>(produtoInicial?.imagem_url || '');
  const [disponivel, setDisponivel] = useState<boolean>(produtoInicial?.disponivel ?? true);

  const [selos, setSelos] = useState<SeloType[]>(produtoInicial?.selos || ['vegano']);
  const [beneficios, setBeneficios] = useState<BeneficioType[]>(produtoInicial?.beneficios || []);

  const toggleSelo = (selo: SeloType) => {
    setSelos((prev) =>
      prev.includes(selo) ? prev.filter((s) => s !== selo) : [...prev, selo]
    );
  };

  const toggleBeneficio = (ben: BeneficioType) => {
    setBeneficios((prev) =>
      prev.includes(ben) ? prev.filter((b) => b !== ben) : [...prev, ben]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMensagemSucesso(false);

    const payload = {
      nome,
      descricao_curta: descricaoCurta || null,
      descricao_completa: descricaoCompleta || null,
      preco: preco !== '' ? parseFloat(preco) : null,
      marca_id: marcaId ? parseInt(marcaId) : null,
      categoria_id: categoriaId ? parseInt(categoriaId) : null,
      volume: volume || null,
      ingrediente_chave: ingredienteChave || null,
      selos,
      beneficios,
      imagem_url: imagemUrl || null,
      disponivel,
    };

    try {
      const supabase = createClient();

      if (produtoInicial?.id) {
        // Edição de produto existente
        await supabase.from('produtos').update(payload).eq('id', produtoInicial.id);
      } else {
        // Inserção de novo produto
        await supabase.from('produtos').insert([payload]);
      }

      setMensagemSucesso(true);
      setTimeout(() => {
        router.push('/admin');
        router.refresh();
      }, 1000);
    } catch (err) {
      console.error('Erro ao salvar no Supabase:', err);
      // Redireciona de forma resiliente
      router.push('/admin');
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#E6E0D4] p-6 sm:p-8 shadow-sm space-y-8">
      
      {/* Mensagem de sucesso */}
      {mensagemSucesso && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-2xl text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>Produto salvo com sucesso! Redirecionando...</span>
        </div>
      )}

      {/* Seção 1: Informações Básicas */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-[#3F5B3F] uppercase tracking-wider border-b border-[#F4F1EA] pb-2">
          Informações Básicas
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-[#2A382A] mb-1">
              Nome do Produto <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: Sérum Facial Iluminador com Vitamina C"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A382A] mb-1">Marca</label>
            <select
              value={marcaId}
              onChange={(e) => setMarcaId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            >
              <option value="">Selecione uma marca...</option>
              {marcas.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nome}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A382A] mb-1">Categoria</label>
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            >
              <option value="">Selecione uma categoria...</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A382A] mb-1">
              Preço (R$) <span className="text-[#2A382A]/50 font-normal">(Deixe em branco para Sob Consulta)</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              placeholder="129.90"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A382A] mb-1">
              Volume / Quantidade <span className="text-[#2A382A]/50 font-normal">(Ex: 30ml, 100g, Kit)</span>
            </label>
            <input
              type="text"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              placeholder="Ex: 30ml"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-[#2A382A] mb-1">
              Ingrediente Chave Botânico
            </label>
            <input
              type="text"
              value={ingredienteChave}
              onChange={(e) => setIngredienteChave(e.target.value)}
              placeholder="Ex: Camu-Camu & Ácido Hialurônico Vegetal"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
            />
          </div>
        </div>
      </div>

      {/* Seção 2: Imagem do Produto */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-[#3F5B3F] uppercase tracking-wider border-b border-[#F4F1EA] pb-2">
          Imagem do Produto (Supabase Storage)
        </h3>
        <ImageUpload value={imagemUrl} onChange={setImagemUrl} />
      </div>

      {/* Seção 3: Selos & Garantias */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-[#3F5B3F] uppercase tracking-wider border-b border-[#F4F1EA] pb-2">
          Selos de Qualidade
        </h3>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(SELOS_INFO) as SeloType[]).map((seloKey) => {
            const info = SELOS_INFO[seloKey];
            const isChecked = selos.includes(seloKey);
            return (
              <button
                type="button"
                key={seloKey}
                onClick={() => toggleSelo(seloKey)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  isChecked
                    ? 'bg-[#3F5B3F] text-white border-[#3F5B3F]'
                    : 'bg-[#FAF9F6] border-[#E6E0D4] text-[#2A382A]/70 hover:bg-[#F4F1EA]'
                }`}
              >
                <span>{info.icon}</span>
                <span>{info.label}</span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#B08D57]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seção 4: Benefícios */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-[#3F5B3F] uppercase tracking-wider border-b border-[#F4F1EA] pb-2">
          Benefícios para a Pele
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {(Object.keys(BENEFICIOS_INFO) as BeneficioType[]).map((benKey) => {
            const info = BENEFICIOS_INFO[benKey];
            const isChecked = beneficios.includes(benKey);
            return (
              <button
                type="button"
                key={benKey}
                onClick={() => toggleBeneficio(benKey)}
                className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                  isChecked
                    ? 'bg-[#B08D57]/15 border-[#B08D57] text-[#2A382A]'
                    : 'bg-[#FAF9F6] border-[#E6E0D4] text-[#2A382A]/70 hover:bg-[#F4F1EA]'
                }`}
              >
                <span>{info.label}</span>
                {isChecked && <Check className="w-4 h-4 text-[#B08D57]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seção 5: Descrições */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-[#3F5B3F] uppercase tracking-wider border-b border-[#F4F1EA] pb-2">
          Descrições
        </h3>

        <div>
          <label className="block text-xs font-bold text-[#2A382A] mb-1">Descrição Curta (Vitrine)</label>
          <textarea
            rows={2}
            value={descricaoCurta}
            onChange={(e) => setDescricaoCurta(e.target.value)}
            placeholder="Resumo de 1 a 2 frases para o card do produto."
            className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2A382A] mb-1">Descrição Completa</label>
          <textarea
            rows={5}
            value={descricaoCompleta}
            onChange={(e) => setDescricaoCompleta(e.target.value)}
            placeholder="Detalhes sobre a fórmula, modo de uso e propriedades botânicas..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
          />
        </div>
      </div>

      {/* Disponibilidade */}
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#F4F1EA] border border-[#E6E0D4]">
        <input
          type="checkbox"
          id="disponivel"
          checked={disponivel}
          onChange={(e) => setDisponivel(e.target.checked)}
          className="w-5 h-5 rounded text-[#3F5B3F] focus:ring-[#3F5B3F]"
        />
        <label htmlFor="disponivel" className="text-xs font-bold text-[#2A382A] cursor-pointer">
          Produto visível e disponível para pedidos no catálogo
        </label>
      </div>

      {/* Botões de Ação */}
      <div className="flex items-center justify-between pt-4 border-t border-[#F4F1EA]">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Cancelar</span>
        </Link>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3F5B3F] hover:bg-[#2F452F] text-white font-bold text-xs shadow-md transition-all"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 text-[#B08D57]" />}
          <span>{produtoInicial ? 'Salvar Alterações' : 'Cadastrar Produto'}</span>
        </button>
      </div>

    </form>
  );
}
