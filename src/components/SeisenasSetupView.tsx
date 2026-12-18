import { SEISENA_PRESETS } from '../data/scoutData';

interface SeisenasSetupViewProps {
  count: number;
  onChangeCount: (n: number) => void;
  onCancel: () => void;
  onStart: () => void;
}

export function SeisenasSetupView({ count, onChangeCount, onCancel, onStart }: SeisenasSetupViewProps) {
  const preview = SEISENA_PRESETS.slice(0, count);

  return (
    <section className="flex flex-col gap-gutter-lg max-w-3xl mx-auto">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-primary-container">Juego de Seisenas</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Elige cuántas Seisenas juegan hoy (2 a 6). Cada turno rota al siguiente participante.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-headline text-label-lg text-light-on-surface">Número de Seisenas:</span>
          <div className="flex flex-wrap gap-gutter-sm">
            {[2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onChangeCount(n)}
                className={`min-w-[56px] min-h-[52px] px-gutter-md rounded-lg border-2 font-headline text-title-lg transition-transform duration-150 active:scale-95 ${
                  count === n
                    ? 'bg-light-secondary text-light-on-secondary border-light-secondary shadow-sm'
                    : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {preview.map((s) => (
            <div
              key={s.name}
              className={`rounded-lg border-2 p-gutter-md flex items-center gap-gutter-md ${s.colorClass}`}
            >
              <span className="text-headline-md" aria-hidden="true">{s.emoji}</span>
              <div>
                <div className="font-headline text-title-lg text-light-on-surface">{s.name}</div>
                <div className="font-label text-sm text-light-on-surface-variant">Participación rotativa</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-end gap-gutter-md pt-gutter-sm">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[52px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface font-headline text-label-lg"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onStart}
            className="min-h-[52px] px-gutter-xl rounded-full bg-light-secondary text-light-on-secondary font-headline text-label-lg shadow-sm hover:opacity-95"
          >
            Empezar por Seisenas
          </button>
        </div>
      </div>
    </section>
  );
}
