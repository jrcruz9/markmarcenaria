'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Maximize2, X, Play, Image as ImageIcon } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  media_url: string;
  media_type: 'image' | 'video';
  created_at: string;
}

const MOCK_PROJECTS: Project[] = [
  {
    id: 'mock-1',
    title: 'Cozinha Minimalista Integrada',
    description: 'Armários sob medida em MDF Louro Freijó com portas de abertura por toque (fecho-toque), canaletas ocultas e nichos iluminados por fitas de LED quente.',
    media_url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200',
    media_type: 'image',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-2',
    title: 'Home Theater Ripado Suspenso',
    description: 'Painel ripado de alto padrão que esconde toda a fiação elétrica, integrado com rack suspenso em acabamento preto laca fosco texturizado.',
    media_url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200',
    media_type: 'image',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-3',
    title: 'Dormitório Casal com Closet Reflecta',
    description: 'Guarda-roupa sob medida com portas em vidro reflecta bronze e esquadrias de alumínio dourado. Cabideiros com iluminação interna automatizada por sensores de presença.',
    media_url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200',
    media_type: 'image',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-4',
    title: 'Gabinete de Banheiro Premium',
    description: 'Gabinete suspenso sob pia de mármore esculpido, projetado em MDF naval resistente à umidade, com gavetões e organizadores internos para cosméticos.',
    media_url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1200',
    media_type: 'image',
    created_at: new Date().toISOString(),
  },
];

export default function PortfolioGrid() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'image' | 'video'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('status', 'active')
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Se houver dados no banco, use-os. Caso contrário, utilize a vitrine de demonstração (mock)
        if (data && data.length > 0) {
          setProjects(data as Project[]);
        } else {
          setProjects(MOCK_PROJECTS);
        }
      } catch (err) {
        console.error('Erro ao buscar projetos:', err);
        // Fallback para projetos mock em caso de erro na conexão com o Supabase
        setProjects(MOCK_PROJECTS);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (activeTab === 'all') return true;
    return project.media_type === activeTab;
  });

  return (
    <section id="portfolio" className="py-20 bg-[#245F73]/10 text-[#121212]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[#733E24] font-semibold text-sm tracking-wider uppercase">Projetos Executados</span>
            <h2 className="text-serif text-3xl md:text-5xl font-semibold text-[#121212] mt-2">
              Nossa Vitrine de Destaques
            </h2>
            <p className="text-sm text-gray-500 mt-2 max-w-lg">
              Explore ambientes reais entregues pela Mark Marcenaria. Clique em qualquer projeto para ampliar os detalhes do acabamento.
            </p>
          </div>

          {/* Filtros */}
          <div className="flex gap-2 mt-6 md:mt-0 bg-[#BBBDBD]/20 p-1.5 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-[#733E24] shadow-sm'
                  : 'text-gray-600 hover:text-[#121212]'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'image'
                  ? 'bg-white text-[#733E24] shadow-sm'
                  : 'text-gray-600 hover:text-[#121212]'
              }`}
            >
              Imagens
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'video'
                  ? 'bg-white text-[#733E24] shadow-sm'
                  : 'text-gray-600 hover:text-[#121212]'
              }`}
            >
              Vídeos
            </button>
          </div>
        </div>

        {/* Grid de Projetos */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl overflow-hidden shadow-md animate-pulse h-96 border border-gray-100">
                <div className="bg-gray-200 h-64 w-full" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-gray-200 rounded w-2/3" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#BBBDBD]/40 shadow-inner">
            <p className="text-gray-500">Nenhum projeto encontrado nesta categoria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 cursor-pointer flex flex-col transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Mídia Container */}
                <div className="relative h-64 w-full overflow-hidden bg-black shrink-0">
                  {project.media_type === 'video' ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <video
                        src={project.media_url}
                        className="w-full h-full object-cover opacity-75"
                        muted
                        playsInline
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="p-4 bg-white/95 rounded-full text-[#733E24] shadow-lg group-hover:scale-110 transition duration-300">
                          <Play className="w-6 h-6 fill-current" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={project.media_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  {/* Overlay Hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Tag Tipo de Mídia */}
                  <span className="absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white bg-black/60 rounded-full flex items-center gap-1 uppercase">
                    {project.media_type === 'video' ? (
                      <>
                        <Play className="w-3 h-3" /> Vídeo
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-3 h-3" /> Imagem
                      </>
                    )}
                  </span>
                </div>

                {/* Conteúdo Texto */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-serif text-lg font-bold text-gray-800 group-hover:text-[#733E24] transition duration-200">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-3 leading-relaxed font-sans">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-xs font-semibold text-[#733E24] group-hover:underline">
                    Ver Detalhes do Projeto
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 animate-fade-in"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedProject(null)}
            className="absolute top-4 right-4 z-50 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full cursor-pointer"
            aria-label="Fechar visualização"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Content Box */}
          <div
            className="bg-[#121212] border border-[#C5A059]/20 text-white rounded-2xl max-w-4xl w-full overflow-hidden flex flex-col md:flex-row shadow-2xl relative animate-scale-up"
            onClick={(e) => e.stopPropagation()} // impede fechamento ao clicar na caixa
          >
            {/* Visualização de Mídia */}
            <div className="flex-1 bg-black flex items-center justify-center min-h-[300px] max-h-[500px] md:max-h-[600px]">
              {selectedProject.media_type === 'video' ? (
                <video
                  src={selectedProject.media_url}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full max-h-[500px] md:max-h-[600px] object-contain"
                />
              ) : (
                <img
                  src={selectedProject.media_url}
                  alt={selectedProject.title}
                  className="w-full h-full max-h-[500px] md:max-h-[600px] object-contain"
                />
              )}
            </div>

            {/* Informações */}
            <div className="p-6 md:p-8 w-full md:w-80 shrink-0 bg-[#121212] flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#BBBDBD]/10">
              <div className="space-y-4">
                <span className="text-[#C5A059] font-serif text-xs tracking-wider uppercase">Projeto Exclusivo</span>
                <h3 className="text-serif text-2xl font-bold leading-tight">{selectedProject.title}</h3>
                <p className="text-xs text-[#BBBDBD] leading-relaxed font-sans">{selectedProject.description}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#BBBDBD]/10 flex flex-col gap-4">
                <a
                  href="#contato"
                  onClick={() => setSelectedProject(null)}
                  className="w-full py-3 text-center bg-[#733E24] hover:bg-[#5b311c] text-white text-sm font-semibold rounded-lg shadow-lg cursor-pointer"
                >
                  Solicitar Projeto Semelhante
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
