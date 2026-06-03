import Reveal from './Reveal';

export default function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="container-x pt-[140px] sm:pt-[168px]">
      <Reveal>
        <p className="eyebrow">
          <span className="h-px w-8 bg-ink-faint" /> {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="display-1 mt-6 max-w-5xl text-balance">{title}</h1>
      </Reveal>
      {lead && (
        <Reveal delay={0.1}>
          <p className="lead mt-8 max-w-2xl">{lead}</p>
        </Reveal>
      )}
    </section>
  );
}
