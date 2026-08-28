'use server';

import { createClient } from '@/lib/supabase/server';
import { ProjectSchema } from '@/lib/schemas';
import { revalidatePath } from 'next/cache';

export async function deleteProjectAction(id: string, mediaUrl: string) {
  try {
    const supabase = await createClient();

    // 1. Deletar do banco de dados
    const { error: dbError } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (dbError) {
      return { success: false, message: `Erro ao deletar do banco: ${dbError.message}` };
    }

    // 2. Extrair o nome do arquivo da URL e deletar do Supabase Storage
    try {
      const parts = mediaUrl.split('/portfolio/');
      if (parts.length > 1) {
        const fileName = parts[1];
        const { error: storageError } = await supabase.storage
          .from('portfolio')
          .remove([fileName]);

        if (storageError) {
          console.error('Aviso ao deletar arquivo do storage:', storageError);
        }
      }
    } catch (err) {
      console.error('Erro ao deletar arquivo físico:', err);
    }

    revalidatePath('/');
    revalidatePath('/admin/dashboard');
    return { success: true };
  } catch (error: any) {
    console.error('Erro na action deleteProject:', error);
    return { success: false, message: error.message || 'Erro inesperado ao deletar.' };
  }
}

export async function createProjectAction(prevState: any, formData: FormData) {
  try {
    const supabase = await createClient();

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const status = formData.get('status') as 'active' | 'inactive';
    const file = formData.get('file') as File;

    // 1. Validação dos dados de texto com Zod
    const validation = ProjectSchema.safeParse({ title, description, status });
    if (!validation.success) {
      return {
        success: false,
        message: 'Falha na validação dos campos.',
        errors: validation.error.flatten().fieldErrors,
      };
    }

    // 2. Validação da mídia (Upload)
    if (!file || file.size === 0) {
      return { success: false, message: 'O arquivo de imagem ou vídeo é obrigatório.' };
    }

    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];
    if (!allowedMimeTypes.includes(file.type)) {
      return {
        success: false,
        message: 'Tipo de arquivo inválido. Formatos permitidos: JPEG, PNG, WEBP e MP4.',
      };
    }

    const maxSizeBytes = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSizeBytes) {
      return { success: false, message: 'O tamanho do arquivo excede o limite máximo de 10MB.' };
    }

    // 3. Sanitização do arquivo: UUID aleatório + extensão original
    const originalExt = file.name.split('.').pop() || '';
    const sanitizedFileName = `${crypto.randomUUID()}.${originalExt}`;
    const mediaType = file.type.startsWith('video/') ? 'video' : 'image';

    // Converter para Buffer para garantir compatibilidade no ambiente de execução do Node.js
    const arrayBuffer = await file.arrayBuffer();
    const fileBuffer = Buffer.from(arrayBuffer);

    // 4. Fazer upload para o Bucket de Storage 'portfolio'
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('portfolio')
      .upload(sanitizedFileName, fileBuffer, {
        contentType: file.type,
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('Erro no Supabase Storage Upload:', uploadError);
      return { success: false, message: `Falha no upload do arquivo: ${uploadError.message}` };
    }

    // 5. Obter a URL pública do arquivo
    const { data: { publicUrl } } = supabase.storage
      .from('portfolio')
      .getPublicUrl(sanitizedFileName);

    // 6. Salvar metadados na tabela 'projects'
    const { error: dbError } = await supabase.from('projects').insert([
      {
        title: validation.data.title,
        description: validation.data.description,
        status: validation.data.status,
        media_url: publicUrl,
        media_type: mediaType,
      },
    ]);

    if (dbError) {
      console.error('Erro no Supabase DB Insert:', dbError);
      // Limpeza física do arquivo para não deixar lixo
      await supabase.storage.from('portfolio').remove([sanitizedFileName]);
      return { success: false, message: `Falha ao salvar no banco: ${dbError.message}` };
    }

    revalidatePath('/');
    revalidatePath('/admin/dashboard');
    return { success: true, message: 'Projeto cadastrado com sucesso!' };
  } catch (error: any) {
    console.error('Erro geral no cadastro do projeto:', error);
    return { success: false, message: error.message || 'Ocorreu um erro interno inesperado.' };
  }
}
