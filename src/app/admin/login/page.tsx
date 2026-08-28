'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Image from 'next/image';
import { ShieldCheck, Mail, Lock, Loader2, ArrowLeft } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    // Se o usuário já estiver logado, redireciona diretamente para o dashboard
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        router.push('/admin/dashboard');
      }
    }
    checkUser();
  }, [router, supabase]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError('Credenciais inválidas. Verifique seu e-mail e senha.');
      } else {
        router.push('/admin/dashboard');
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setError('Erro interno do servidor. Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col justify-center items-center px-4 relative">
      {/* Background Decorativo */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#733E24]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#245F73]/10 rounded-full blur-3xl" />

      {/* Voltar para Home */}
      <a
        href="/"
        className="absolute top-6 left-6 text-sm text-[#BBBDBD] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao site
      </a>

      {/* Box de Login */}
      <div className="relative bg-[#1a1a1a] border border-[#C5A059]/25 rounded-2xl p-8 md:p-10 w-full max-w-md shadow-2xl z-10">
        <div className="text-center mb-8">
          <Image
            src="/imagens/logo.png"
            alt="Mark Marcenaria Logo"
            width={70}
            height={70}
            className="mx-auto rounded-full border border-[#C5A059]/40 p-0.5 bg-[#121212] mb-4"
          />
          <h1 className="text-serif text-2xl font-bold text-white flex items-center justify-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#C5A059]" /> Painel Admin
          </h1>
          <p className="text-xs text-[#BBBDBD] mt-1.5">
            Área de acesso exclusivo para gerenciamento de projetos da Mark Marcenaria.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-950/40 border border-red-500/50 rounded-lg text-red-200 text-xs leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-[#BBBDBD] uppercase tracking-wider mb-1.5">
              E-mail Comercial
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                id="email"
                required
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#121212] border border-[#BBBDBD]/30 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]/30 text-sm"
                placeholder="nome@markmarcenaria.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Senha */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-[#BBBDBD] uppercase tracking-wider mb-1.5">
              Senha de Acesso
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="password"
                id="password"
                required
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#121212] border border-[#BBBDBD]/30 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]/30 text-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Botão Entrar */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#733E24] hover:bg-[#5b311c] disabled:bg-[#733E24]/60 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all cursor-pointer mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Autenticando...
              </>
            ) : (
              'Entrar no Painel'
            )}
          </button>
        </form>
      </div>

      <div className="text-[10px] text-gray-600 mt-8">
        Sessão protegida por criptografia de ponta a ponta e JWT.
      </div>
    </div>
  );
}
