import type { Metadata } from 'next';
import Image from 'next/image';
import PageIntro from '@/components/PageIntro';
import Reveal from '@/components/Reveal';
import CTASection from '@/components/CTASection';
import { companyStats } from '@/lib/site';
import { u } from '@/lib/img';

export const metadata: Metadata = {
  title: 'О компании',
  description:
    'ИнтерСтрой — федеральный застройщик с 18-летней историей. Строим жилые комплексы в Крыму по 214-ФЗ через эскроу-счета.',
};

const timeline = [
  { year: '2007', title: 'Основание', text: 'Компания начинает работу с первых малоэтажных домов в Симферополе.' },
  { year: '2014', title: 'Рост', text: 'Выход на рынок ЮБК и запуск первых видовых проектов в Ялте.' },
  { year: '2019', title: 'Масштаб', text: 'Переход на проектное финансирование и эскроу-счета по 214-ФЗ.' },
  { year: '2024', title: 'Лидерство', text: 'Более 11 400 семей выбрали квартиры ИнтерСтрой по всему Крыму.' },
];

const values = [
  { title: 'Надёжность', text: 'Работаем по 214-ФЗ через эскроу. Деньги дольщиков защищены банком.' },
  { title: 'Качество', text: 'Собственный технадзор, проверенные материалы и контроль на каждом этапе.' },
  { title: 'Среда', text: 'Проектируем кварталы с парками, школами и набережными — не просто дома.' },
  { title: 'Сроки', text: 'За 18 лет ни одного срыва: 24 дома сданы в срок или раньше плана.' },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="О компании"
        title="18 лет строим Крым, в котором хочется жить"
        lead="ИнтерСтрой — федеральный застройщик полного цикла: от поиска земли и проектирования до строительства, благоустройства и сервиса для жителей."
      />

      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-4xl bg-bone">
            <Image
              src={u('photo-1486406146926-c627a92ad1ab', 1400)}
              alt="Современная архитектура жилого комплекса"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <h2 className="display-3 text-balance">Мы создаём дома, которые формируют образ Крыма</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted">
              <p>
                Полуостров — это уникальное сочетание моря, гор и солнца. Наша задача — бережно
                вписать в этот ландшафт современное жильё, не разрушая, а дополняя его.
              </p>
              <p>
                Каждый проект ИнтерСтрой проходит путь от архитектурной концепции до благоустройства
                двора. Мы отвечаем за результат на всех этапах и сопровождаем жителей после заселения.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-bone py-16 lg:py-20">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            {companyStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.07}>
                <dt className="font-display text-4xl font-extrabold tracking-tightest text-ink sm:text-5xl">
                  {s.value}
                </dt>
                <dd className="mt-3 text-sm text-ink-muted">{s.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Timeline */}
      <section className="container-x py-20 lg:py-28">
        <Reveal>
          <p className="eyebrow">
            <span className="h-px w-8 bg-ink-faint" /> История
          </p>
          <h2 className="display-2 mt-6 max-w-xl text-balance">Путь длиною в 18 лет</h2>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={(i % 4) * 0.06}>
              <div className="border-t border-ink pt-6">
                <span className="font-display text-3xl font-extrabold tracking-tightest text-ink">
                  {t.year}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <h2 className="display-2 max-w-xl text-balance">Принципы, которым не изменяем</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 0.06}>
                <div className="h-full bg-paper p-8">
                  <h3 className="font-display text-lg font-bold tracking-tight">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Хотите узнать больше о проектах?" subject="Заявка со страницы «О компании»" />
    </>
  );
}
