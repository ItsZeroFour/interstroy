'use client';

import { useMemo, useState } from 'react';

const programs = [
  { id: 'dev', name: 'От застройщика', rate: 4.5 },
  { id: 'it', name: 'IT-ипотека', rate: 5 },
  { id: 'family', name: 'Семейная', rate: 6 },
  { id: 'gov', name: 'Господдержка', rate: 8 },
];

const fmt = (n: number) =>
  new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(Math.round(n));

export default function MortgageCalculator() {
  const [price, setPrice] = useState(9_800_000);
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(20);
  const [programId, setProgramId] = useState('dev');

  const program = programs.find((p) => p.id === programId)!;

  const { monthly, loan, down, overpay } = useMemo(() => {
    const down = (price * downPct) / 100;
    const loan = price - down;
    const r = program.rate / 100 / 12;
    const n = years * 12;
    const monthly = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
    const overpay = monthly * n - loan;
    return { monthly, loan, down, overpay };
  }, [price, downPct, years, program.rate]);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Controls */}
      <div className="lg:col-span-7">
        <div className="space-y-10">
          {/* Program */}
          <div>
            <span className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
              Программа
            </span>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {programs.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProgramId(p.id)}
                  aria-pressed={p.id === programId}
                  className={`btn flex-col gap-0.5 px-3 py-3 text-center ${
                    p.id === programId
                      ? 'bg-ink text-paper'
                      : 'border border-line text-ink hover:border-ink'
                  }`}
                >
                  <span className="font-display text-lg font-extrabold tracking-tightest">
                    {p.rate}%
                  </span>
                  <span className={`text-[11px] ${p.id === programId ? 'text-paper/60' : 'text-ink-muted'}`}>
                    {p.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <Slider
            label="Стоимость квартиры"
            value={price}
            display={`${fmt(price)} ₽`}
            min={3_000_000}
            max={40_000_000}
            step={100_000}
            onChange={setPrice}
          />

          {/* Down payment */}
          <Slider
            label="Первоначальный взнос"
            value={downPct}
            display={`${downPct}% · ${fmt(down)} ₽`}
            min={15}
            max={90}
            step={1}
            onChange={setDownPct}
          />

          {/* Term */}
          <Slider
            label="Срок кредита"
            value={years}
            display={`${years} лет`}
            min={3}
            max={30}
            step={1}
            onChange={setYears}
          />
        </div>
      </div>

      {/* Result */}
      <div className="lg:col-span-5">
        <div className="rounded-4xl bg-ink p-8 text-paper lg:p-10">
          <p className="text-[11px] font-medium uppercase tracking-widest2 text-paper/50">
            Ежемесячный платёж
          </p>
          <p className="mt-3 font-display text-4xl font-extrabold tracking-tightest sm:text-5xl">
            {fmt(monthly)} ₽
          </p>

          <dl className="mt-8 space-y-4 border-t border-paper/15 pt-8 text-sm">
            <Row label="Сумма кредита" value={`${fmt(loan)} ₽`} />
            <Row label="Первоначальный взнос" value={`${fmt(down)} ₽`} />
            <Row label="Ставка" value={`${program.rate}%`} />
            <Row label="Переплата за весь срок" value={`${fmt(overpay)} ₽`} />
          </dl>

          <p className="mt-8 text-xs leading-relaxed text-paper/50">
            Расчёт носит предварительный характер и не является публичной офертой. Точные условия
            определяет банк при одобрении заявки.
          </p>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-[11px] font-medium uppercase tracking-widest2 text-ink-faint">
          {label}
        </label>
        <span className="font-display text-base font-bold tracking-tight text-ink">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="mt-4 h-1 w-full cursor-pointer appearance-none rounded-full bg-line accent-ink"
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-paper/60">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
