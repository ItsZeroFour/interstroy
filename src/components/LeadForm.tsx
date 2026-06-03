'use client';

import { useState } from 'react';

type LeadFormProps = {
  subject?: string;
  variant?: 'light' | 'dark';
};

export default function LeadForm({ subject = 'Заявка с сайта', variant = 'light' }: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [agree, setAgree] = useState(true);

  const dark = variant === 'dark';

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agree || status === 'loading') return;
    setStatus('loading');
    // Демонстрационная отправка: интеграцию с CRM/почтой подключают на этапе запуска.
    await new Promise((r) => setTimeout(r, 900));
    setStatus('done');
  }

  if (status === 'done') {
    return (
      <div
        className={`flex flex-col items-start gap-3 rounded-4xl border p-8 ${
          dark ? 'border-paper/20 text-paper' : 'border-line text-ink'
        }`}
        role="status"
      >
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full ${
            dark ? 'bg-paper text-ink' : 'bg-ink text-paper'
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="font-display text-2xl font-bold tracking-tight">Спасибо за заявку!</p>
        <p className={`text-sm ${dark ? 'text-paper/70' : 'text-ink-muted'}`}>
          Менеджер свяжется с вами в течение 15 минут в рабочее время.
        </p>
      </div>
    );
  }

  const labelCls = dark ? 'text-paper/60' : 'text-ink-faint';
  const fieldCls = dark
    ? 'field border-paper/25 text-paper placeholder:text-paper/40 focus:border-paper'
    : 'field';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <input type="hidden" name="subject" value={subject} />
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="lf-name" className={`text-[11px] font-medium uppercase tracking-widest2 ${labelCls}`}>
            Имя
          </label>
          <input id="lf-name" name="name" type="text" required placeholder="Как вас зовут" className={fieldCls} />
        </div>
        <div>
          <label htmlFor="lf-phone" className={`text-[11px] font-medium uppercase tracking-widest2 ${labelCls}`}>
            Телефон
          </label>
          <input
            id="lf-phone"
            name="phone"
            type="tel"
            required
            placeholder="+7 (___) ___-__-__"
            className={fieldCls}
          />
        </div>
      </div>
      <div>
        <label htmlFor="lf-msg" className={`text-[11px] font-medium uppercase tracking-widest2 ${labelCls}`}>
          Комментарий <span className="normal-case">(необязательно)</span>
        </label>
        <input
          id="lf-msg"
          name="message"
          type="text"
          placeholder="Интересует видовая квартира, 2 комнаты…"
          className={fieldCls}
        />
      </div>

      <label className={`flex cursor-pointer items-start gap-3 text-xs ${dark ? 'text-paper/60' : 'text-ink-muted'}`}>
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 h-4 w-4 cursor-pointer accent-current"
        />
        <span>
          Я согласен на обработку персональных данных в соответствии с политикой конфиденциальности.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === 'loading' || !agree}
        className={`btn w-full px-7 py-4 disabled:cursor-not-allowed disabled:opacity-50 ${
          dark ? 'bg-paper text-ink hover:bg-paper/90' : 'bg-ink text-paper hover:bg-ink-soft'
        }`}
      >
        {status === 'loading' ? 'Отправляем…' : 'Отправить заявку'}
      </button>
    </form>
  );
}
