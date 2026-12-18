import { useState } from 'react';
import { ASSETS, BIOGRAPHIES, STAGES, VALUES_BADGES } from '../data/scoutData';
import type { AppState, BioId, QuizQuestion } from '../types/scout';
import { buildProgressTextReport, computeRealProgress } from '../utils/progress';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface AlbumViewProps {
  state: AppState;
  allQuestions: QuizQuestion[];
  onPracticeMissed: () => void;
  onOpenGuiaModal: () => void;
}

export function AlbumView({ state, allQuestions, onPracticeMissed, onOpenGuiaModal }: AlbumViewProps) {
  const [copyFeedback, setCopyFeedback] = useState<'idle' | 'copied' | 'error'>('idle');
  const missedQuestions = allQuestions.filter((q) => state.missedIds.includes(q.id));
  const snap = computeRealProgress(state);

  const handleCopyReport = async () => {
    try {
      const report = buildProgressTextReport(state, snap);
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(report);
      } else {
        const ta = document.createElement('textarea');
        ta.value = report;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopyFeedback('copied');
      window.setTimeout(() => setCopyFeedback('idle'), 2600);
    } catch {
      setCopyFeedback('error');
      window.setTimeout(() => setCopyFeedback('idle'), 2600);
    }
  };

  const handleDownloadJson = () => {
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        summary: snap,
        data: state,
      },
      null,
      2,
    );
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'avance-lobato.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="flex flex-col gap-gutter-xl">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg shadow-sm flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <SafeImage
            src={ASSETS.wolfEmblem}
            alt="Emblema de la Manada"
            fallbackIcon="pets"
            className="w-16 h-16 rounded-full object-cover border-2 border-sun-gold shrink-0"
          />
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-primary-container">Mi Álbum de la Selva</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Tus 6 Insignias de Valores, el progreso de tus 4 etapas y los 3 apartados especiales.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenGuiaModal}
          className="min-h-[46px] px-gutter-lg rounded-full bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary/40 font-headline text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
        >
          <Icon name="menu_book" className="text-lg" />
          <span>Guía de Adelanto</span>
        </button>
      </div>

      {/* Avance Real en Vivo */}
      <div className="rounded-xl bg-light-surface-container-lowest/95 border-2 border-light-primary p-gutter-lg shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs flex-1 min-w-[240px]">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-primary-container">
                Avance Real en Vivo
              </h2>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-sm whitespace-nowrap">
                {snap.currentStage.label}
              </span>
            </div>
            <p className="font-body text-sm text-light-on-surface-variant">
              Calculado únicamente con lo que avanzas y guardas en este dispositivo.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handleCopyReport}
              className="min-h-[44px] px-gutter-md rounded-full bg-light-primary text-light-on-primary font-headline text-label-md inline-flex items-center gap-gutter-xs hover:bg-light-primary-container whitespace-nowrap"
            >
              <Icon name={copyFeedback === 'copied' ? 'check' : 'content_copy'} className="text-lg" />
              <span>
                {copyFeedback === 'copied'
                  ? '¡Resumen copiado!'
                  : copyFeedback === 'error'
                    ? 'No se pudo copiar'
                    : 'Copiar resumen'}
              </span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="min-h-[44px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-light-surface-container-high whitespace-nowrap"
            >
              <Icon name="download" className="text-lg" />
              <span>Descargar JSON</span>
            </button>
          </div>
        </div>

        {/* Barra general */}
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-label-lg text-light-on-surface">
              Avance general (Cuadro + Quiz + Especialidades + Lectura)
            </span>
            <span className="font-mono text-title-lg text-light-on-primary-container tabular-nums">
              {snap.overallPct}%
            </span>
          </div>
          <div className="h-4 rounded-full bg-light-surface-container overflow-hidden border border-light-outline-variant">
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                snap.overallPct >= 85 ? 'bg-success' : 'bg-light-primary'
              }`}
              style={{ width: `${snap.overallPct}%` }}
            />
          </div>
        </div>

        {/* Métricas reales */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md items-stretch">
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Cuadro de Adelanto</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              {snap.cuadro.done}/{snap.cuadro.total}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
              {snap.cuadro.pct}% completado
            </span>
          </div>

          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Etapas del Quiz (85%)</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              {snap.quiz.stagesPassed85}/4
            </span>
            <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
              Promedio: {snap.quiz.stagesAvgPct}%
            </span>
          </div>

          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Puntos positivos</span>
            <span className="font-mono text-headline-md text-on-warning-container tabular-nums">
              {snap.extras.totalPoints}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant">pts acumulados</span>
          </div>

          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Insignias de Valores</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              {snap.values.unlocked}/{snap.values.total}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
              {snap.values.pct}% obtenidas
            </span>
          </div>

          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Especialidades Mowgli</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              {snap.mowgli.lista}/{snap.mowgli.total}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
              {snap.mowgli.curso} en curso
            </span>
          </div>

          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Lectura de cuentos</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              {snap.reading.readTotal}/{snap.reading.totalChapters}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
              {snap.reading.pct}% leídos
            </span>
          </div>

          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Retos extra</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              {snap.extras.extraQuestions}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant">agregados en Dirigentes</span>
          </div>

          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-1">
            <span className="font-label text-xs text-light-on-surface-variant">Retos por repasar</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              {snap.extras.missedCount}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
              {snap.extras.reflectionsCount} reflexión(es)
            </span>
          </div>
        </div>

        {/* Desglose por bloque del Cuadro */}
        <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
          <h3 className="font-headline text-label-lg text-light-on-surface">
            Desglose del Cuadro de Adelanto ({snap.cuadro.done}/{snap.cuadro.total})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
            {snap.cuadro.groups.map((g) => (
              <div
                key={g.id}
                className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-label text-xs text-light-on-surface truncate">{g.label}</span>
                  <span className="font-mono text-xs text-light-on-primary-container tabular-nums shrink-0">
                    {g.done}/{g.total}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full ${g.pct === 100 ? 'bg-success' : 'bg-light-primary'}`}
                    style={{ width: `${g.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6 Insignias de Valores */}
      <div className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">6 Insignias de Valores</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md items-stretch">
          {VALUES_BADGES.map((badge) => {
            const unlocked = state.unlockedValues.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border-2 p-gutter-md text-center flex flex-col items-center justify-between gap-gutter-xs ${
                  unlocked
                    ? 'bg-light-surface-container-lowest border-sun-gold shadow-sm'
                    : 'bg-light-surface-container-low border-light-outline-variant opacity-65'
                }`}
              >
                <span className="text-display-lg-mobile" aria-hidden="true">{badge.emoji}</span>
                <span className="font-headline text-label-lg text-light-on-surface">{badge.name}</span>
                <span className="font-body text-sm text-light-on-surface-variant">{badge.desc}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progreso por Etapa y Especiales */}
      <div className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Progreso por Etapa y Apartados Especiales (Meta: 85%)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {STAGES.map((st) => {
            const pct = state.stageProgress[st.id] || 0;
            return (
              <div
                key={st.id}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-headline text-title-lg">{st.emoji} {st.name}</span>
                  <span className="font-mono text-mono-md tabular-nums text-light-on-primary-container">{pct}%</span>
                </div>
                <div className="h-3 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full ${pct >= 85 ? 'bg-success' : 'bg-light-primary'}`}
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
                <span className="font-label text-sm text-light-on-surface-variant">{st.badge}</span>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {(['baden-powell', 'hermano-francisco', 'historia-scout'] as BioId[]).map((bioId) => {
            const bio = BIOGRAPHIES[bioId];
            const pct = state.specialsProgress[bioId] || 0;
            return (
              <div
                key={bioId}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span className="font-headline text-title-lg truncate">{bio.emoji} {bio.title}</span>
                  <span className="font-mono text-mono-md tabular-nums text-light-tertiary shrink-0">{pct}%</span>
                </div>
                <div className="h-3 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full ${pct >= 85 ? 'bg-success' : 'bg-light-tertiary'}`}
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reflexiones recientes */}
      {state.reflections.length > 0 && (
        <div className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">Mis reflexiones</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {state.reflections.slice(0, 6).map((ref, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
              >
                <p className="font-body text-body-md text-light-on-surface">&ldquo;{ref.text}&rdquo;</p>
                <span className="font-mono text-sm text-light-on-surface-variant tabular-nums">{ref.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Retos por repasar */}
      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">Mis retos por repasar</h2>
          {missedQuestions.length > 0 && (
            <button
              type="button"
              onClick={onPracticeMissed}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg inline-flex items-center gap-gutter-xs shadow-sm"
            >
              <Icon name="replay" />
              <span>Practicar mis retos</span>
            </button>
          )}
        </div>

        {missedQuestions.length === 0 ? (
          <div className="rounded-xl bg-success-container/50 border border-success p-gutter-lg font-body text-body-md text-on-success-container">
            ¡No tienes retos pendientes por repasar! ¡Siempre lo Mejor!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {missedQuestions.map((q) => (
              <div
                key={q.id}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-sm text-light-on-surface-variant">{q.topic}</span>
                <p className="font-headline text-label-lg text-light-on-surface">{q.text}</p>
                <p className="font-body text-sm text-light-on-surface-variant">{q.explanation}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
