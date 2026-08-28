import { z } from 'zod';

export const LeadSchema = z.object({
  name: z.string()
    .min(3, 'O nome completo deve ter pelo menos 3 caracteres')
    .max(100, 'O nome não deve exceder 100 caracteres')
    .trim(),
  phone: z.string()
    .refine((val) => {
      const digits = val.replace(/\D/g, '');
      return digits.length === 10 || digits.length === 11;
    }, { message: 'Telefone inválido. Insira DDD + Número (ex: 11 99999-9999)' }),
  isWhatsapp: z.boolean().default(true),
  bestContactTime: z.enum(['Manhã', 'Tarde', 'Noite']),
  address: z.string()
    .max(200, 'O endereço não deve exceder 200 caracteres')
    .optional()
    .transform(val => val === '' ? undefined : val),
  gdprConsent: z.boolean()
    .refine((val) => val === true, { message: 'Você precisa aceitar a Política de Privacidade para continuar' }),
});

export const ProjectSchema = z.object({
  title: z.string()
    .min(3, 'O título deve ter pelo menos 3 caracteres')
    .max(100, 'O título não deve exceder 100 caracteres')
    .trim(),
  description: z.string()
    .min(5, 'A descrição deve ter pelo menos 5 caracteres')
    .max(1000, 'A descrição não deve exceder 1000 caracteres')
    .trim(),
  status: z.enum(['active', 'inactive']).default('active'),
});

export type LeadInput = z.infer<typeof LeadSchema>;
export type ProjectInput = z.infer<typeof ProjectSchema>;
