import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import Reveal from '@/components/Reveal';
import MortgageCalculator from '@/components/MortgageCalculator';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Ипотека на квартиру в Крыму',
  description:
    'Ипотечный калькулятор и программы: семейная, IT-ипотека, господдержка и субсидированные ставки от застройщика ИнтерСтрой от 4,5%.',
};

const programs = [
  {
    rate: 'от 4,5%',
    name: 'Ставка от застройщика',
    text: 'Субсидированная ставка на квартиры в проектах ИнтерСтрой. Доступна без дополнительных условий.',
  },
  {
    rate: '6%',
    name: 'Семейная ипотека',
    text: 'Для семей, в которых есть дети. Господдержка с пониженной ставкой на весь срок.',
  },
  {
    rate: '5%',
    name: 'IT-ипотека',
    text: 'Для сотрудников аккредитованных IT-компаний с подтверждённым доходом.',
  },
  {
    rate: '8%',
    name: 'Господдержка',
    text: 'Базовая программа с государственным субсидированием ставки для широкого круга покупателей.',
  },
];

const banks = ['Сбербанк', 'ВТБ', 'Альфа-Банк', 'Газпромбанк', 'РНКБ', 'Дом.РФ'];

const docs = [
  'Паспорт гражданина РФ',
  'СНИЛС и ИНН',
  'Справка о доходах (2-НДФЛ или по форме банка)',
  'Копия трудовой книжки или трудового договора',
];

export default function MortgagePage() {
  return (
    <>
      <PageIntro
        eyebrow="Ипотека"
        title="Квартира у моря в ипотеку от 4,5%"
        lead="Рассчитайте ежемесячный платёж и подберите программу. Наши ипотечные менеджеры помогут собрать документы и получить одобрение в день обращения."
      />

      {/* Calculator */}
      <section className="container-x py-16 lg:py-20">
        <Reveal>
          <MortgageCalculator />
        </Reveal>
      </section>

      {/* Programs */}
      <section className="border-y border-line bg-bone py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ink-faint" /> Программы
            </p>
            <h2 className="display-2 mt-6 max-w-xl text-balance">Выберите свою ставку</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.06}>
                <div className="h-full bg-bone p-8">
                  <p className="font-display text-4xl font-extrabold tracking-tightest text-ink">
                    {p.rate}
                  </p>
                  <h3 className="mt-6 font-display text-lg font-bold tracking-tight">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Banks + docs */}
      <section className="container-x grid gap-16 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal>
          <h2 className="display-3 text-balance">Банки-партнёры</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Работаем с ведущими банками страны и подбираем условия под вашу ситуацию.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {banks.map((b) => (
              <span key={b} className="tag px-4 py-2 text-sm">
                {b}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="display-3 text-balance">Документы для заявки</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Базовый пакет для предварительного одобрения. Полный список зависит от программы и банка.
          </p>
          <ul className="mt-8 space-y-4">
            {docs.map((d, i) => (
              <li key={d} className="flex items-start gap-4 border-b border-line pb-4">
                <span className="font-display text-sm font-bold tracking-widest2 text-ink-faint">
                  0{i + 1}
                </span>
                <span className="text-base text-ink">{d}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CTASection title="Получить персональный расчёт" subject="Заявка на ипотеку" />
    </>
  );
}
