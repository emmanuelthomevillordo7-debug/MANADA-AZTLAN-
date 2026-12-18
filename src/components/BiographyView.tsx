import { EXTENDED_BIOGRAPHIES } from '../data/scoutContent';
import type { BioId } from '../types/scout';
import { speakText } from '../utils/speech';

interface BiographyViewProps {
  bioId: BioId;
  onGoHome: () => void;
  onStartQuiz: (bioId: BioId) => void;
}

export function BiographyView({ bioId, onGoHome, onStartQuiz }: BiographyViewProps) {
  const bio = EXTENDED_BIOGRAPHIES[bioId];
  const fullNarration = bio.chapters && bio.chapters.length > 0
    ? `${bio.title}. ${bio.subtitle || ''}. ${bio.chapters.map((c) => `${c.heading}. ${c.body}`).join(' ')}`
    : `${bio.title}. ${bio.story}`;

  return (
    <section className="flex flex-col gap-gutter-lg max-w-4xl mx-auto">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-start justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <span
              className="w-16 h-16 rounded-full bg-warning-container text-on-warning-container inline-flex items-center justify-center text-display-lg shrink-0"
              aria-hidden="true"
            >
              {bio.emoji}
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Apartado Especial</span>
              <h1 className="font-headline text-headline-lg text-light-on-primary-container leading-tight">
                {bio.title}
              </h1>
              {bio.subtitle && (
                <p className="font-body text-body-md text-light-on-surface-variant">{bio.subtitle}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => speakText(fullNarration, true, true)}
            className="min-h-[48px] px-gutter-lg rounded-full bg-light-tertiary text-light-on-tertiary font-headline text-label-lg inline-flex items-center gap-gutter-xs whitespace-nowrap"
          >
            <span aria-hidden="true">🔊</span>
            <span>Escuchar relato</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {bio.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span className="font-label text-sm text-light-on-surface-variant">{fact.label}</span>
              <span className="font-headline text-label-lg text-light-on-surface">{fact.val}</span>
            </div>
          ))}
        </div>

        {bio.chapters && bio.chapters.length > 0 ? (
          <div className="flex flex-col gap-gutter-md">
            {bio.chapters.map((chapter) => (
              <article
                key={chapter.heading}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-light-on-primary-container">
                    {chapter.heading}
                  </h2>
                  <button
                    type="button"
                    onClick={() => speakText(`${chapter.heading}. ${chapter.body}`, true, true)}
                    className="min-w-[40px] min-h-[40px] rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface inline-flex items-center justify-center shrink-0 hover:bg-light-tertiary hover:text-light-on-tertiary transition-colors"
                    aria-label={`Escuchar ${chapter.heading}`}
                    title="Escuchar sección"
                  >
                    <span aria-hidden="true">🔊</span>
                  </button>
                </div>
                <p className="font-body text-body-lg text-light-on-surface leading-relaxed whitespace-pre-line">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg font-body text-body-lg text-light-on-surface leading-relaxed whitespace-pre-line">
            {bio.story}
          </div>
        )}

        {bio.sources && bio.sources.length > 0 && (
          <div className="rounded-lg bg-light-surface-container border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-headline text-label-md text-light-on-primary-container">
              Bibliografía y fuentes consultadas
            </span>
            <ul className="list-disc list-inside font-body text-sm text-light-on-surface-variant flex flex-col gap-0.5">
              {bio.sources.map((src) => (
                <li key={src}>{src}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onGoHome}
            className="min-h-[48px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface font-headline text-label-lg"
          >
            Volver a Inicio
          </button>
          <button
            type="button"
            onClick={() => onStartQuiz(bioId)}
            className="min-h-[52px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm"
          >
            Entrar a las preguntas (15)
          </button>
        </div>
      </div>
    </section>
  );
}
