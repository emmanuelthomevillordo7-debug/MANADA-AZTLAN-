import { useEffect, useMemo, useState } from 'react';
import { STAGES } from '../data/scoutData';
import type { QuestionFormat, QuizSession } from '../types/scout';
import { speakText } from '../utils/speech';
import { shuffleArray } from '../utils/storage';
import { Icon } from './Icon';

interface QuizViewProps {
  session: QuizSession;
  voiceEnabled: boolean;
  timerEnabled: boolean;
  onToggleVoice: () => void;
  onTogglePause: () => void;
  onOpenQuickStory: () => void;
  onUseHint: () => void;
  onUse5050: () => void;
  onAnswerChoice: (index: number) => void;
  onAnswerPhysical: () => void;
  onOrderPick: (step: string) => void;
  onOrderReset: () => void;
  onMatchSelectLeft: (left: string) => void;
  onMatchSelectRight: (right: string) => void;
  onSkip: () => void;
  onNext: () => void;
}

const FORMAT_LABELS: Record<QuestionFormat, string> = {
  multiple: 'Opción múltiple',
  boolean: 'Verdadero / Falso',
  situation: '¿Qué harías tú?',
  physical: 'Reto sin pantalla',
  order: 'Ordenación',
  match: 'Emparejamiento',
};

export function QuizView({
  session,
  voiceEnabled,
  timerEnabled,
  onToggleVoice,
  onTogglePause,
  onOpenQuickStory,
  onUseHint,
  onUse5050,
  onAnswerChoice,
  onAnswerPhysical,
  onOrderPick,
  onOrderReset,
  onMatchSelectLeft,
  onMatchSelectRight,
  onSkip,
  onNext,
}: QuizViewProps) {
  const q = session.questions[session.index];
  const isProjector = session.mode === 'projector';
  const [secondsLeft, setSecondsLeft] = useState(30);

  const stageInfo = STAGES.find((s) => s.id === q?.stage);
  const rightOptionsShuffled = useMemo(() => {
    if (!q || q.format !== 'match' || !q.pairs) return [];
    return shuffleArray(q.pairs.map((p) => p.right));
  }, [q]);

  const displayOptions =
    session.shuffledOptions && session.shuffledOptions.length > 0
      ? session.shuffledOptions
      : q?.options || [];

  const correctOptionText =
    q?.correctText ??
    (q?.options && typeof q.answer === 'number' ? q.options[q.answer] : '');

  // Optional gentle 30 s timer (no alarm, no penalty)
  useEffect(() => {
    setSecondsLeft(30);
  }, [session.index, timerEnabled]);

  useEffect(() => {
    if (!timerEnabled || session.paused || session.answeredCurrent || !q) return;
    if (secondsLeft <= 0) return;
    const id = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [timerEnabled, session.paused, session.answeredCurrent, secondsLeft, q]);

  // Keyboard shortcuts for Projector mode (and helpful globally)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (!q || session.paused) return;
      const key = e.key.toLowerCase();

      if (key === 'enter' || key === 'arrowright') {
        if (session.answeredCurrent) {
          e.preventDefault();
          onNext();
        }
        return;
      }
      if (key === 'p') {
        e.preventDefault();
        onUseHint();
        return;
      }
      if (key === 's') {
        e.preventDefault();
        onSkip();
        return;
      }

      if (
        !session.answeredCurrent &&
        (q.format === 'multiple' || q.format === 'boolean' || q.format === 'situation') &&
        displayOptions.length > 0
      ) {
        const idxMap: Record<string, number> = { '1': 0, a: 0, '2': 1, b: 1, '3': 2, c: 2, '4': 3, d: 3 };
        const idx = idxMap[key];
        if (idx !== undefined && idx < displayOptions.length && !session.eliminatedOptions.includes(idx)) {
          e.preventDefault();
          onAnswerChoice(idx);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [q, displayOptions.length, session.paused, session.answeredCurrent, session.eliminatedOptions, onAnswerChoice, onNext, onSkip, onUseHint]);

  if (!q) return null;

  const progressPct = Math.round(((session.index + 1) / session.questions.length) * 100);
  const activeTeam = session.seisenas[session.currentSeisenaIdx];

  const handleRead = () => {
    const opts = displayOptions.length > 0 ? ` Opciones: ${displayOptions.join(', ')}` : '';
    speakText(`${q.text}.${opts}`, true, true);
  };

  return (
    <section className="flex flex-col gap-gutter-lg">
      {/* Barra de Seisenas */}
      {session.mode === 'seisenas' && activeTeam && (
        <div className="rounded-xl bg-light-surface-container-lowest/95 border-2 border-light-secondary p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="text-headline-md" aria-hidden="true">{activeTeam.emoji}</span>
              <span className="font-headline text-title-lg text-light-on-surface">
                Turno: {activeTeam.name} · Participante {activeTeam.participations + 1}
              </span>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              Participaciones: {session.totalParticipations}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-gutter-sm">
            {session.seisenas.map((team, idx) => (
              <div
                key={team.name}
                className={`rounded-lg border-2 p-gutter-sm text-center ${
                  idx === session.currentSeisenaIdx
                    ? 'border-light-secondary bg-success-container/50 shadow-sm'
                    : 'border-light-outline-variant bg-light-surface-container-low'
                }`}
              >
                <div className="font-label text-sm truncate">
                  {team.emoji} {team.name.replace('Seisena ', '')}
                </div>
                <div className="font-mono text-mono-md tabular-nums text-light-on-surface">{team.score} pts</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Barra Superior de Juego */}
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-md shadow-sm flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md flex-1 min-w-[200px]">
          <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums whitespace-nowrap">
            Pregunta {session.index + 1} de {session.questions.length}
          </span>
          <div className="flex-1 h-4 rounded-full bg-light-surface-container overflow-hidden">
            <div
              className="h-full bg-light-primary rounded-full transition-transform duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          {/* 3 corazones de ánimo */}
          <div
            className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant inline-flex items-center gap-1"
            title="Corazones de ánimo: te dan otra oportunidad suave sin castigo"
            aria-label={`${session.heartsLeft} corazones de ánimo disponibles`}
          >
            {[0, 1, 2].map((i) => (
              <Icon
                key={i}
                name="favorite"
                filled={i < session.heartsLeft}
                className={`text-lg ${i < session.heartsLeft ? 'text-light-secondary' : 'text-light-outline-variant'}`}
              />
            ))}
          </div>

          {session.streak > 1 && (
            <span className="px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-mono text-sm tabular-nums whitespace-nowrap">
              🔥 Racha {session.streak}
            </span>
          )}

          {timerEnabled && !session.answeredCurrent && (
            <span
              className={`px-gutter-md py-gutter-xs rounded-full border font-mono text-sm tabular-nums whitespace-nowrap ${
                secondsLeft === 0
                  ? 'bg-light-tertiary-container text-light-on-tertiary-container border-light-tertiary'
                  : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
              }`}
            >
              ⏱ {secondsLeft}s
            </span>
          )}

          <div className="px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-mono text-mono-md tabular-nums whitespace-nowrap">
            ⭐ {session.score} pts
          </div>

          <button
            type="button"
            onClick={onOpenQuickStory}
            className="min-h-[48px] px-gutter-md inline-flex items-center gap-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container hover:opacity-90 font-label text-label-md whitespace-nowrap"
          >
            <span aria-hidden="true">📖</span>
            <span>Ver cuento</span>
          </button>

          <button
            type="button"
            onClick={onToggleVoice}
            className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high"
            aria-label={voiceEnabled ? 'Desactivar voz' : 'Activar voz'}
          >
            <Icon name={voiceEnabled ? 'volume_up' : 'volume_off'} />
          </button>

          <button
            type="button"
            onClick={onTogglePause}
            className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
            aria-label={session.paused ? 'Continuar juego' : 'Pausar juego'}
          >
            <Icon name={session.paused ? 'play_arrow' : 'pause'} />
          </button>
        </div>
      </div>

      {/* Pausa */}
      {session.paused ? (
        <div className="rounded-xl bg-light-surface-container-lowest border-2 border-light-primary p-gutter-xl text-center flex flex-col items-center gap-gutter-md shadow-sm">
          <Icon name="pause_circle" className="text-display-lg text-light-on-primary-container" />
          <h2 className="font-headline text-headline-md text-light-on-surface">Juego en pausa</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Tómate un respiro en la selva cuando lo necesites.
          </p>
          <button
            type="button"
            onClick={onTogglePause}
            className="min-h-[52px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg"
          >
            Continuar
          </button>
        </div>
      ) : (
        /* Tarjeta de Pregunta */
        <article className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface font-label text-label-md">
                {stageInfo ? `${stageInfo.emoji} ${stageInfo.name}` : q.stage}
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md">
                {q.topic}
              </span>
              {q.revisar && (
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-xs">
                  Por revisar con Akela
                </span>
              )}
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {FORMAT_LABELS[q.format] || q.format}
            </span>
          </div>

          <h2
            className={`font-headline text-light-on-surface text-balance ${
              isProjector ? 'text-headline-lg md:text-display-lg-mobile' : 'text-headline-md'
            }`}
          >
            {q.text}
          </h2>

          {timerEnabled && !session.answeredCurrent && secondsLeft === 0 && (
            <div className="rounded-lg bg-light-tertiary-container text-light-on-tertiary-container px-gutter-md py-gutter-sm font-body text-sm">
              Sin prisa: tómate tu tiempo para elegir o usa una pista.
            </div>
          )}

          {session.hintShown && (
            <div className="rounded-lg bg-warning-container text-on-warning-container p-gutter-md flex items-start gap-gutter-sm">
              <Icon name="lightbulb" className="shrink-0 mt-0.5" />
              <p className="font-body text-body-md">{q.hint}</p>
            </div>
          )}

          {session.retryMessage && !session.answeredCurrent && (
            <div className="rounded-lg bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary p-gutter-md flex items-center gap-gutter-sm animate-nudge">
              <Icon name="favorite" filled className="shrink-0 text-light-secondary" />
              <p className="font-body text-body-md">{session.retryMessage}</p>
            </div>
          )}

          {/* Área interactiva según formato */}
          <div className="flex flex-col gap-gutter-md">
            {(q.format === 'multiple' || q.format === 'boolean' || q.format === 'situation') &&
              displayOptions.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  {displayOptions.map((opt, idx) => {
                    const eliminated = session.eliminatedOptions.includes(idx);
                    const isCorrectOpt = opt === correctOptionText;
                    const letter = String.fromCharCode(65 + idx);
                    let cls =
                      'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary text-light-on-surface';
                    if (session.answeredCurrent) {
                      if (isCorrectOpt) {
                        cls = 'bg-success-container border-success text-on-success-container animate-win';
                      } else {
                        cls = 'bg-light-surface-container-low border-light-outline-variant opacity-60 text-light-on-surface-variant';
                      }
                    } else if (eliminated) {
                      cls = 'bg-light-surface-container border-light-outline-variant opacity-35 line-through cursor-not-allowed';
                    }

                    return (
                      <button
                        key={`${idx}-${opt}`}
                        type="button"
                        disabled={session.answeredCurrent || eliminated}
                        onClick={() => onAnswerChoice(idx)}
                        className={`min-h-[64px] rounded-xl border-2 p-gutter-md text-left flex items-center gap-gutter-md transition-colors duration-150 ${cls}`}
                      >
                        <span className="w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant inline-flex items-center justify-center font-mono text-sm shrink-0">
                          {letter}
                        </span>
                        <span className={`font-body ${isProjector ? 'text-headline-md' : 'text-body-lg'}`}>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

            {q.format === 'physical' && (
              <div className="rounded-xl bg-warning-container/60 border-2 border-sun-gold p-gutter-lg flex flex-col items-start gap-gutter-md">
                <p className="font-body text-body-lg text-on-warning-container">
                  Haz este pequeño reto con alegría y luego toca el botón para sumar tus puntos.
                </p>
                <button
                  type="button"
                  disabled={session.answeredCurrent}
                  onClick={onAnswerPhysical}
                  className="min-h-[52px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm disabled:opacity-60"
                >
                  {session.answeredCurrent ? 'Reto completado' : '¡Ya lo hice!'}
                </button>
              </div>
            )}

            {q.format === 'order' && q.steps && (
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Toca los pasos en orden correcto ({session.orderSelection.length}/{q.steps.length}):
                  </span>
                  {!session.answeredCurrent && session.orderSelection.length > 0 && (
                    <button
                      type="button"
                      onClick={onOrderReset}
                      className="font-label text-label-md text-light-tertiary hover:underline"
                    >
                      Volver a ordenar
                    </button>
                  )}
                </div>

                {session.orderSelection.length > 0 && (
                  <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                    {session.orderSelection.map((step, i) => (
                      <div key={step} className="font-body text-body-md flex items-center gap-gutter-sm">
                        <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-mono text-sm inline-flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
                  {session.orderShuffled.map((step) => {
                    const picked = session.orderSelection.includes(step);
                    return (
                      <button
                        key={step}
                        type="button"
                        disabled={picked || session.answeredCurrent}
                        onClick={() => onOrderPick(step)}
                        className={`min-h-[56px] rounded-lg border-2 p-gutter-md text-left font-body text-body-md transition-colors ${
                          picked
                            ? 'bg-success-container/40 border-success opacity-60 cursor-default'
                            : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        {step}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {q.format === 'match' && q.pairs && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant">1. Elige a la izquierda:</span>
                  {q.pairs.map((p) => {
                    const matched = session.matchedPairs.includes(p.left);
                    const selected = session.matchLeftSelected === p.left;
                    return (
                      <button
                        key={p.left}
                        type="button"
                        disabled={matched || session.answeredCurrent}
                        onClick={() => onMatchSelectLeft(p.left)}
                        className={`min-h-[56px] rounded-lg border-2 p-gutter-md text-left font-headline text-label-lg transition-colors ${
                          matched
                            ? 'bg-success-container border-success text-on-success-container'
                            : selected
                            ? 'bg-warning-container border-light-primary text-on-warning-container'
                            : 'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        {p.left}
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant">2. Empareja a la derecha:</span>
                  {rightOptionsShuffled.map((rightVal) => {
                    const pairObj = q.pairs!.find((p) => p.right === rightVal);
                    const matched = Boolean(pairObj && session.matchedPairs.includes(pairObj.left));
                    return (
                      <button
                        key={rightVal}
                        type="button"
                        disabled={matched || session.answeredCurrent || !session.matchLeftSelected}
                        onClick={() => onMatchSelectRight(rightVal)}
                        className={`min-h-[56px] rounded-lg border-2 p-gutter-md text-left font-body text-body-md transition-colors ${
                          matched
                            ? 'bg-success-container border-success text-on-success-container'
                            : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-tertiary disabled:opacity-65'
                        }`}
                      >
                        {rightVal}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Retroalimentación positiva (Verde o Azul suave, nunca roja) */}
          {session.answeredCurrent && (
            <div
              className={`rounded-lg p-gutter-lg flex flex-col gap-gutter-sm border ${
                session.lastCorrect
                  ? 'bg-success-container text-on-success-container border-success animate-win'
                  : 'bg-light-tertiary-container text-light-on-tertiary-container border-light-tertiary animate-nudge'
              }`}
            >
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <Icon
                  name={session.lastCorrect ? 'check_circle' : 'info'}
                  filled
                  className="text-headline-md"
                />
                <h3 className="font-headline text-title-lg">
                  {session.lastCorrect
                    ? `¡Buena Caza! (+10 pts${session.lastBonus > 0 ? ` +${session.lastBonus} bono sin pista` : ''})`
                    : '¡Buen intento! Aprendamos juntos'}
                </h3>
              </div>
              <p className="font-body text-body-md">{q.explanation}</p>
            </div>
          )}

          {/* Barra Inferior de Ayudas */}
          <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                disabled={session.hintsLeft <= 0 || session.hintShown || session.answeredCurrent}
                onClick={onUseHint}
                className="min-h-[48px] px-gutter-md inline-flex items-center gap-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary font-headline text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-150 disabled:opacity-40 whitespace-nowrap"
              >
                <span aria-hidden="true">💡</span>
                <span>Pista ({session.hintsLeft})</span>
              </button>
              <button
                type="button"
                disabled={
                  session.fiftyLeft <= 0 ||
                  session.answeredCurrent ||
                  displayOptions.length < 4
                }
                onClick={onUse5050}
                className="min-h-[48px] px-gutter-md inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-headline text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-transform duration-150 disabled:opacity-40 whitespace-nowrap"
              >
                <Icon name="filter_2" />
                <span>50/50 ({session.fiftyLeft})</span>
              </button>
              <button
                type="button"
                onClick={handleRead}
                className="min-h-[48px] px-gutter-md inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-headline text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-transform duration-150 whitespace-nowrap"
              >
                <span aria-hidden="true">🔊</span>
                <span>Leer</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={onSkip}
                className="min-h-[48px] px-gutter-md inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high font-headline text-label-lg whitespace-nowrap"
                title="Saltar sin penalización"
              >
                <Icon name="skip_next" />
                <span>Saltar</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="min-h-[48px] px-gutter-lg inline-flex items-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-headline text-label-lg whitespace-nowrap"
              >
                <span>{session.index + 1 === session.questions.length ? 'Ver resultado' : 'Siguiente'}</span>
                <Icon name="arrow_forward" />
              </button>
            </div>
          </div>

          {isProjector && (
            <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-center gap-gutter-md text-light-on-surface-variant font-label text-label-md">
              <span>Atajos: <strong>1-4 / A-D</strong> Elegir</span>
              <span>·</span>
              <span><strong>Enter / →</strong> Siguiente</span>
              <span>·</span>
              <span><strong>P</strong> Pista</span>
              <span>·</span>
              <span><strong>S</strong> Saltar</span>
            </div>
          )}
        </article>
      )}
    </section>
  );
}
