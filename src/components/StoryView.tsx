import { useEffect, useState } from 'react';
import { ASSETS, STAGES } from '../data/scoutData';
import { CLASSIC_LIBRARY, EXPANDED_STAGE_STORIES } from '../data/scoutLibrary';
import type { StageId, StoryKeyword } from '../types/scout';
import { speakText } from '../utils/speech';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface StoryViewProps {
  stageId: StageId;
  initialMode?: 'stages' | 'library';
  unlockedStages?: Record<StageId, boolean>;
  readChapters: string[];
  onToggleReadChapter: (chapterKey: string) => void;
  onSelectStage?: (stageId: StageId) => void;
  onStartQuiz: (stageId: StageId) => void;
}

function estimateReadingMinutes(paragraphs: string[]): number {
  const words = paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 140));
}

export function StoryView({
  stageId,
  initialMode = 'stages',
  unlockedStages = { lobezno: true, lobato: true, estrella1: true, estrella2: true },
  readChapters,
  onToggleReadChapter,
  onSelectStage,
  onStartQuiz,
}: StoryViewProps) {
  const [mode, setMode] = useState<'stages' | 'library'>(initialMode);
  const [classicId, setClassicId] = useState<string>(CLASSIC_LIBRARY[0]?.id || '');
  const [chapterIdx, setChapterIdx] = useState(0);
  const [activeKw, setActiveKw] = useState<StoryKeyword | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setChapterIdx(0);
    setActiveKw(null);
  }, [stageId, classicId, mode]);

  const stageStory = EXPANDED_STAGE_STORIES[stageId] || EXPANDED_STAGE_STORIES.lobezno;
  const classicStory = CLASSIC_LIBRARY.find((c) => c.id === classicId) || CLASSIC_LIBRARY[0];

  const isLibrary = mode === 'library';
  const title = isLibrary ? classicStory.title : stageStory.title;
  const kicker = isLibrary ? classicStory.authorRef : stageStory.pill;
  const keywords = isLibrary ? classicStory.keywords : stageStory.keywords;
  const chapters = isLibrary
    ? classicStory.chapters
    : stageStory.chapters && stageStory.chapters.length > 0
      ? stageStory.chapters
      : stageStory.sections.map((sec, idx) => ({
          title: `Parte ${idx + 1}`,
          sourceRef: 'Recorrido para ser Lobato',
          paragraphs: [sec],
        }));

  const safeIdx = Math.min(chapterIdx, Math.max(0, chapters.length - 1));
  const activeChapter = chapters[safeIdx];
  const chapterKey = isLibrary ? `classic:${classicStory.id}:${safeIdx}` : `stage:${stageId}:${safeIdx}`;
  const isChapterRead = readChapters.includes(chapterKey);
  const readCountForStory = chapters.filter((_, i) =>
    readChapters.includes(isLibrary ? `classic:${classicStory.id}:${i}` : `stage:${stageId}:${i}`),
  ).length;
  const progressPct = Math.round(((safeIdx + 1) / Math.max(1, chapters.length)) * 100);
  const minutes = estimateReadingMinutes(activeChapter.paragraphs);

  const handleReadChapter = () => {
    const text = `${title}. ${activeChapter.title}. ${activeChapter.paragraphs.join(' ')}`;
    speakText(text, true, true);
  };

  return (
    <section className="flex flex-col gap-gutter-lg max-w-4xl mx-auto">
      {/* Selector superior: 4 Etapas vs Biblioteca de Kipling y BP */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap gap-gutter-xs" role="tablist" aria-label="Modo de lectura">
          <button
            type="button"
            role="tab"
            aria-selected={!isLibrary}
            onClick={() => setMode('stages')}
            className={`min-h-[46px] px-gutter-lg rounded-full font-headline text-label-md border inline-flex items-center gap-gutter-xs whitespace-nowrap ${
              !isLibrary
                ? 'bg-light-primary text-light-on-primary border-light-primary shadow-sm'
                : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
            }`}
          >
            <Icon name="menu_book" className="text-lg" />
            <span>Cuentos de las 4 Etapas</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isLibrary}
            onClick={() => setMode('library')}
            className={`min-h-[46px] px-gutter-lg rounded-full font-headline text-label-md border inline-flex items-center gap-gutter-xs whitespace-nowrap ${
              isLibrary
                ? 'bg-light-secondary text-light-on-secondary border-light-secondary shadow-sm'
                : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
            }`}
          >
            <Icon name="auto_stories" className="text-lg" />
            <span>Biblioteca de Kipling y BP ({CLASSIC_LIBRARY.length})</span>
          </button>
        </div>

        <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
          {readCountForStory} / {chapters.length} capítulos leídos
        </span>
      </div>

      {/* Selector de etapa o tarjetas de biblioteca */}
      {!isLibrary ? (
        <div className="flex flex-wrap gap-gutter-xs">
          {STAGES.map((st, idx) => {
            const active = st.id === stageId;
            const unlocked = Boolean(unlockedStages[st.id]);
            const prevName = idx > 0 ? STAGES[idx - 1].name : '';
            return (
              <button
                key={st.id}
                type="button"
                disabled={!unlocked}
                title={!unlocked && prevName ? `Supera ${prevName} con 85% para desbloquear` : undefined}
                onClick={() => {
                  if (unlocked) onSelectStage?.(st.id);
                }}
                className={`min-h-[42px] px-gutter-md rounded-full font-label text-label-md border transition-colors inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed ${
                  active && unlocked
                    ? 'bg-warning-container text-on-warning-container border-sun-gold font-semibold'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                {!unlocked ? (
                  <Icon name="lock" className="text-base" />
                ) : (
                  <span aria-hidden="true">{st.emoji}</span>
                )}
                <span>{st.name}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
          {CLASSIC_LIBRARY.map((item) => {
            const isActive = item.id === classicStory.id;
            const itemReadCount = item.chapters.filter((_, idx) =>
              readChapters.includes(`classic:${item.id}:${idx}`),
            ).length;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setClassicId(item.id)}
                className={`rounded-xl p-gutter-md border-2 text-left flex flex-col justify-between gap-2 transition-colors ${
                  isActive
                    ? 'bg-light-surface-container-lowest border-light-secondary shadow-sm'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs text-light-tertiary">{item.authorRef}</span>
                  <span className="font-headline text-label-lg text-light-on-surface leading-snug">{item.title}</span>
                  <p className="font-body text-xs text-light-on-surface-variant line-clamp-2">{item.summary}</p>
                </div>
                <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                  {itemReadCount}/{item.chapters.length} cap. leídos
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Lector principal */}
      {!isLibrary && !unlockedStages[stageId] ? (
        <div className="rounded-xl bg-light-surface-container-lowest/95 border-2 border-light-outline-variant p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
          <Icon name="lock" className="text-display-lg text-light-on-surface-variant" />
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Cuento bloqueado
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-lg">
            Para leer el cuento de{' '}
            <strong>{STAGES.find((s) => s.id === stageId)?.name || 'esta etapa'}</strong>, primero
            alcanza al menos <strong>85%</strong> en la etapa anterior.
          </p>
          <div className="flex flex-wrap justify-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                const lastUnlocked = [...STAGES].reverse().find((s) => unlockedStages[s.id]);
                onSelectStage?.(lastUnlocked?.id || 'lobezno');
              }}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-primary text-light-on-primary font-headline text-label-md"
            >
              Ir a mi etapa actual
            </button>
            <button
              type="button"
              onClick={() => setMode('library')}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-secondary text-light-on-secondary font-headline text-label-md"
            >
              Abrir Biblioteca de Kipling y BP
            </button>
          </div>
        </div>
      ) : (
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant overflow-hidden shadow-sm flex flex-col">
        <SafeImage
          src={ASSETS.seeoneeHero}
          alt="Ilustración del cuento de la Selva del Seeonee"
          fallbackIcon="menu_book"
          className="w-full h-44 sm:h-56 object-cover border-b border-light-outline-variant"
        />
        <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-xs text-light-tertiary uppercase tracking-wide">
                {kicker}
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-primary-container">
                {title}
              </h1>
              <p className="font-label text-sm text-light-on-surface-variant tabular-nums">
                {activeChapter.sourceRef} · {minutes} min de lectura · Cap. {safeIdx + 1} de {chapters.length}
              </p>
            </div>
            <div className="flex flex-wrap gap-gutter-xs">
              <button
                type="button"
                onClick={handleReadChapter}
                className="min-h-[46px] px-gutter-lg rounded-full bg-light-tertiary text-light-on-tertiary font-headline text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
              >
                <Icon name="volume_up" className="text-lg" />
                <span>Leer capítulo</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleReadChapter(chapterKey)}
                className={`min-h-[46px] px-gutter-md rounded-full font-headline text-label-md border inline-flex items-center gap-1 whitespace-nowrap ${
                  isChapterRead
                    ? 'bg-success-container text-on-success-container border-success'
                    : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                <Icon name={isChapterRead ? 'check_circle' : 'radio_button_unchecked'} filled={isChapterRead} className="text-lg" />
                <span>{isChapterRead ? 'Leído' : 'Marcar leído'}</span>
              </button>
            </div>
          </div>

          {/* Selector rápido de capítulos */}
          <div className="flex flex-wrap gap-gutter-xs">
            {chapters.map((ch, idx) => {
              const key = isLibrary ? `classic:${classicStory.id}:${idx}` : `stage:${stageId}:${idx}`;
              const done = readChapters.includes(key);
              return (
                <button
                  key={ch.title}
                  type="button"
                  onClick={() => setChapterIdx(idx)}
                  className={`min-h-[40px] px-gutter-md rounded-full font-label text-label-md border inline-flex items-center gap-1 transition-colors ${
                    idx === safeIdx
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : done
                        ? 'bg-success-container/60 text-on-success-container border-success/50'
                        : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {done && <Icon name="check" className="text-sm" />}
                  <span>Cap. {idx + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums whitespace-nowrap">
              Capítulo {safeIdx + 1} de {chapters.length}
            </span>
            <div className="flex-1 h-3 rounded-full bg-light-surface-container overflow-hidden">
              <div className="h-full bg-light-primary rounded-full transition-all duration-200" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <article className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-light-on-primary-container">
              {activeChapter.title}
            </h2>
            {activeChapter.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="font-body text-body-lg text-light-on-surface leading-relaxed"
              >
                {para}
              </p>
            ))}
          </article>

          {isLibrary && classicStory.lesson && (
            <div className="rounded-xl bg-warning-container/60 border border-sun-gold p-gutter-md md:p-gutter-lg flex flex-col gap-1">
              <span className="font-headline text-label-md text-on-warning-container">
                Enseñanza para la Manada
              </span>
              <p className="font-body text-body-md text-on-warning-container">{classicStory.lesson}</p>
            </div>
          )}

          {keywords.length > 0 && (
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Palabras clave de la selva (toca para descubrir su significado):
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {keywords.map((kw) => {
                  const isActive = activeKw?.word === kw.word;
                  return (
                    <button
                      key={kw.word}
                      type="button"
                      onClick={() => setActiveKw(isActive ? null : kw)}
                      className={`min-h-[40px] px-gutter-md rounded-full font-label text-label-md transition-colors ${
                        isActive
                          ? 'bg-light-tertiary text-light-on-tertiary'
                          : 'bg-light-surface-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary'
                      }`}
                    >
                      {kw.word}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeKw && (
            <div className="rounded-lg bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary p-gutter-md flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg">{activeKw.word}</span>
                <p className="font-body text-body-md">{activeKw.def}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveKw(null)}
                className="min-w-[40px] min-h-[40px] rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shrink-0"
                aria-label="Cerrar definición"
              >
                <Icon name="close" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setChapterIdx((i) => Math.max(0, i - 1))}
                className="min-h-[48px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface font-headline text-label-lg disabled:opacity-40"
              >
                Anterior
              </button>
              <button
                type="button"
                disabled={safeIdx === chapters.length - 1}
                onClick={() => setChapterIdx((i) => Math.min(chapters.length - 1, i + 1))}
                className="min-h-[48px] px-gutter-lg rounded-full bg-light-secondary text-light-on-secondary font-headline text-label-lg disabled:opacity-40"
              >
                Siguiente capítulo
              </button>
            </div>
            {!isLibrary && (
              <button
                type="button"
                onClick={() => onStartQuiz(stageId)}
                className="min-h-[52px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm"
              >
                Ir a las preguntas
              </button>
            )}
          </div>
        </div>
      </div>
      )}
    </section>
  );
}
