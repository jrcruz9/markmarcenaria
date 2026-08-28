'use client';

import { useState } from 'react';
import Turnstile from './Turnstile';
import { LeadInput } from '@/lib/schemas';
import { Send, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    isWhatsapp: true,
    bestContactTime: 'Manhã',
    address: '',
    gdprConsent: false,
  });

  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length === 0) return '';
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData((prev) => ({ ...prev, phone: formatted }));
    if (errors.phone) setErrors((prev) => {
      const copy = { ...prev };
      delete copy.phone;
      return copy;
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData((prev) => ({ ...prev, [name]: val }));
    
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatus('loading');

    // Validações básicas no lado do cliente
    const clientErrors: Record<string, string> = {};
    if (!formData.name.trim()) clientErrors.name = 'Nome completo é obrigatório';
    if (!formData.phone.trim()) {
      clientErrors.phone = 'Telefone para contato é obrigatório';
    } else {
      const digits = formData.phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 11) {
        clientErrors.phone = 'Telefone inválido (insira DDD + 8 ou 9 dígitos)';
      }
    }
    if (!formData.gdprConsent) {
      clientErrors.gdprConsent = 'Você precisa aceitar a Política de Privacidade';
    }
    if (!turnstileToken) {
      clientErrors.turnstile = 'Verificação de segurança (Turnstile) pendente.';
    }

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus('idle');
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          token: turnstileToken,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setMessage('Sucesso! Redirecionando para o WhatsApp...');
        // Aguarda 1.5s antes de redirecionar para dar feedback visual
        setTimeout(() => {
          window.location.href = result.redirectUrl;
        }, 1500);
      } else {
        setStatus('error');
        if (result.errors) {
          // Erros de validação Zod vindos do backend
          const zodErrors: Record<string, string> = {};
          Object.entries(result.errors).forEach(([key, value]) => {
            zodErrors[key] = (value as any)._errors?.[0] || 'Campo inválido';
          });
          setErrors(zodErrors);
        } else {
          setMessage(result.message || 'Erro ao enviar dados. Tente novamente.');
        }
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setMessage('Falha na conexão com o servidor. Tente novamente.');
    }
  };

  return (
    <div id="contato" className="max-w-2xl mx-auto p-6 md:p-10 bg-white rounded-2xl shadow-xl border border-[#BBBDBD]/40">
      <div className="text-center mb-8">
        <span className="text-[#C5A059] font-serif text-sm tracking-wider uppercase">Fale Conosco</span>
        <h2 className="text-serif text-3xl md:text-4xl text-[#121212] font-semibold mt-1">
          Solicitar Orçamento Exclusivo
        </h2>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          Preencha o formulário abaixo. Após o envio, você será direcionado para o WhatsApp para dar andamento ao seu projeto.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nome */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
            Nome Completo *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            className={`w-full px-4 py-3 rounded-lg border text-[#121212] bg-[#F2F0EF]/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#733E24]/30 focus:border-[#733E24] ${
              errors.name ? 'border-red-500' : 'border-[#BBBDBD]'
            }`}
            placeholder="Digite seu nome completo"
            value={formData.name}
            onChange={handleInputChange}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Telefone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
              Telefone / WhatsApp *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              aria-required="true"
              aria-invalid={!!errors.phone}
              className={`w-full px-4 py-3 rounded-lg border text-[#121212] bg-[#F2F0EF]/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#733E24]/30 focus:border-[#733E24] ${
                errors.phone ? 'border-red-500' : 'border-[#BBBDBD]'
              }`}
              placeholder="(11) 99999-9999"
              value={formData.phone}
              onChange={handlePhoneChange}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}

            {/* Checkbox WhatsApp */}
            <div className="flex items-center mt-2">
              <input
                type="checkbox"
                id="isWhatsapp"
                name="isWhatsapp"
                className="w-4 h-4 text-[#733E24] border-[#BBBDBD] rounded focus:ring-[#733E24]"
                checked={formData.isWhatsapp}
                onChange={handleInputChange}
              />
              <label htmlFor="isWhatsapp" className="ml-2 text-xs text-gray-600">
                Este número possui WhatsApp
              </label>
            </div>
          </div>

          {/* Melhor Horário */}
          <div>
            <label htmlFor="bestContactTime" className="block text-sm font-semibold text-gray-700 mb-1">
              Melhor Horário para Contato *
            </label>
            <select
              id="bestContactTime"
              name="bestContactTime"
              className="w-full px-4 py-3 rounded-lg border text-[#121212] bg-[#F2F0EF]/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#733E24]/30 focus:border-[#733E24] border-[#BBBDBD]"
              value={formData.bestContactTime}
              onChange={handleInputChange}
            >
              <option value="Manhã">Manhã</option>
              <option value="Tarde">Tarde</option>
              <option value="Noite">Noite</option>
            </select>
          </div>
        </div>

        {/* Endereço / Cidade */}
        <div>
          <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-1">
            Cidade / Endereço (Opcional)
          </label>
          <input
            type="text"
            id="address"
            name="address"
            className="w-full px-4 py-3 rounded-lg border text-[#121212] bg-[#F2F0EF]/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#733E24]/30 focus:border-[#733E24] border-[#BBBDBD]"
            placeholder="Ex: São Paulo - SP"
            value={formData.address}
            onChange={handleInputChange}
          />
        </div>

        {/* LGPD Consent */}
        <div>
          <div className="flex items-start">
            <input
              type="checkbox"
              id="gdprConsent"
              name="gdprConsent"
              required
              aria-required="true"
              aria-invalid={!!errors.gdprConsent}
              className={`w-4 h-4 text-[#733E24] mt-0.5 border-gray-300 rounded focus:ring-[#733E24] ${
                errors.gdprConsent ? 'border-red-500' : 'border-[#BBBDBD]'
              }`}
              checked={formData.gdprConsent}
              onChange={handleInputChange}
            />
            <label htmlFor="gdprConsent" className="ml-2 text-xs text-gray-600 leading-tight">
              Aceito a coleta dos meus dados de contato estritamente para o atendimento comercial da Mark Marcenaria em conformidade com a LGPD.
            </label>
          </div>
          {errors.gdprConsent && <p className="text-red-500 text-xs mt-1">{errors.gdprConsent}</p>}
        </div>

        {/* Cloudflare Turnstile */}
        <div>
          <Turnstile
            siteKey={siteKey}
            onSuccess={(token) => {
              setTurnstileToken(token);
              if (errors.turnstile) setErrors((prev) => {
                const copy = { ...prev };
                delete copy.turnstile;
                return copy;
              });
            }}
            onExpire={() => setTurnstileToken(null)}
            onError={() => setTurnstileToken(null)}
          />
          {errors.turnstile && (
            <p className="text-red-500 text-xs text-center mt-1">{errors.turnstile}</p>
          )}
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <div className="flex items-center gap-2 p-4 bg-emerald-50 text-emerald-800 rounded-lg text-sm border border-emerald-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <p className="font-medium">{message}</p>
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-center gap-2 p-4 bg-red-50 text-red-800 rounded-lg text-sm border border-red-200">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <p className="font-medium">{message}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === 'loading' || !turnstileToken}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-[#733E24] hover:bg-[#5b311c] disabled:bg-[#733E24]/50 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-lg hover:shadow-xl cursor-pointer"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processando e Redirecionando...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Solicitar Orçamento Exclusivo
            </>
          )}
        </button>
      </form>
    </div>
  );
}
