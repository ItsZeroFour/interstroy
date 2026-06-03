import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';
import CTASection from '@/components/CTASection';
import { projects } from '@/data/projects';
import { companyStats } from '@/lib/site';

const cities = ['Ялта', 'Севастополь', 'Симферополь', 'Евпатория', 'Алушта', 'Феодосия'];

const advantages = [
  {
    title: 'Видовые квартиры',
    text: 'Панорамное остекление, лоджии и террасы с видом на море и горы Крыма.',
  },
  {
    title: 'Дворы без машин',
    text: 'Закрытые благоустроенные территории с авторским ландшафтом и площадками.',
  },
  {
    title: 'Покупка по 214-ФЗ',
    text: 'Безопасные сделки через эскроу-счета в Сбербанке и ВТБ.',
  },
  {
    title: 'Своя инфраструктура',
    text: 'Детские сады, школы, коммерция и тёплый паркинг в составе кварталов.',
  },
  {
    title: 'Ипотека от 4,5%',
    text: 'Семейная, IT и господдержка, плюс субсидированные ставки от застройщика.',
  },
  {
    title: 'Сдаём в срок',
    text: 'За 18 лет — 24 дома, сданных в срок или раньше плана.',
  },
];

const steps = [
  { n: '01', title: 'Заявка', text: 'Оставляете контакты — менеджер подбирает планировки под бюджет.' },
  { n: '02', title: 'Просмотр', text: 'Показываем шоурум, планировки и ход строительства.' },
  { n: '03', title: 'Сделка', text: 'Бронирование, одобрение ипотеки и договор по 214-ФЗ.' },
  { n: '04', title: 'Ключи', text: 'Принимаете квартиру и заезжаете в новый дом у моря.' },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Cities marquee */}
      <div className="border-y border-line py-5">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
            {[...cities, ...cities].map((c, i) => (
              <span
                key={i}
                className="flex items-center gap-12 font-display text-2xl font-bold tracking-tight text-ink-faint"
              >
                {c}
                <span className="h-1.5 w-1.5 rounded-full bg-line" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured projects */}
      <section className="container-x py-20 lg:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ink-faint" /> Актуальные проекты
            </p>
            <h2 className="display-2 mt-6 max-w-xl text-balance">
              Жилые комплексы в лучших локациях Крыма
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/projects" className="link-underline shrink-0">
              Все проекты
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.08}>
              <ProjectCard project={project} priority={i < 3} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Advantages */}
      <section className="border-y border-line bg-bone py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ink-faint" /> Почему ИнтерСтрой
            </p>
            <h2 className="display-2 mt-6 max-w-2xl text-balance">
              Дом, в который хочется возвращаться
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 0.06}>
                <div className="group h-full bg-bone p-8 transition-colors hover:bg-paper lg:p-10">
                  <span className="font-display text-4xl font-extrabold tracking-tightest text-ink/15">
                    0{i + 1}
                  </span>
                  <h3 className="mt-8 font-display text-xl font-bold tracking-tight">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Masterplan / aerial showcase */}
      <section className="container-x py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">
                <span className="h-px w-8 bg-ink-faint" /> Среда для жизни
              </p>
              <h2 className="display-2 mt-6 text-balance">
                Создаём не дома, а кварталы
              </h2>
              <p className="lead mt-6">
                Мы проектируем целые жилые кварталы: с бульварами, парками, школами и набережными.
                Каждый проект — это продуманная городская среда, где комфортно растить детей и
                встречать рассветы у моря.
              </p>
              <Link href="/about" className="btn-outline mt-9">
                О компании
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-4xl bg-bone">
              <Image
                src="/images/projects/complexes-aerial.png"
                alt="Генеральный план жилых кварталов ИнтерСтрой — 3D-визуализация"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-line bg-ink py-20 text-paper lg:py-24">
        <div className="container-x">
          <Reveal>
            <h2 className="display-3 max-w-2xl text-balance">ИнтерСтрой в цифрах</h2>
          </Reveal>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
            {companyStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.07}>
                <div>
                  <dt className="font-display text-4xl font-extrabold tracking-tightest sm:text-5xl">
                    {s.value}
                  </dt>
                  <dd className="mt-3 text-sm text-paper/60">{s.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Mortgage teaser */}
      <section className="container-x py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">
                <span className="h-px w-8 bg-ink-faint" /> Ипотека
              </p>
              <h2 className="display-2 mt-6 text-balance">Квартира у моря от 4,5%</h2>
              <p className="lead mt-6">
                Подберём выгодную программу и поможем с одобрением. Семейная, IT-ипотека,
                господдержка и субсидированные ставки от застройщика.
              </p>
              <Link href="/mortgage" className="btn-primary mt-9">
                Рассчитать ипотеку
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
              {[
                { rate: '4,5%', name: 'От застройщика', note: 'Субсидированная ставка' },
                { rate: '6%', name: 'Семейная ипотека', note: 'Для семей с детьми' },
                { rate: '5%', name: 'IT-ипотека', note: 'Для IT-специалистов' },
                { rate: '8%', name: 'Господдержка', note: 'Базовая программа' },
              ].map((m, i) => (
                <Reveal key={m.name} delay={(i % 2) * 0.08}>
                  <div className="h-full bg-paper p-7">
                    <p className="font-display text-3xl font-extrabold tracking-tightest text-ink">
                      {m.rate}
                    </p>
                    <p className="mt-3 font-display text-base font-bold tracking-tight">{m.name}</p>
                    <p className="mt-1 text-sm text-ink-muted">{m.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ink-faint" /> Как купить
            </p>
            <h2 className="display-2 mt-6 max-w-xl text-balance">Четыре шага до новоселья</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={(i % 4) * 0.06}>
                <div className="border-t border-ink pt-6">
                  <span className="font-display text-sm font-bold tracking-widest2 text-ink-faint">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Начните путь к дому у моря" subject="Заявка с главной страницы" />
    </>
  );
}
