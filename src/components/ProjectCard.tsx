import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import StatusBadge from './StatusBadge';

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col"
      aria-label={`${project.name}, ${project.city}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-bone">
        <Image
          src={project.card}
          alt={`ЖК «${project.name}» — ${project.city}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
        />
        <div className="absolute left-4 top-4 flex gap-2">
          <StatusBadge status={project.status} tone={project.statusTone} />
        </div>
        <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M7 17 17 7M17 7H9M17 7v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl font-bold tracking-tight text-ink">{project.name}</h3>
        <span className="shrink-0 text-sm text-ink-muted">{project.klass}</span>
      </div>
      <p className="mt-1 text-sm text-ink-muted">
        {project.city} · {project.district}
      </p>

      <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
        <span className="font-display text-lg font-bold tracking-tight text-ink">{project.priceFrom}</span>
        <span className="text-xs text-ink-faint">{project.deadline}</span>
      </div>
    </Link>
  );
}
