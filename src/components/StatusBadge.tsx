import type { Project } from '@/data/projects';

const dot: Record<Project['statusTone'], string> = {
  live: 'bg-emerald-500',
  build: 'bg-amber-500',
  done: 'bg-ink-faint',
};

export default function StatusBadge({
  status,
  tone,
  className = '',
}: {
  status: string;
  tone: Project['statusTone'];
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-1 text-xs font-medium text-ink backdrop-blur ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot[tone]}`} aria-hidden="true" />
      {status}
    </span>
  );
}
