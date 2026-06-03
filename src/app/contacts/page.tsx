import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import Reveal from '@/components/Reveal';
import LeadForm from '@/components/LeadForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Контакты',
  description:
    'Офис продаж застройщика ИнтерСтрой в Симферополе. Телефон 8 (800) 511-21-37, ежедневно с 9:00 до 21:00.',
};

const offices = [
  { city: 'Симферополь', addr: 'пр-т Кирова, 32, офис продаж', note: 'Головной офис' },
  { city: 'Ялта', addr: 'наб. им. Ленина, 12', note: 'Шоурум «Приморский Квартал»' },
  { city: 'Севастополь', addr: 'пр-т Острякова, 5', note: 'Офис продаж' },
];

export default function ContactsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Контакты"
        title="Поговорим о вашей квартире"
        lead="Позвоните или оставьте заявку — менеджер ответит на вопросы, подберёт планировку и пригласит в шоурум. Консультация бесплатная."
      />

      <section className="container-x grid gap-16 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Contact info */}
        <div className="lg:col-span-5">
          <Reveal>
            <a
              href={site.phoneHref}
              className="font-display text-4xl font-extrabold tracking-tightest text-ink transition-colors hover:text-ink-muted sm:text-5xl"
            >
              {site.phone}
            </a>
            <p className="mt-4 text-base text-ink-muted">{site.workingHours}</p>

            <dl className="mt-10 space-y-6 border-t border-line pt-10">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
                  Электронная почта
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-display text-lg font-bold tracking-tight text-ink transition-colors hover:text-ink-muted"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
                  Головной офис
                </dt>
                <dd className="mt-1.5 font-display text-lg font-bold tracking-tight text-ink">
                  {site.address}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
                  Мы в сети
                </dt>
                <dd className="mt-3 flex gap-4">
                  <a href={site.social.telegram} className="link-underline">
                    Telegram
                  </a>
                  <a href={site.social.vk} className="link-underline">
                    ВКонтакте
                  </a>
                  <a href={site.social.youtube} className="link-underline">
                    YouTube
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Form */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <div className="rounded-4xl border border-line p-8 lg:p-10">
              <h2 className="display-3">Оставить заявку</h2>
              <p className="mt-3 text-sm text-ink-muted">
                Заполните форму — перезвоним в течение 15 минут в рабочее время.
              </p>
              <div className="mt-8">
                <LeadForm subject="Заявка со страницы «Контакты»" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Offices */}
      <section className="border-t border-line py-16 lg:py-20">
        <div className="container-x">
          <Reveal>
            <h2 className="display-3">Офисы продаж</h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
            {offices.map((o, i) => (
              <Reveal key={o.city} delay={i * 0.06}>
                <div className="h-full bg-paper p-8">
                  <span className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
                    {o.note}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{o.city}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{o.addr}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="container-x pb-20 lg:pb-28">
        <div className="overflow-hidden rounded-4xl border border-line">
          <iframe
            title="Карта офиса ИнтерСтрой в Симферополе"
            src="https://www.openstreetmap.org/export/embed.html?bbox=34.0760%2C44.9420%2C34.1280%2C44.9620&layer=mapnik&marker=44.9520%2C34.1020"
            className="h-[420px] w-full grayscale"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
