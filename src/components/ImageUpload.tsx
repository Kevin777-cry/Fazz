'use client';

import { useState } from 'react';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  value: string | null;
  onChange: (url: string) => void;
}

export default function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setUploading(true);
    setError(null);

    try {
      const supabase = createClient();
      
      // Gera nome único para o arquivo
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      const filePath = `produtos/${fileName}`;

      // Upload para o bucket "produtos" do Supabase Storage
      const { data, error: uploadError } = await supabase.storage
        .from('produtos')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Obter URL pública do arquivo enviado
      const { data: publicUrlData } = supabase.storage
        .from('produtos')
        .getPublicUrl(filePath);

      if (publicUrlData?.publicUrl) {
        onChange(publicUrlData.publicUrl);
      }
    } catch (err: any) {
      console.error('Erro no upload para o Supabase Storage:', err);
      setError('Falha ao enviar imagem. Verifique se o bucket "produtos" foi criado no Supabase.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      {value ? (
        <div className="relative aspect-square w-48 rounded-2xl overflow-hidden border-2 border-[#3F5B3F] group bg-[#F4F1EA]">
          <Image
            src={value}
            alt="Preview do produto"
            fill
            className="object-cover"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 text-white shadow-md hover:bg-rose-700 transition-colors"
            title="Remover imagem"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="border-2 border-dashed border-[#E6E0D4] hover:border-[#3F5B3F] rounded-2xl p-6 text-center bg-[#FAF9F6] transition-colors cursor-pointer relative">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center space-y-2">
            {uploading ? (
              <Loader2 className="w-8 h-8 text-[#3F5B3F] animate-spin" />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-[#3F5B3F]/10 text-[#3F5B3F] flex items-center justify-center">
                <Upload className="w-6 h-6" />
              </div>
            )}
            <span className="text-xs font-bold text-[#3F5B3F]">
              {uploading ? 'Enviando imagem...' : 'Clique ou arraste uma foto para o Supabase Storage'}
            </span>
            <span className="text-[11px] text-[#2A382A]/60">
              Formatos aceitos: JPG, PNG, WEBP (Máx: 5MB)
            </span>
          </div>
        </div>
      )}

      {/* Ou inserir URL direta */}
      <div className="flex items-center gap-2 pt-1">
        <ImageIcon className="w-4 h-4 text-[#2A382A]/40 shrink-0" />
        <input
          type="url"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ou cole o link direto de uma imagem (Ex: https://...)"
          className="flex-1 px-3 py-2 rounded-xl border border-[#E6E0D4] text-xs text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30"
        />
      </div>

      {error && (
        <p className="text-xs font-semibold text-rose-600 bg-rose-50 p-2.5 rounded-xl border border-rose-200">
          {error}
        </p>
      )}
    </div>
  );
}
