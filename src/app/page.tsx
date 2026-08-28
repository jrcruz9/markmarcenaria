import Hero from '@/components/Hero';
import About from '@/components/About';
import PortfolioGrid from '@/components/PortfolioGrid';
import ContactForm from '@/components/ContactForm';
import Image from 'next/image';
import { MapPin, Clock, Hammer } from 'lucide-react';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Info Bar (Apenas informativo) */}
      <div className="w-full bg-[#121212] border-b border-white/5 py-2 text-[10px] md:text-xs text-[#BBBDBD] px-6 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" /> São Paulo & Região Metropolitana
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> Seg - Sex: 08:00 às 18:00
            </span>
          </div>
          <div>
            <a 
              href="https://instagram.com/mark_marcenaria" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-[#C5A059]" /> @mark_marcenaria
            </a>
          </div>
        </div>
      </div>

      {/* Header / Navegação */}
      <header className="sticky top-0 z-40 bg-[#121212]/95 backdrop-blur-md border-b border-white/10 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <Image
              src="/imagens/logo.png"
              alt="Mark Marcenaria Logo"
              width={40}
              height={40}
              className="rounded-full border border-[#C5A059]/40 p-0.5 bg-[#121212]"
            />
            <span className="text-serif font-bold text-white tracking-widest text-lg group-hover:text-[#C5A059] transition-colors">
              MARK <span className="font-light text-[#BBBDBD]">MARCENARIA</span>
            </span>
          </a>

          {/* Links de navegação desktop */}
          <nav className="hidden md:flex items-center gap-8 text-xs tracking-wider uppercase font-semibold text-[#BBBDBD]">
            <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a>
            <a href="#contato" className="hover:text-white transition-colors">Orçamento</a>
          </nav>

          {/* CTA Header */}
          <div>
            <a
              href="#contato"
              className="px-5 py-2 text-xs md:text-sm font-semibold text-white bg-[#733E24] hover:bg-[#5b311c] rounded-md transition-colors"
            >
              Falar Conosco
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* 1. Hero Section com Carrossel */}
        <Hero />

        {/* 2. Sobre a Mark Marcenaria */}
        <About />

        {/* 3. Vitrine / Portfólio Grid */}
        <PortfolioGrid />

        {/* 4. Funil de Captação & Contato */}
        <section className="py-20 bg-[#F2F0EF] px-6">
          <ContactForm />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#121212] border-t border-white/10 text-[#BBBDBD] py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Coluna 1: Logo & Resumo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/imagens/logo.png"
                alt="Mark Marcenaria Logo"
                width={36}
                height={36}
                className="rounded-full border border-[#C5A059]/40 p-0.5 bg-[#121212]"
              />
              <span className="text-serif font-bold text-white tracking-widest text-base">
                MARK <span className="font-light text-gray-400">MARCENARIA</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Móveis planejados sob medida de alto padrão. Unindo técnicas artesanais de marcenaria e design moderno para criar projetos residenciais únicos.
            </p>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase font-serif">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">Voltar ao topo</a></li>
              <li><a href="#sobre" className="hover:text-white transition-colors">Sobre a Marcenaria</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Nossos Projetos</a></li>
              <li><a href="#contato" className="hover:text-white transition-colors">Solicitar Orçamento</a></li>
            </ul>
          </div>

          {/* Coluna 3: Redes & Contato */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase font-serif">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/mark_marcenaria"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 hover:bg-white/10 text-[#C5A059] rounded-full transition-colors border border-white/10"
                aria-label="Seguir no Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
            <div className="pt-2 text-xs space-y-1">
              <p className="text-gray-400">Instagram comercial: <span className="text-white font-medium">@mark_marcenaria</span></p>
              <p className="text-gray-400">São Paulo - SP</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Mark Marcenaria. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Política de Privacidade</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer flex items-center gap-1">
              <Hammer className="w-3 h-3 text-[#C5A059]" /> Feito Sob Medida
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
