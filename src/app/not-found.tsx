import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center py-32">
      <p className="eyebrow">
        <span className="h-px w-8 bg-ink-faint" /> Ошибка 404
      </p>
      <h1 className="display-1 mt-6">Страница не найдена</h1>
      <p className="lead mt-6 max-w-md">
        Возможно, она была перемещена или больше не существует. Вернитесь на главную или посмотрите
        наши проекты.
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link href="/" className="btn-primary">
          На главную
        </Link>
        <Link href="/projects" className="btn-outline">
          Смотреть проекты
        </Link>
      </div>
    </section>
  );
}
