'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { createProjectAction, deleteProjectAction } from '@/app/admin/actions';
import { 
  LogOut, PlusCircle, Trash2, Globe, Eye, EyeOff, 
  FileImage, Video, Loader2, CheckCircle2, AlertTriangle, Sparkles 
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  media_url: string;
  media_type: 'image' | 'video';
  status: 'active' | 'inactive';
  created_at: string;
}

interface AdminDashboardProps {
  initialProjects: Project[];
}

export default function AdminDashboard({ initialProjects }: AdminDashboardProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'active' | 'inactive'>('active');
  const [file, setFile] = useState<File | null>(null);

  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      // Validação rápida no cliente
      const allowed = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];
      if (!allowed.includes(selectedFile.type)) {
        alert('Tipo de arquivo não permitido! Escolha JPEG, PNG, WEBP ou MP4.');
        e.target.value = '';
        return;
      }
      if (selectedFile.size > 10 * 1024 * 1024) {
        alert('Arquivo muito grande! Limite máximo de 10MB.');
        e.target.value = '';
        return;
      }

      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setFormStatus('loading');
    setMessage('');

    if (!file) {
      setFormStatus('error');
      setMessage('É obrigatório selecionar uma imagem ou vídeo.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('status', status);
    formData.append('file', file);

    startTransition(async () => {
      try {
        const result = await createProjectAction(null, formData);

        if (result.success) {
          setFormStatus('success');
          setMessage(result.message || 'Projeto cadastrado com sucesso!');
          
          // Reset form
          setTitle('');
          setDescription('');
          setStatus('active');
          setFile(null);
          const fileInput = document.getElementById('file-upload') as HTMLInputElement;
          if (fileInput) fileInput.value = '';

          // Atualizar lista de projetos localmente
          const { data } = await supabase
            .from('projects')
            .select('*')
            .order('created_at', { ascending: false });
          
          if (data) setProjects(data as Project[]);
        } else {
          setFormStatus('error');
          setMessage(result.message || 'Erro ao salvar o projeto.');
          if (result.errors) {
            setFormErrors(result.errors);
          }
        }
      } catch (err: any) {
        setFormStatus('error');
        setMessage(err.message || 'Falha na conexão.');
      }
    });
  };

  const handleDelete = async (id: string, mediaUrl: string) => {
    if (!confirm('Tem certeza de que deseja excluir permanentemente este projeto?')) return;
    
    setDeletingId(id);
    try {
      const result = await deleteProjectAction(id, mediaUrl);
      if (result.success) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert(result.message || 'Erro ao deletar projeto.');
      }
    } catch (err: any) {
      alert(err.message || 'Erro na conexão.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F0EF] text-[#121212] flex flex-col">
      {/* Header Admin */}
      <header className="bg-[#121212] text-white py-4 px-6 shadow-md border-b border-[#C5A059]/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-serif font-bold text-lg tracking-wider text-white">
              MARK <span className="font-light text-[#BBBDBD]">ADMIN</span>
            </span>
            <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#C5A059] text-[10px] rounded border border-[#C5A059]/30 font-bold uppercase tracking-wider">
              Painel
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              className="text-xs text-[#BBBDBD] hover:text-white flex items-center gap-1 transition-colors"
            >
              <Globe className="w-4 h-4" /> Ver site público
            </a>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-[#733E24] hover:bg-[#5b311c] text-white font-semibold text-xs rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sair
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-6 py-10 flex-grow grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Coluna do Formulário (1/3) */}
        <div className="bg-white border border-[#BBBDBD]/40 rounded-2xl p-6 shadow-lg h-fit">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
            <PlusCircle className="w-5 h-5 text-[#733E24]" />
            <h2 className="text-serif font-bold text-lg text-gray-800">Novo Projeto</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Título */}
            <div>
              <label htmlFor="title" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Título do Projeto *
              </label>
              <input
                type="text"
                id="title"
                required
                className={`w-full px-3 py-2 rounded border bg-[#F2F0EF]/30 text-sm focus:outline-none focus:border-[#733E24] text-[#121212] ${
                  formErrors.title ? 'border-red-500' : 'border-[#BBBDBD]'
                }`}
                placeholder="Ex: Armários Cozinha Americana"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              {formErrors.title && <p className="text-red-500 text-[10px] mt-1">{formErrors.title[0]}</p>}
            </div>

            {/* Descrição */}
            <div>
              <label htmlFor="description" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Descrição Detalhada *
              </label>
              <textarea
                id="description"
                required
                rows={4}
                className={`w-full px-3 py-2 rounded border bg-[#F2F0EF]/30 text-sm focus:outline-none focus:border-[#733E24] text-[#121212] ${
                  formErrors.description ? 'border-red-500' : 'border-[#BBBDBD]'
                }`}
                placeholder="Detalhes dos materiais, acabamentos ripados, ferragens..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              {formErrors.description && (
                <p className="text-red-500 text-[10px] mt-1">{formErrors.description[0]}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label htmlFor="status" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Visibilidade do Projeto *
              </label>
              <select
                id="status"
                className="w-full px-3 py-2 rounded border bg-[#F2F0EF]/30 text-sm focus:outline-none focus:border-[#733E24] text-[#121212] border-[#BBBDBD]"
                value={status}
                onChange={(e) => setStatus(e.target.value as 'active' | 'inactive')}
              >
                <option value="active">Público (Visível na LP)</option>
                <option value="inactive">Rascunho (Oculto da LP)</option>
              </select>
            </div>

            {/* Arquivo de Mídia */}
            <div>
              <label htmlFor="file-upload" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Mídia (Imagem ou Vídeo) *
              </label>
              <div className="border-2 border-dashed border-[#BBBDBD] hover:border-[#733E24] rounded-lg p-4 text-center cursor-pointer transition-colors bg-[#F2F0EF]/20 relative">
                <input
                  type="file"
                  id="file-upload"
                  required
                  accept="image/jpeg,image/png,image/webp,video/mp4"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center justify-center space-y-1">
                  <div className="flex gap-2 text-gray-400">
                    <FileImage className="w-6 h-6" />
                    <Video className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-gray-600">
                    {file ? file.name : 'Clique ou arraste um arquivo'}
                  </p>
                  <p className="text-[10px] text-gray-400">JPEG, PNG, WEBP ou MP4 (Máx. 10MB)</p>
                </div>
              </div>
            </div>

            {/* Feedbacks */}
            {formStatus === 'success' && (
              <div className="flex items-center gap-2 p-3 bg-emerald-50 text-emerald-800 rounded border border-emerald-200 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <p>{message}</p>
              </div>
            )}

            {formStatus === 'error' && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-800 rounded border border-red-200 text-xs">
                <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                <p>{message}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending || formStatus === 'loading'}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#733E24] hover:bg-[#5b311c] disabled:bg-[#733E24]/60 disabled:cursor-not-allowed text-white font-semibold text-sm rounded transition-colors shadow hover:shadow-md cursor-pointer"
            >
              {isPending || formStatus === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Criando Projeto...
                </>
              ) : (
                'Cadastrar Projeto'
              )}
            </button>
          </form>
        </div>

        {/* Coluna da Listagem de Projetos (2/3) */}
        <div className="lg:col-span-2 bg-white border border-[#BBBDBD]/40 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C5A059]" />
              <h2 className="text-serif font-bold text-lg text-gray-800">Projetos Existentes</h2>
            </div>
            <span className="text-xs text-gray-500 font-semibold bg-[#F2F0EF] px-2.5 py-1 rounded-full">
              {projects.length} {projects.length === 1 ? 'projeto' : 'projetos'}
            </span>
          </div>

          {projects.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-[#BBBDBD]/40 rounded-xl bg-[#F2F0EF]/10">
              <p className="text-gray-400 text-sm">Nenhum projeto cadastrado no banco do Supabase.</p>
              <p className="text-xs text-gray-400 mt-1">Use o formulário ao lado para adicionar a sua primeira obra de destaque.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 border border-gray-100 rounded-xl hover:bg-[#F2F0EF]/20 transition duration-200"
                >
                  {/* Thumbnail */}
                  <div className="w-full sm:w-32 h-24 bg-black rounded-lg overflow-hidden shrink-0 relative flex items-center justify-center">
                    {project.media_type === 'video' ? (
                      <video
                        src={project.media_url}
                        className="w-full h-full object-cover opacity-80"
                        muted
                        playsInline
                      />
                    ) : (
                      <img
                        src={project.media_url}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 text-[8px] font-bold text-white bg-black/60 rounded">
                      {project.media_type === 'video' ? 'VÍDEO' : 'IMAGEM'}
                    </span>
                  </div>

                  {/* Detalhes */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-[#121212] text-sm md:text-base">{project.title}</h3>
                        {project.status === 'active' ? (
                          <span className="flex items-center gap-0.5 text-[9px] text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded font-bold uppercase">
                            <Eye className="w-2.5 h-2.5" /> Público
                          </span>
                        ) : (
                          <span className="flex items-center gap-0.5 text-[9px] text-gray-500 bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded font-bold uppercase">
                            <EyeOff className="w-2.5 h-2.5" /> Oculto
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed font-sans">{project.description}</p>
                    </div>

                    <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-50/50">
                      <span className="text-[10px] text-gray-400">
                        Adicionado em {new Date(project.created_at).toLocaleDateString('pt-BR')}
                      </span>
                      <button
                        onClick={() => handleDelete(project.id, project.media_url)}
                        disabled={deletingId === project.id}
                        className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2.5 py-1.5 rounded transition-colors flex items-center gap-1 cursor-pointer font-bold border border-transparent hover:border-red-200 disabled:opacity-50"
                      >
                        {deletingId === project.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
