import { useMemo, useState } from 'react';
import { EXTENDED_GLOSSARY } from '../data/scoutContent';
import { speakText } from '../utils/speech';

const TAG_FILTERS = [
  'Todos',
  'Viejo Lobo',
  'Personaje',
  'Nombre de Caza',
  'Símbolo',
  'Lugar',
  'Tradición',
  'Referencia',
] as const;

export function GlossaryView() {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string>('Todos');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXTENDED_GLOSSARY.filter((item) => {
      if (activeTag !== 'Todos' && item.tag !== activeTag) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
      );
    });
  }, [query, activeTag]);

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-primary-container">
              Glosario de la Selva del Seeonee
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Más de {EXTENDED_GLOSSARY.length} personajes, Nombres de Caza, tradiciones y símbolos del Manual de Lobatos y ANSI.
            </p>
          </div>
          <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums">
            {filtered.length} términos
          </span>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar término (ej. Akela, Impeesa, Paxtu, Nombres de Caza, Seisena)..."
          className="w-full min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md focus:outline-none focus:border-light-primary"
        />

        <div className="flex flex-wrap gap-gutter-xs">
          {TAG_FILTERS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`min-h-[38px] px-gutter-md rounded-full font-label text-sm border transition-colors whitespace-nowrap ${
                activeTag === tag
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            No se encontraron términos con ese filtro. Prueba limpiar la búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
          {filtered.map((item) => (
            <article
              key={`${item.name}-${item.tag}`}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-sm"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="text-headline-lg" aria-hidden="true">{item.emoji}</span>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-xs">
                    {item.tag}
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-light-on-surface">{item.name}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(`${item.name}. ${item.desc}`, true, true)}
                className="self-start min-h-[36px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-xs inline-flex items-center gap-gutter-xs hover:bg-light-tertiary hover:text-light-on-tertiary transition-colors"
              >
                <span aria-hidden="true">🔊</span>
                <span>Escuchar</span>
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
