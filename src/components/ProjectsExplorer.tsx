'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/data/projects';
import ProjectCard from './ProjectCard';

const filters = ['Все проекты', 'Строится', 'Старт продаж', 'Сдан'] as const;

export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>('Все проекты');
  // До монтирования карточки видимы — это сохраняет контент без JS и до гидрации.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const filtered =
    active === 'Все проекты' ? projects : projects.filter((p) => p.status === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {filters.map((f) => {
          const count =
            f === 'Все проекты' ? projects.length : projects.filter((p) => p.status === f).length;
          const isActive = active === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={isActive}
              className={`btn px-5 py-2.5 text-sm ${
                isActive
                  ? 'bg-ink text-paper'
                  : 'border border-line text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              {f}
              <span className={isActive ? 'text-paper/60' : 'text-ink-faint'}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={mounted ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-ink-muted">В этой категории пока нет проектов.</p>
      )}
    </div>
  );
}
