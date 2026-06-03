import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import ProjectsExplorer from '@/components/ProjectsExplorer';
import CTASection from '@/components/CTASection';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Жилые комплексы в Крыму',
  description:
    'Каталог жилых комплексов застройщика ИнтерСтрой в Ялте, Севастополе, Симферополе и Евпатории. Квартиры у моря от студий до трёхкомнатных.',
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Проекты"
        title="Жилые комплексы ИнтерСтрой"
        lead="От видовых клубных домов на Южном берегу до квартала-парка в столице Крыма. Выберите проект по городу, классу и стадии готовности."
      />

      <section className="container-x py-16 lg:py-20">
        <ProjectsExplorer projects={projects} />
      </section>

      <CTASection title="Не нашли подходящий вариант?" subject="Подбор квартиры (каталог)" />
    </>
  );
}
