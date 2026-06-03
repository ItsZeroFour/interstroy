import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProject, projects } from '@/data/projects';
import StatusBadge from '@/components/StatusBadge';
import Reveal from '@/components/Reveal';
import CTASection from '@/components/CTASection';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: 'Проект не найден' };
  return {
    title: `ЖК «${project.name}» — ${project.city}`,
    description: project.short,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const isRender = project.hero.startsWith('/images/');

  const facts = [
    { label: 'Цена', value: project.priceFrom },
    { label: 'Площади', value: project.area },
    { label: 'Этажность', value: project.floors },
    { label: 'Локация', value: project.sea },
    { label: 'Срок сдачи', value: project.deadline },
  ];

  return (
    <>
      {/* Hero */}
      <section className="container-x pt-[120px] sm:pt-[140px]">
        <Reveal>
          <nav className="flex items-center gap-2 text-xs text-ink-faint" aria-label="Хлебные крошки">
            <Link href="/" className="transition-colors hover:text-ink">
              Главная
            </Link>
            <span>/</span>
            <Link href="/projects" className="transition-colors hover:text-ink">
              Проекты
            </Link>
            <span>/</span>
            <span className="text-ink-muted">{project.name}</span>
          </nav>
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} tone={project.statusTone} />
              <span className="tag">{project.klass}</span>
            </div>
            <h1 className="display-1 mt-5 max-w-3xl text-balance">{project.name}</h1>
            <p className="lead mt-4">
              {project.city} · {project.district}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/contacts" className="btn-primary shrink-0">
              Получить предложение
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div
            className={`relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-4xl sm:aspect-[16/8] ${
              isRender ? 'bg-bone' : ''
            }`}
          >
            <Image
              src={project.hero}
              alt={`ЖК «${project.name}»`}
              fill
              priority
              sizes="100vw"
              className={isRender ? 'object-contain p-6 sm:p-10' : 'object-cover'}
            />
          </div>
        </Reveal>
      </section>

      {/* Facts */}
      <section className="container-x mt-12">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {facts.map((f) => (
            <div key={f.label} className="bg-paper p-6">
              <dt className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
                {f.label}
              </dt>
              <dd className="mt-2 font-display text-lg font-bold tracking-tight text-ink">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* About + highlights */}
      <section className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ink-faint" /> О проекте
            </p>
            <h2 className="display-3 mt-6 text-balance">{project.short}</h2>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <div className="space-y-5">
              {project.description.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-ink-muted">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-y border-line bg-bone py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <h2 className="display-2 max-w-2xl text-balance">Преимущества комплекса</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {project.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.05}>
                <div className="h-full bg-bone p-8">
                  <span className="font-display text-3xl font-extrabold tracking-tightest text-ink/15">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold tracking-tight">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-x py-20 lg:py-28">
        <Reveal>
          <p className="eyebrow">
            <span className="h-px w-8 bg-ink-faint" /> Галерея
          </p>
          <h2 className="display-2 mt-6">Как это выглядит</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {project.gallery.map((g, i) => {
            const span =
              i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5' : 'lg:col-span-4';
            const ratio = i === 0 ? 'aspect-[16/11]' : 'aspect-[4/3]';
            return (
              <Reveal key={g.src} delay={i * 0.05} className={span}>
                <div className={`relative ${ratio} w-full overflow-hidden rounded-3xl bg-bone`}>
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-smooth hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Layouts */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ink-faint" /> Планировки и цены
            </p>
            <h2 className="display-2 mt-6">Выберите формат</h2>
          </Reveal>

          <div className="mt-12 overflow-hidden rounded-3xl border border-line">
            <div className="hidden grid-cols-12 gap-4 bg-bone px-7 py-4 text-[11px] font-medium uppercase tracking-widest2 text-ink-faint sm:grid">
              <span className="col-span-5">Тип квартиры</span>
              <span className="col-span-4">Площадь</span>
              <span className="col-span-3 text-right">Стоимость</span>
            </div>
            {project.layouts.map((l) => (
              <div
                key={l.rooms}
                className="grid grid-cols-2 items-center gap-4 border-t border-line px-7 py-6 transition-colors hover:bg-bone sm:grid-cols-12"
              >
                <span className="col-span-2 font-display text-lg font-bold tracking-tight sm:col-span-5">
                  {l.rooms}
                </span>
                <span className="text-sm text-ink-muted sm:col-span-4">{l.area}</span>
                <span className="text-right font-display text-base font-bold tracking-tight sm:col-span-3">
                  {l.price}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-faint">
            Указаны стартовые цены. Точная стоимость зависит от этажа, вида и стадии готовности — уточняйте у менеджера.
          </p>
        </div>
      </section>

      {/* Specs */}
      <section className="border-t border-line bg-bone py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="display-3 text-balance">Характеристики проекта</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
              {project.specs.map((s) => (
                <div key={s.label} className="bg-bone p-6">
                  <dt className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
                    {s.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-base font-bold tracking-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CTASection
        title={`Узнать цены в «${project.name}»`}
        subject={`Заявка по ЖК «${project.name}»`}
      />
    </>
  );
}
