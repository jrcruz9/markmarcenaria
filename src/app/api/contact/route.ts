import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { LeadSchema } from '@/lib/schemas';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { token, ...formData } = body;

    // 1. Validação dos dados do formulário com Zod
    const validation = LeadSchema.safeParse(formData);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.format() },
        { status: 400 }
      );
    }

    const leadData = validation.data;

    // 2. Validação antispam do Cloudflare Turnstile
    // Em desenvolvimento, caso não haja chave secreta, usa-se a chave de teste que sempre passa
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY || '1x00000000000000000000000000000000';
    
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Verificação antispam ausente.' },
        { status: 400 }
      );
    }

    const ip = request.headers.get('x-forwarded-for') || '';
    
    const turnstileResponse = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: token,
          remoteip: ip,
        }),
      }
    );

    const turnstileResult = await turnstileResponse.json();

    if (!turnstileResult.success) {
      return NextResponse.json(
        { success: false, message: 'Verificação antispam inválida ou expirada. Tente novamente.' },
        { status: 400 }
      );
    }

    // 3. Salvar o lead com segurança no Supabase
    const supabase = await createClient();
    const { error } = await supabase
      .from('leads')
      .insert([
        {
          name: leadData.name,
          phone: leadData.phone,
          is_whatsapp: leadData.isWhatsapp,
          best_contact_time: leadData.bestContactTime,
          address: leadData.address || null,
          gdpr_consent: leadData.gdprConsent,
        },
      ]);

    if (error) {
      console.error('Erro ao salvar lead no banco:', error);
      return NextResponse.json(
        { success: false, message: 'Erro interno ao salvar suas informações. Tente novamente.' },
        { status: 500 }
      );
    }

    // 4. Montar a URL de redirecionamento para o WhatsApp
    const phoneNoDigits = leadData.phone.replace(/\D/g, '');
    // Verifica se já tem o DDI do Brasil (55), caso contrário adiciona
    const formattedPhone = phoneNoDigits.startsWith('55') ? phoneNoDigits : `55${phoneNoDigits}`;
    
    // Telefone da Marcenaria configurado nas variáveis de ambiente
    const marcenariaPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '5511999999999';
    
    const customMessage = `Olá, Mark Marcenaria! Meu nome é ${leadData.name}. Gostaria de um orçamento para meu projeto. Meu melhor horário para contato é ${leadData.bestContactTime}.`;
    const encodedMessage = encodeURIComponent(customMessage);
    
    const redirectUrl = `https://wa.me/${marcenariaPhone}?text=${encodedMessage}`;

    return NextResponse.json({
      success: true,
      message: 'Lead registrado com sucesso!',
      redirectUrl,
    });
  } catch (error) {
    console.error('Erro no processamento do lead:', error);
    return NextResponse.json(
      { success: false, message: 'Erro inesperado no servidor. Tente novamente.' },
      { status: 500 }
    );
  }
}
