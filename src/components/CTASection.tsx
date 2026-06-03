import LeadForm from './LeadForm';
import Reveal from './Reveal';
import { site } from '@/lib/site';

export default function CTASection({
  title = 'Готовы выбрать квартиру?',
  subject = 'Заявка с сайта',
}: {
  title?: string;
  subject?: string;
}) {
  return (
    <section className="bg-ink py-20 text-paper lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow text-paper/50">
            <span className="h-px w-8 bg-paper/40" /> Консультация
          </p>
          <h2 className="display-2 mt-6 text-balance">{title}</h2>
          <p className="lead mt-6 max-w-md text-paper/70">
            Оставьте контакты — менеджер подберёт планировку под ваш бюджет, рассчитает ипотеку и
            пригласит на просмотр.
          </p>
          <a
            href={site.phoneHref}
            className="mt-10 inline-block font-display text-3xl font-bold tracking-tight text-paper transition-opacity hover:opacity-70"
          >
            {site.phone}
          </a>
          <p className="mt-2 text-sm text-paper/50">{site.workingHours}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <LeadForm subject={subject} variant="dark" />
        </Reveal>
      </div>
    </section>
  );
}
