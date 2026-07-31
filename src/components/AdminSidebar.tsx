'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Tag,
  Layers,
  LogOut,
  Leaf,
  Store,
  ExternalLink,
} from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    // Limpar cookie demo se existir
    document.cookie = 'admin_demo_session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    router.push('/admin/login');
    router.refresh();
  };

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { href: '/admin/produtos', label: 'Produtos', icon: Package, exact: true },
    { href: '/admin/produtos/novo', label: 'Novo Produto', icon: PlusCircle },
    { href: '/admin/marcas', label: 'Marcas', icon: Tag },
    { href: '/admin/categorias', label: 'Categorias', icon: Layers },
  ];

  return (
    <aside className="w-full md:w-64 bg-[#2A382A] text-[#F4F1EA] flex flex-col justify-between shrink-0 p-5 rounded-3xl md:min-h-[calc(100vh-4rem)] shadow-lg">
      <div className="space-y-6">
        
        {/* Brand Admin Logo */}
        <div className="pb-4 border-b border-white/10 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#3F5B3F] text-[#F4F1EA] flex items-center justify-center">
              <Leaf className="w-5 h-5 text-[#B08D57]" />
            </div>
            <div>
              <span className="font-['Outfit',sans-serif] text-lg font-bold text-white block leading-tight">
                Painel Admin
              </span>
              <span className="text-[10px] text-[#B08D57] font-semibold tracking-wider uppercase block">
                FloraCosméticos
              </span>
            </div>
          </Link>
        </div>

        {/* Links da Navegação */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#3F5B3F] text-white shadow-sm'
                    : 'text-[#F4F1EA]/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#B08D57]' : ''}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Ações inferiores: Voltar à loja pública & Sair */}
      <div className="pt-6 border-t border-white/10 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-[#F4F1EA]/80 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Store className="w-4 h-4 text-[#B08D57]" />
            <span>Ver Loja Pública</span>
          </div>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-xs font-semibold transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sair da Conta</span>
        </button>
      </div>
    </aside>
  );
}
