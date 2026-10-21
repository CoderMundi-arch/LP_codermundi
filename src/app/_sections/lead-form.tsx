'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { WhatsappIcon } from '@/components/brand-icons';
import { cn } from '@/lib/cn';
import { buildWhatsappUrl } from '@/lib/whatsapp';

interface LeadDraft {
  name: string;
  phone: string;
  brand: string;
  platform: Platform;
  plan: PlanInterest;
  notes: string;
}

type Platform = (typeof PLATFORMS)[number];
type PlanInterest = (typeof PLAN_INTERESTS)[number];
type LeadField = 'name' | 'phone';
type LeadErrors = Partial<Record<LeadField, string>>;
type FormStatus = 'editing' | 'sent';

/** Formulário curto que monta a mensagem e abre o WhatsApp da Coder Mundi já preenchido. */
export const LeadForm = () => {
  const [draft, setDraft] = useState<LeadDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<FormStatus>('editing');

  const updateField = <Key extends keyof LeadDraft>(key: Key, value: LeadDraft[Key]) => setDraft((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateLead(draft);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`lead-${firstInvalid}`)?.focus();
      return;
    }
    window.open(buildWhatsappUrl(buildLeadMessage(draft)), '_blank', 'noopener,noreferrer');
    setStatus('sent');
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="relative grid content-start gap-5 rounded-[28px] bg-ink/80 p-6 ring-1 ring-line backdrop-blur-xl md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="lead-name" label="Seu nome" autoComplete="name" value={draft.name} error={errors.name} onChange={(value) => updateField('name', value)} />
        <TextField
          id="lead-phone"
          label="WhatsApp"
          type="tel"
          autoComplete="tel"
          placeholder="(71) 90000-0000"
          value={draft.phone}
          error={errors.phone}
          onChange={(value) => updateField('phone', formatPhone(value))}
        />
      </div>
      <TextField id="lead-brand" label="Marca ou loja (opcional)" autoComplete="organization" value={draft.brand} onChange={(value) => updateField('brand', value)} />
      <ChoiceGroup legend="Plataforma" options={PLATFORMS} value={draft.platform} onChange={(value) => updateField('platform', value)} />
      <ChoiceGroup legend="Plano de interesse" options={PLAN_INTERESTS} value={draft.plan} onChange={(value) => updateField('plan', value)} />
      <label className="grid gap-2 text-sm font-medium" htmlFor="lead-notes">
        Conte um pouco sobre o seu negócio (opcional)
        <textarea
          id="lead-notes"
          rows={3}
          value={draft.notes}
          onChange={(event) => updateField('notes', event.target.value)}
          placeholder="Ex.: vendo moda feminina, tenho 200 produtos e uso o Bling"
          className={cn(FIELD, 'min-h-24 resize-y py-3')}
        />
      </label>
      <motion.button
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-brand px-7 font-semibold shadow-[0_14px_40px_-14px_rgb(222_16_79/0.8)] [&_svg]:size-5"
      >
        <WhatsappIcon />
        {status === 'sent' ? 'Abrir o WhatsApp novamente' : 'Enviar e falar no WhatsApp'}
      </motion.button>
      <p role="status" className="text-center text-sm text-dust">
        {status === 'sent' ? 'Mensagem pronta no WhatsApp. É só tocar em enviar.' : 'Seus dados são usados só para responder ao seu pedido de orçamento.'}
      </p>
    </form>
  );
};

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: 'text' | 'tel';
  autoComplete?: string;
  placeholder?: string;
}

const TextField = ({ id, label, value, onChange, error, type = 'text', autoComplete, placeholder }: TextFieldProps) => (
  <div className="grid gap-2">
    <label htmlFor={id} className="text-sm font-medium">
      {label}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      autoComplete={autoComplete}
      placeholder={placeholder}
      inputMode={type === 'tel' ? 'tel' : undefined}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-erro` : undefined}
      onChange={(event) => onChange(event.target.value)}
      className={cn(FIELD, error && 'ring-[#ff4d6d]')}
    />
    {error ? (
      <span id={`${id}-erro`} role="alert" className="text-sm text-[#ff8aa2]">
        {error}
      </span>
    ) : null}
  </div>
);

interface ChoiceGroupProps<Option extends string> {
  legend: string;
  options: readonly Option[];
  value: Option;
  onChange: (value: Option) => void;
}

const ChoiceGroup = <Option extends string>({ legend, options, value, onChange }: ChoiceGroupProps<Option>) => (
  <fieldset className="grid gap-2">
    <legend className="mb-2 text-sm font-medium">{legend}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <label
          key={option}
          className={cn(
            'cursor-pointer rounded-full px-4 py-2.5 text-sm font-medium ring-1 transition-all duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#ff6b98]',
            value === option ? 'bg-brand/15 text-paper ring-brand' : 'text-mist ring-line-strong hover:text-paper hover:ring-paper/40',
          )}
        >
          <input type="radio" name={legend} value={option} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
          {option}
        </label>
      ))}
    </div>
  </fieldset>
);

const FIELD =
  'min-h-13 w-full rounded-2xl bg-void/70 px-4 text-paper ring-1 ring-line-strong transition-shadow duration-300 placeholder:text-dust focus:ring-2 focus:ring-brand focus:outline-none';

const PLATFORMS = ['Nuvemshop', 'Shopify', 'Ainda não sei'] as const;
const PLAN_INTERESTS = ['Start', 'Impulso', 'Premium', 'Expert', 'Quero ajuda'] as const;

const EMPTY_DRAFT: LeadDraft = { name: '', phone: '', brand: '', platform: 'Ainda não sei', plan: 'Quero ajuda', notes: '' };

const validateLead = (draft: LeadDraft): LeadErrors => {
  const errors: LeadErrors = {};
  if (draft.name.trim().length < 2) errors.name = 'Digite seu nome para sabermos com quem falar.';
  if (draft.phone.replace(/\D/g, '').length < 10) errors.phone = 'Digite um WhatsApp com DDD, ex.: (71) 90000-0000.';
  return errors;
};

const formatPhone = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length > 10) return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
  if (digits.length > 6) return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  if (digits.length > 2) return digits.replace(/(\d{2})(\d+)/, '($1) $2');
  return digits;
};

const buildLeadMessage = (draft: LeadDraft): string =>
  [
    'Olá, Coder Mundi! Quero um orçamento para minha loja virtual.',
    '',
    `Nome: ${draft.name.trim()}`,
    `WhatsApp: ${draft.phone}`,
    draft.brand.trim() ? `Marca/loja: ${draft.brand.trim()}` : '',
    `Plataforma: ${draft.platform}`,
    `Plano de interesse: ${draft.plan}`,
    draft.notes.trim() ? `Sobre o negócio: ${draft.notes.trim()}` : '',
  ]
    .filter((line, index) => line !== '' || index === 1)
    .join('\n');
