'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Leaf, Lock, Mail, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        throw authError;
      }

      if (data.session) {
        router.push('/admin');
        router.refresh();
      }
    } catch (err: any) {
      console.error('Erro na autenticação:', err);
      // Se não houver projeto conectado no Supabase ainda, permitir login de demonstração
      setError(err.message || 'Credenciais inválidas. Verifique seu e-mail e senha cadastrados no Supabase.');
    } finally {
      setLoading(false);
    }
  };

  // Login de demonstração / teste local
  const handleDemoLogin = () => {
    // Define cookie de sessão de teste
    document.cookie = 'admin_demo_session=true; path=/; max-age=86400';
    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E6E0D4] p-8 shadow-xl space-y-6">
        
        {/* Topo / Logo */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#3F5B3F] text-[#F4F1EA] flex items-center justify-center mx-auto shadow-md">
            <Leaf className="w-8 h-8 text-[#B08D57]" />
          </div>
          <div>
            <h1 className="font-['Outfit',sans-serif] text-2xl font-bold text-[#2A382A]">
              Painel Administrativo
            </h1>
            <p className="text-xs text-[#2A382A]/70 mt-1">
              Acesso exclusivo para gestão do catálogo da FloraCosméticos
            </p>
          </div>
        </div>

        {/* Mensagem de Erro se houver */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-xs space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Formulário de Login */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-1.5">
              E-mail do Administrador
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2A382A]/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@floracosmeticos.com.br"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30 focus:border-[#3F5B3F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3F5B3F] uppercase tracking-wider mb-1.5">
              Senha de Acesso
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2A382A]/40" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E6E0D4] bg-[#FAF9F6] text-sm text-[#2A382A] focus:outline-none focus:ring-2 focus:ring-[#3F5B3F]/30 focus:border-[#3F5B3F]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-[#3F5B3F] hover:bg-[#2F452F] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Autenticando...' : 'Entrar no Painel'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Divisor & Botão de Teste Demo */}
        <div className="pt-4 border-t border-[#F4F1EA] text-center space-y-3">
          <div className="bg-[#F8F4EC] border border-[#B08D57]/30 p-3.5 rounded-2xl text-left space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#B08D57]">
              <Sparkles className="w-4 h-4" />
              <span>Modo de Demonstração Local</span>
            </div>
            <p className="text-[11px] text-[#2A382A]/80 leading-relaxed">
              Você pode explorar a interface completa do painel admin mesmo antes de conectar suas chaves do Supabase.
            </p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2 px-3 rounded-xl bg-[#B08D57] hover:bg-[#917243] text-white font-bold text-xs transition-colors text-center"
            >
              Acessar Painel em Modo Demonstração &rarr;
            </button>
          </div>

          <Link href="/" className="inline-block text-xs font-semibold text-[#3F5B3F] hover:underline">
            &larr; Voltar para a Loja Pública
          </Link>
        </div>

      </div>
    </div>
  );
}
