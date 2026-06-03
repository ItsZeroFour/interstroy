import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';

const stats = [
  { v: '18 лет', l: 'на рынке Крыма' },
  { v: '24 дома', l: 'успешно сдано' },
  { v: '4 города', l: 'присутствия' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-x grid min-h-[100svh] grid-cols-1 items-center gap-8 pb-16 pt-[120px] lg:grid-cols-12 lg:gap-6 lg:pb-0 lg:pt-0">
        {/* Left: copy */}
        <div className="lg:col-span-7 lg:pr-8">
          <p className="eyebrow animate-fade-up" style={{ animationDelay: '0.05s' }}>
            <span className="h-px w-8 bg-ink-faint" /> Федеральный застройщик · Крым
          </p>

          <h1 className="mt-6">
            <span className="display-1 block text-balance animate-fade-up" style={{ animationDelay: '0.12s' }}>
              Строим Крым
            </span>
            <span className="display-1 block text-ink-faint animate-fade-up" style={{ animationDelay: '0.2s' }}>
              будущего
            </span>
          </h1>

          <p className="lead mt-8 max-w-xl animate-fade-up" style={{ animationDelay: '0.3s' }}>
            Жилые комплексы премиум- и комфорт-класса у моря — в Ялте, Севастополе, Симферополе и
            Евпатории. Видовые квартиры, благоустроенные дворы и собственная инфраструктура.
          </p>

          <div
            className="mt-10 flex flex-col gap-4 animate-fade-up sm:flex-row sm:items-center"
            style={{ animationDelay: '0.4s' }}
          >
            <Link href="/projects" className="btn-primary">
              Смотреть проекты
            </Link>
            <a href={site.phoneHref} className="link-underline">
              {site.phone}
            </a>
          </div>

          <dl
            className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8 animate-fade-up"
            style={{ animationDelay: '0.5s' }}
          >
            {stats.map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl font-extrabold tracking-tightest text-ink sm:text-3xl">
                  {s.v}
                </dt>
                <dd className="mt-1 text-sm text-ink-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: tower render */}
        <div className="relative animate-fade-up lg:col-span-5" style={{ animationDelay: '0.25s' }}>
          <div className="pointer-events-none absolute inset-0 -z-10 hidden items-center justify-center lg:flex">
            <span className="font-display text-[18vw] font-extrabold leading-none tracking-tightest text-bone">
              IS
            </span>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[440px]">
            <Image
              src="/images/projects/tower.png"
              alt="3D-визуализация жилого комплекса ИнтерСтрой"
              fill
              priority
              sizes="(max-width: 1024px) 70vw, 40vw"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="container-x absolute inset-x-0 bottom-6 hidden lg:block">
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest2 text-ink-faint">
          <span className="h-10 w-px bg-line" />
          Листайте вниз
        </div>
      </div>
    </section>
  );
}
