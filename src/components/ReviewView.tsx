import { useMemo, useState } from 'react';
import { STAGES } from '../data/scoutData';
import type { QuizQuestion } from '../types/scout';
import { speakText } from '../utils/speech';
import { Icon } from './Icon';

interface ReviewViewProps {
  allQuestions: QuizQuestion[];
}

export function ReviewView({ allQuestions }: ReviewViewProps) {
  const [stageFilter, setStageFilter] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);

  const topics = useMemo(() => {
    return Array.from(new Set(allQuestions.map((q) => q.topic))).sort();
  }, [allQuestions]);

  const filtered = useMemo(() => {
    return allQuestions.filter((q) => {
      if (stageFilter !== 'all' && q.stage !== stageFilter) return false;
      if (topicFilter !== 'all' && q.topic !== topicFilter) return false;
      return true;
    });
  }, [allQuestions, stageFilter, topicFilter]);

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-primary-container">Repaso de la Manada</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Filtra por etapa o tema y escucha cualquier explicación en voz alta ({filtered.length} preguntas).
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="review-filter-stage" className="font-label text-label-md text-light-on-surface-variant">
              Filtrar por etapa
            </label>
            <select
              id="review-filter-stage"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md font-body text-body-md"
            >
              <option value="all">Todas las etapas</option>
              {STAGES.map((st) => (
                <option key={st.id} value={st.id}>{st.name}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="review-filter-topic" className="font-label text-label-md text-light-on-surface-variant">
              Filtrar por tema
            </label>
            <select
              id="review-filter-topic"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md font-body text-body-md"
            >
              <option value="all">Todos los temas</option>
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        {filtered.map((q) => {
          const isOpen = openId === q.id;
          const stageName = STAGES.find((s) => s.id === q.stage)?.name || q.stage;
          const correctText =
            q.correctText ??
            (q.options && typeof q.answer === 'number' ? q.options[q.answer] : null);
          return (
            <div
              key={q.id}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : q.id)}
                className="w-full p-gutter-md text-left flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low transition-colors"
              >
                <div className="min-w-0 flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    <span className="font-label text-sm text-light-on-surface-variant">
                      {stageName} · {q.topic}
                    </span>
                    {q.revisar && (
                      <span className="px-gutter-sm py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-xs">
                        Por revisar con Akela
                      </span>
                    )}
                  </div>
                  <span className="font-headline text-label-lg text-light-on-surface">{q.text}</span>
                </div>
                <Icon name={isOpen ? 'expand_less' : 'expand_more'} className="shrink-0 text-light-on-surface-variant" />
              </button>
              {isOpen && (
                <div className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm">
                  {correctText && (
                    <p className="font-label text-label-md text-success">
                      Respuesta clave: {correctText}
                    </p>
                  )}
                  <p className="font-body text-body-md text-light-on-surface">{q.explanation}</p>
                  <button
                    type="button"
                    onClick={() => speakText(`${q.text}. ${correctText ? `Respuesta: ${correctText}. ` : ''}${q.explanation}`, true, true)}
                    className="self-start min-h-[40px] px-gutter-md rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md inline-flex items-center gap-gutter-xs"
                  >
                    <Icon name="volume_up" className="text-lg" />
                    <span>Escuchar</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
