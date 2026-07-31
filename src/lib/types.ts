export type SeloType = 'vegano' | 'clean beauty' | 'organico';

export type BeneficioType = 
  | 'manchas' 
  | 'oleosidade' 
  | 'ressecamento' 
  | 'sinais_de_idade' 
  | 'sono_ansiedade' 
  | 'olheiras';

export interface Marca {
  id: number;
  nome: string;
  logo_url?: string | null;
  created_at?: string;
}

export interface Categoria {
  id: number;
  nome: string;
  created_at?: string;
}

export interface Produto {
  id: string;
  nome: string;
  descricao_curta: string | null;
  descricao_completa: string | null;
  preco: number | null; // Nulo se for a consultar / sob consulta
  marca_id: number | null;
  categoria_id: number | null;
  volume: string | null;
  ingrediente_chave: string | null;
  selos: SeloType[];
  beneficios: BeneficioType[];
  imagem_url: string | null;
  disponivel: boolean;
  created_at: string;

  // Relacionamentos expandidos do Supabase
  marcas?: Marca | null;
  categorias?: Categoria | null;
}

export interface FilterState {
  categoriaId: string;
  marcaId: string;
  beneficio: string;
  selo: string;
  busca: string;
}

export const SELOS_INFO: Record<SeloType, { label: string; color: string; icon: string }> = {
  vegano: { label: '100% Vegano', color: 'bg-emerald-100 text-emerald-800 border-emerald-300', icon: '🌱' },
  'clean beauty': { label: 'Clean Beauty', color: 'bg-sky-100 text-sky-800 border-sky-300', icon: '✨' },
  organico: { label: 'Orgânico Certificado', color: 'bg-amber-100 text-amber-800 border-amber-300', icon: '🍃' },
};

export const BENEFICIOS_INFO: Record<BeneficioType, { label: string; description: string }> = {
  manchas: { label: 'Manchas & Tom Irregular', description: 'Ajuda a uniformizar a pigmentação e devolver a luminosidade' },
  oleosidade: { label: 'Controle de Oleosidade', description: 'Equilibra o sebo natural sem ressecar a pele' },
  ressecamento: { label: 'Hidratação Profunda', description: 'Restaura a barreira cutânea e combate a desidratação' },
  sinais_de_idade: { label: 'Firmador & Anti-idade', description: 'Suaviza linhas de expressão e estimula firmeza' },
  sono_ansiedade: { label: 'Sono & Relaxamento', description: 'Propriedades aromaterápicas para desacelerar' },
  olheiras: { label: 'Cuidado para Olheiras', description: 'Descongestiona e ilumina a área dos olhos' },
};
