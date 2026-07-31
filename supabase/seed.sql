-- ========================================================
-- CATÁLOGO DIGITAL DE COSMÉTICOS NATURAIS - SEED DE DADOS
-- Execute este script após criar a estrutura em schema.sql
-- ========================================================

-- Inserção de Categorias Padrão
INSERT INTO public.categorias (nome) VALUES
  ('Rosto'),
  ('Corpo e Cabelo'),
  ('Higiene Íntima e Bebê'),
  ('Aromaterapia'),
  ('Kits e Presentes')
ON CONFLICT (nome) DO NOTHING;

-- Inserção de Marcas Exemplo
INSERT INTO public.marcas (nome, logo_url) VALUES
  ('Sativa Botanicals', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300'),
  ('Flora & Ser', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=300'),
  ('Aroma Pure', 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300'),
  ('Terra Botanica', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300')
ON CONFLICT (nome) DO NOTHING;

-- Inserção de Produtos Iniciais de Exemplo
INSERT INTO public.produtos 
  (nome, descricao_curta, descricao_completa, preco, marca_id, categoria_id, volume, ingrediente_chave, selos, beneficios, imagem_url, disponivel) 
VALUES
  (
    'Sérum Facial Iluminador com Vitamina C Orgânica',
    'Uniformiza o tom da pele, reduz manchas e devolve o viço natural.',
    'Formulado com extratos concentrados de camu-camu orgânico, ácido hialurônico vegetal e óleo de rosa mosqueta prensado a frio. Proporciona hidratação profunda sem obstruir os poros, promovendo síntese de colágeno natural e ação antioxidante celular.',
    129.90,
    (SELECT id FROM public.marcas WHERE nome = 'Sativa Botanicals' LIMIT 1),
    (SELECT id FROM public.categorias WHERE nome = 'Rosto' LIMIT 1),
    '30ml',
    'Camu-Camu & Ácido Hialurônico Vegetal',
    ARRAY['vegano', 'clean beauty', 'organico'],
    ARRAY['manchas', 'sinais_de_idade'],
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop',
    true
  ),
  (
    'Óleo de Limpeza & Purificação Facial (Cleansing Oil)',
    'Dissolve maquiagem e impurezas enquanto regula a oleosidade excessiva.',
    'Enriquecido com óleo essencial de melaleuca (tea tree) e óleo de semente de uva. Limpa gentilmente sem remover a barreira protetora da pele, deixando o rosto macio, calmo e livre de sensação pegajosa.',
    88.00,
    (SELECT id FROM public.marcas WHERE nome = 'Flora & Ser' LIMIT 1),
    (SELECT id FROM public.categorias WHERE nome = 'Rosto' LIMIT 1),
    '100ml',
    'Melaleuca & Semente de Uva',
    ARRAY['vegano', 'clean beauty'],
    ARRAY['oleosidade', 'manchas'],
    'https://images.unsplash.com/photo-1608248597263-00079996576b?w=800&auto=format&fit=crop',
    true
  ),
  (
    'Balm Labial Nutritivo Karité & Calêndula',
    'Restauração intensa para lábios ressecados com cera de carnaúba.',
    'Tratamento intensivo formulado com manteiga de karité pura e infusão de flor de calêndula. Protege contra vento e ressecamento mantendo os lábios nutridos por até 24 horas.',
    34.90,
    (SELECT id FROM public.marcas WHERE nome = 'Flora & Ser' LIMIT 1),
    (SELECT id FROM public.categorias WHERE nome = 'Rosto' LIMIT 1),
    '15g',
    'Manteiga de Karité & Calêndula',
    ARRAY['vegano', 'organico'],
    ARRAY['ressecamento'],
    'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=800&auto=format&fit=crop',
    true
  ),
  (
    'Shampoo Sólido Detox Purificante de Argila Verde',
    'Limpeza profunda do couro cabeludo com óleos essenciais de alecrim e hortelã.',
    'Shampoo em barra sustentável, rende até 60 lavagens. Formulado com argila verde mineral e óleo de semente de abóbora. Remove toxinas e resíduos do couro cabeludo enquanto estimula o crescimento saudável dos fios.',
    46.50,
    (SELECT id FROM public.marcas WHERE nome = 'Terra Botanica' LIMIT 1),
    (SELECT id FROM public.categorias WHERE nome = 'Corpo e Cabelo' LIMIT 1),
    '80g',
    'Argila Verde & Alecrim',
    ARRAY['vegano', 'clean beauty', 'organico'],
    ARRAY['oleosidade'],
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop',
    true
  ),
  (
    'Blend Óleo Essencial Calmante Sono Profundo',
    'Sinergia de Lavanda Francesa e Camomila Romana para relaxamento e ansiedade.',
    'Desenvolvido para momentos de desaceleração e alívio do estresse. Pode ser usado em difusores ultrassônicos ou aplicado com massagem leve nos pulsos e têmporas antes de dormir.',
    69.00,
    (SELECT id FROM public.marcas WHERE nome = 'Aroma Pure' LIMIT 1),
    (SELECT id FROM public.categorias WHERE nome = 'Aromaterapia' LIMIT 1),
    '10ml',
    'Lavanda Francesa & Camomila Romana',
    ARRAY['vegano', 'clean beauty'],
    ARRAY['sono_ansiedade'],
    'https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop',
    true
  ),
  (
    'Creme de Olhos Revitalizador Cafeína & Extrato de Algas',
    'Ação descongestionante que diminui olheiras, inchaço e linhas finas.',
    'Tratamento botânico específico para a delicada área dos olhos. A cafeína natural estimula a microcirculação local reduzindo olheiras e bolsas, enquanto o extrato de algas marinhas firma e hidrata.',
    115.00,
    (SELECT id FROM public.marcas WHERE nome = 'Sativa Botanicals' LIMIT 1),
    (SELECT id FROM public.categorias WHERE nome = 'Rosto' LIMIT 1),
    '15ml',
    'Cafeína Botânica & Algas Marinhas',
    ARRAY['vegano', 'clean beauty'],
    ARRAY['olheiras', 'sinais_de_idade'],
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop',
    true
  ),
  (
    'Kit Ritual de Autocuidado & Relaxamento',
    'Conjunto completo de vela vegetal de soja, óleo corporal e sabonete artesanal.',
    'O presente perfeito para si mesmo ou para quem você ama. Inclui 1 Vela Aromática de Soja (150g), 1 Óleo Corporal Nutritivo (120ml) e 1 Sabonete Vegetal de Aveia e Melado (100g). Embalado em caixa de papel reciclado decorada com flores secas.',
    189.90,
    (SELECT id FROM public.marcas WHERE nome = 'Terra Botanica' LIMIT 1),
    (SELECT id FROM public.categorias WHERE nome = 'Kits e Presentes' LIMIT 1),
    'Kit Trio',
    'Aveia, Cera de Soja & Óleo de Amêndoas',
    ARRAY['vegano', 'organico'],
    ARRAY['sono_ansiedade', 'ressecamento'],
    'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop',
    true
  );
