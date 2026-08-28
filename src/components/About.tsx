import { Award, ShieldCheck, Ruler, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-20 bg-[#F2F0EF] text-[#121212] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Lado Esquerdo - Imagem com Detalhe Estético */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#C5A059] to-[#733E24] rounded-2xl opacity-20 blur-lg group-hover:opacity-30 transition duration-500" />
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#BBBDBD]/40 bg-white">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200"
              alt="Mobiliário refinado e acabamento de alto padrão"
              className="w-full h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          {/* Caixa de Destaque Dourada */}
          <div className="absolute -bottom-6 -right-6 bg-[#121212] text-white p-6 rounded-xl border border-[#C5A059]/40 shadow-xl hidden md:block max-w-[240px]">
            <span className="text-[#C5A059] font-serif text-3xl font-bold block mb-1">100%</span>
            <p className="text-xs text-[#BBBDBD] leading-snug">Projetos autorais e sob medida com entrega e montagem impecável.</p>
          </div>
        </div>

        {/* Lado Direito - Conteúdo e Diferenciais */}
        <div className="space-y-6 lg:pl-6">
          <div>
            <span className="text-[#733E24] font-semibold text-sm tracking-wider uppercase">Nossa Essência</span>
            <h2 className="text-serif text-3xl md:text-5xl font-semibold text-[#121212] mt-2 leading-tight">
              A Arte de Projetar e Criar Ambientes Únicos
            </h2>
          </div>

          <p className="text-gray-600 leading-relaxed font-sans">
            Na <strong>Mark Marcenaria</strong>, acreditamos que cada residência merece móveis planejados que reflitam a personalidade de seus moradores. Unimos técnicas artesanais consolidadas à tecnologia industrial moderna para entregar peças que se destacam pela beleza, sofisticação e precisão milimétrica.
          </p>

          <p className="text-gray-600 leading-relaxed font-sans">
            Utilizamos matérias-primas certificadas, ferragens de alta durabilidade e acabamentos nobres que elevam a qualidade do produto final, garantindo que o seu investimento valorize seu imóvel por gerações.
          </p>

          {/* Grid de Diferenciais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="flex gap-4">
              <div className="p-3 bg-[#733E24]/10 rounded-lg text-[#733E24] shrink-0 h-fit">
                <Ruler className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">Precisão Sob Medida</h3>
                <p className="text-xs text-gray-500 mt-1">Aproveitamento inteligente de cada centímetro com designs funcionais.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-[#245F73]/10 rounded-lg text-[#245F73] shrink-0 h-fit">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">Qualidade Nobre</h3>
                <p className="text-xs text-gray-500 mt-1">Madeiras selecionadas, painéis de MDF de primeira linha e acabamento superior.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-[#C5A059]/10 rounded-lg text-[#C5A059] shrink-0 h-fit">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">Design Exclusivo</h3>
                <p className="text-xs text-gray-500 mt-1">Projetos estéticos refinados alinhados às últimas tendências de arquitetura.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600 shrink-0 h-fit">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">Garantia e Pós-Venda</h3>
                <p className="text-xs text-gray-500 mt-1">Compromisso total de assistência permanente e suporte pós-instalação.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
