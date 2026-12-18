import { useState } from 'react';
import { GOOD_DEEDS } from '../data/scoutData';
import type { QuizSession } from '../types/scout';
import { Icon } from './Icon';

interface SummaryViewProps {
  session: QuizSession;
  onSaveReflection: (text: string) => void;
  onRetry: () => void;
  onGoReview: () => void;
  onGoHome: () => void;
}

export function SummaryView({
  session,
  onSaveReflection,
  onRetry,
  onGoReview,
  onGoHome,
}: SummaryViewProps) {
  const [reflection, setReflection] = useState('');
  const [saved, setSaved] = useState(false);

  const total = session.questions.length || 1;
  const pct = Math.round((session.correctCount / total) * 100);
  const passed = pct >= 85;
  const stageSet = new Set(session.questions.map((q) => q.stage));
  const isSingleStage = !session.specialId && stageSet.size === 1;
  const onlyStage = isSingleStage ? session.questions[0]?.stage : null;
  const deed = GOOD_DEEDS[session.correctCount % GOOD_DEEDS.length];

  const handleSave = () => {
    const clean = reflection.trim();
    if (!clean) return;
    onSaveReflection(clean);
    setSaved(true);
    setReflection('');
  };

  return (
    <section className="flex flex-col gap-gutter-lg max-w-3xl mx-auto">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg text-center">
        <div className="text-display-lg" aria-hidden="true">🐺⭐🌴</div>
        <h1 className="font-headline text-headline-lg text-light-on-primary-container">
          {passed ? '¡Buena Caza! ¡Siempre lo Mejor!' : '¡Gran esfuerzo en la Selva!'}
        </h1>
        <p className="font-body text-body-lg text-light-on-surface tabular-nums">
          Lograste <strong>{pct}%</strong> de aciertos ({session.correctCount}/{total}) y sumaste{' '}
          <strong>+{session.score} puntos</strong> positivos
          {session.maxStreak > 1 ? ` · Mejor racha: ${session.maxStreak} seguidas` : ''}.
        </p>

        <div
          className={`rounded-lg p-gutter-md border flex flex-col gap-gutter-xs ${
            passed
              ? 'bg-success-container text-on-success-container border-success'
              : 'bg-warning-container text-on-warning-container border-sun-gold'
          }`}
        >
          <span className="font-headline text-title-lg">
            {passed
              ? isSingleStage
                ? onlyStage === 'estrella2'
                  ? '¡Completaste la Segunda Estrella con 85% o más!'
                  : '¡Alcanzaste el 85% para avanzar!'
                : '¡Excelente ronda con 85% o más!'
              : isSingleStage
                ? 'Meta: 85% para desbloquear la siguiente etapa'
                : 'Meta: 85% en cada etapa individual para avanzar'}
          </span>
          <span className="font-body text-body-md">
            {passed
              ? isSingleStage
                ? 'Tu progreso quedó guardado en tu Álbum de la Selva.'
                : 'Para desbloquear la siguiente etapa, supera el 85% jugando la etapa directamente desde el Mapa.'
              : 'Repasa las preguntas que te costaron un poco y vuelve a intentarlo cuando quieras.'}
          </span>
        </div>

        {session.mode === 'seisenas' && session.seisenas.length > 0 && (
          <div className="rounded-lg bg-light-surface-container-low p-gutter-md text-left flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-on-surface">Marcador de Seisenas</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
              {[...session.seisenas]
                .sort((a, b) => b.score - a.score)
                .map((team) => (
                  <div
                    key={team.name}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm text-center"
                  >
                    <div className="font-label text-label-md">{team.emoji} {team.name}</div>
                    <div className="font-mono text-mono-md tabular-nums text-light-on-primary-container">
                      {team.score} pts
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div className="rounded-lg bg-light-tertiary-container text-light-on-tertiary-container p-gutter-lg text-left flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <Icon name="volunteer_activism" />
            <h2 className="font-headline text-title-lg">Buena Acción del día</h2>
          </div>
          <p className="font-body text-body-md">{deed}</p>
        </div>

        <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md text-left flex flex-col gap-gutter-sm">
          <label htmlFor="input-reflection" className="font-headline text-label-lg text-light-on-surface">
            ¿Qué aprendí hoy?
          </label>
          <div className="flex flex-col sm:flex-row gap-gutter-sm">
            <input
              id="input-reflection"
              type="text"
              maxLength={100}
              value={reflection}
              onChange={(e) => {
                setReflection(e.target.value);
                setSaved(false);
              }}
              placeholder="Escribe una frase corta de lo que aprendiste..."
              className="flex-1 min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md"
            />
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg"
            >
              Guardar
            </button>
          </div>
          {saved && (
            <p className="font-label text-label-md text-success">
              ¡Guardado en tu Álbum de la Selva!
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[52px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm"
          >
            Reintentar
          </button>
          <button
            type="button"
            onClick={onGoReview}
            className="min-h-[52px] px-gutter-xl rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-headline text-label-lg"
          >
            Repasar
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="min-h-[52px] px-gutter-lg rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-headline text-label-lg"
          >
            Inicio
          </button>
        </div>
      </div>
    </section>
  );
}
