'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

const SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop',
    title: 'Móveis Planejados de Alto Padrão',
    description: 'Sofisticação, precisão no acabamento e matérias-primas selecionadas para ambientes únicos.',
  },
  {
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1920&auto=format&fit=crop',
    title: 'Projetos Exclusivos Sob Medida',
    description: 'Transformamos o seu espaço com design personalizado alinhado ao seu estilo de vida.',
  },
  {
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1920&auto=format&fit=crop',
    title: 'Cozinhas e Áreas Gourmet Premium',
    description: 'Funcionalidade aliada à beleza estética incomparável que valoriza a sua residência.',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 6000); // Mudar a cada 6s
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full h-[90vh] md:h-[95vh] bg-[#121212] overflow-hidden flex items-center">
      {/* Carrossel de Background */}
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-40' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.url}
            alt={slide.title}
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-[6000ms]"
          />
        </div>
      ))}

      {/* Gradiente Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#121212]/70" />

      {/* Conteúdo Principal */}
      <div className="relative max-w-7xl mx-auto px-6 w-full z-10 flex flex-col items-center text-center">
        <div className="mb-6 animate-fade-in">
          <Image
            src="/imagens/logo.png"
            alt="Mark Marcenaria Logo"
            width={120}
            height={120}
            className="mx-auto rounded-full border border-[#C5A059]/40 p-1 bg-[#121212]/90 shadow-2xl"
            priority
          />
        </div>
        
        <span className="text-[#C5A059] font-serif text-sm md:text-base tracking-widest uppercase mb-3 animate-fade-in block">
          EXCLUSIVIDADE EM CADA DETALHE
        </span>

        <h1 className="text-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl leading-tight md:leading-tight">
          {SLIDES[current].title}
        </h1>

        <p className="text-sm md:text-lg text-[#BBBDBD] max-w-2xl mt-4 font-sans leading-relaxed">
          {SLIDES[current].description}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contato"
            className="px-8 py-4 bg-[#733E24] hover:bg-[#5b311c] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-[#733E24]"
          >
            <MessageSquare className="w-5 h-5" />
            Solicitar Orçamento Exclusivo
          </a>
          <a
            href="#portfolio"
            className="px-8 py-4 bg-transparent hover:bg-white/10 text-white font-semibold rounded-lg border border-[#BBBDBD]/60 hover:border-white transition-all duration-300 flex items-center justify-center cursor-pointer"
          >
            Conhecer Portfólio
          </a>
        </div>
      </div>

      {/* Controles de Slide */}
      <button
        onClick={prevSlide}
        aria-label="Projeto anterior"
        className="absolute left-4 z-20 p-2 text-white/50 hover:text-white bg-black/20 hover:bg-black/40 rounded-full border border-white/10 hidden md:block cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Próximo projeto"
        className="absolute right-4 z-20 p-2 text-white/50 hover:text-white bg-black/20 hover:bg-black/40 rounded-full border border-white/10 hidden md:block cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicadores de Slide */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Ir para o slide ${index + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
              index === current ? 'bg-[#C5A059] w-8' : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
