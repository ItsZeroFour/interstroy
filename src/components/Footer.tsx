import Link from 'next/link';
import { nav, site } from '@/lib/site';

const legalLinks = [
  { label: 'Проектные декларации', href: '#' },
  { label: 'Политика конфиденциальности', href: '#' },
  { label: 'Согласие на обработку данных', href: '#' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-x py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-display text-3xl font-extrabold tracking-tightest text-ink sm:text-4xl">
              Подберём вашу
              <br />
              квартиру у моря
            </p>
            <a
              href={site.phoneHref}
              className="mt-8 inline-block font-display text-3xl font-bold tracking-tight text-ink transition-colors hover:text-ink-muted"
            >
              {site.phone}
            </a>
            <p className="mt-3 text-sm text-ink-muted">{site.workingHours}</p>
            <Link href="/contacts" className="btn-primary mt-7">
              Записаться на просмотр
            </Link>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <h3 className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
              Навигация
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/" className="text-sm text-ink-muted transition-colors hover:text-ink">
                  Главная
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
              Контакты
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </li>
              <li>{site.address}</li>
            </ul>
            <h3 className="mt-8 text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
              Мы в сети
            </h3>
            <ul className="mt-5 flex gap-4 text-sm">
              <li>
                <a href={site.social.telegram} className="link-underline">
                  Telegram
                </a>
              </li>
              <li>
                <a href={site.social.vk} className="link-underline">
                  ВКонтакте
                </a>
              </li>
              <li>
                <a href={site.social.youtube} className="link-underline">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {legalLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-ink-faint">{site.copyright}</p>

        <p className="mt-6 text-xs text-ink-faint">
          © {year} {site.legalName}. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
