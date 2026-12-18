import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlbumView } from './components/AlbumView';
import { BiographyView } from './components/BiographyView';
import { CuadroView } from './components/CuadroView';
import { GlossaryView } from './components/GlossaryView';
import { GuiaQuickModal, GuiaView } from './components/GuiaViews';
import { HomeView } from './components/HomeView';
import { Icon } from './components/Icon';
import { EtapasView, ManadaProfileView, MowgliView } from './components/ManadaViews';
import { AkelaModal, LeaderModal, QuickStoryModal, RetoAkelaModal } from './components/Modals';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { QuizView } from './components/QuizView';
import { ReviewView } from './components/ReviewView';
import { SeisenasSetupView } from './components/SeisenasSetupView';
import { StoryView } from './components/StoryView';
import { SummaryView } from './components/SummaryView';
import { EXTRA_PDF_QUESTIONS } from './data/scoutContent';
import { BIO_QUESTIONS, DEFAULT_STATE, QUESTIONS, SEISENA_PRESETS, VALUES_BADGES } from './data/scoutData';
import type {
  AppState,
  AppView,
  BioId,
  LobatoFields,
  QuizMode,
  QuizQuestion,
  QuizSession,
  StageId,
} from './types/scout';
import { speakText, stopSpeech } from './utils/speech';
import {
  computeSequentialUnlocks,
  formatTodayDDMMYYYY,
  loadAppState,
  saveAppState,
  shuffleArray,
} from './utils/storage';

const EMPTY_SESSION: QuizSession = {
  mode: 'individual',
  specialId: null,
  questions: [],
  index: 0,
  score: 0,
  correctCount: 0,
  heartsLeft: 3,
  streak: 0,
  maxStreak: 0,
  hintUsedCurrent: false,
  hintsLeft: 2,
  fiftyLeft: 1,
  shuffledOptions: [],
  eliminatedOptions: [],
  paused: false,
  answeredCurrent: false,
  lastCorrect: null,
  lastBonus: 0,
  retryMessage: null,
  hintShown: false,
  orderShuffled: [],
  orderSelection: [],
  matchLeftSelected: null,
  matchedPairs: [],
  seisenas: [],
  currentSeisenaIdx: 0,
  totalParticipations: 0,
};

function getCorrectOptionText(q: QuizQuestion): string {
  if (typeof q.correctText === 'string' && q.correctText.length > 0) {
    return q.correctText;
  }
  if (q.options && typeof q.answer === 'number' && q.options[q.answer] !== undefined) {
    return q.options[q.answer];
  }
  return '';
}

function prepareQuestionState(q?: QuizQuestion) {
  return {
    shuffledOptions: q?.options ? shuffleArray(q.options) : [],
    eliminatedOptions: [] as number[],
    answeredCurrent: false,
    lastCorrect: null as boolean | null,
    lastBonus: 0,
    retryMessage: null as string | null,
    hintUsedCurrent: false,
    hintShown: false,
    orderShuffled: q?.format === 'order' && q.steps ? shuffleArray(q.steps) : [],
    orderSelection: [] as string[],
    matchLeftSelected: null as string | null,
    matchedPairs: [] as string[],
  };
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [view, setView] = useState<AppView>('home');
  const [storyStage, setStoryStage] = useState<StageId>('lobezno');
  const [storyInitialMode, setStoryInitialMode] = useState<'stages' | 'library'>('stages');
  const [bioId, setBioId] = useState<BioId>('baden-powell');
  const [session, setSession] = useState<QuizSession>(EMPTY_SESSION);
  const [lastRoundArgs, setLastRoundArgs] = useState<{
    mode: QuizMode;
    questions: QuizQuestion[];
    specialId?: BioId | null;
  } | null>(null);

  // Modals
  const [quickStoryOpen, setQuickStoryOpen] = useState(false);
  const [guiaModalOpen, setGuiaModalOpen] = useState(false);
  const [akelaOpen, setAkelaOpen] = useState(false);
  const [retoAkelaOpen, setRetoAkelaOpen] = useState(false);
  const [leaderOpen, setLeaderOpen] = useState(false);

  // Long press to open leader panel from brand header
  const pressTimerRef = useRef<number | null>(null);
  const startLongPress = () => {
    pressTimerRef.current = window.setTimeout(() => {
      setLeaderOpen(true);
    }, 1200);
  };
  const cancelLongPress = () => {
    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const allQuestions = useMemo(
    () => [...QUESTIONS, ...EXTRA_PDF_QUESTIONS, ...state.extraQuestions],
    [state.extraQuestions],
  );

  const navigate = useCallback((next: AppView) => {
    stopSpeech();
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const buildPool = useCallback(
    (count: number, stageFilter?: StageId): QuizQuestion[] => {
      let pool = allQuestions.filter((q) => {
        if (stageFilter) return q.stage === stageFilter;
        return Boolean(state.unlockedStages[q.stage] && state.activeStages[q.stage]);
      });
      if (pool.length === 0) {
        pool = allQuestions.filter((q) =>
          stageFilter ? q.stage === stageFilter : Boolean(state.unlockedStages[q.stage]),
        );
      }
      if (pool.length === 0) {
        pool = allQuestions.filter((q) => q.stage === 'lobezno');
      }
      return shuffleArray(pool).slice(0, Math.min(count, pool.length));
    },
    [allQuestions, state.activeStages, state.unlockedStages],
  );

  const launchQuiz = useCallback(
    (mode: QuizMode, questions: QuizQuestion[], specialId: BioId | null = null) => {
      const unlockedFallback = allQuestions.filter((q) => state.unlockedStages[q.stage]);
      const safeQuestions =
        questions.length > 0
          ? questions
          : shuffleArray(unlockedFallback.length > 0 ? unlockedFallback : allQuestions).slice(
              0,
              state.questionsPerRound,
            );
      const firstQ = safeQuestions[0];
      const seisenas =
        mode === 'seisenas'
          ? SEISENA_PRESETS.slice(0, state.seisenaCount).map((p) => ({
              ...p,
              score: 0,
              participations: 0,
            }))
          : [];

      setLastRoundArgs({ mode, questions: safeQuestions, specialId });
      setSession({
        ...EMPTY_SESSION,
        mode,
        specialId,
        questions: safeQuestions,
        seisenas,
        ...prepareQuestionState(firstQ),
      });
      navigate('quiz');

      if (state.voiceEnabled && firstQ) {
        speakText(firstQ.text, true);
      }
    },
    [allQuestions, navigate, state.questionsPerRound, state.seisenaCount, state.unlockedStages, state.voiceEnabled],
  );

  // Atajos de la PWA desde pantalla de inicio (/?play=true y /?album=true)
  const shortcutHandledRef = useRef(false);
  useEffect(() => {
    if (shortcutHandledRef.current) return;
    shortcutHandledRef.current = true;
    const params = new URLSearchParams(window.location.search);
    if (params.get('play') === 'true') {
      window.history.replaceState({}, '', window.location.pathname);
      launchQuiz('individual', buildPool(state.questionsPerRound));
    } else if (params.get('album') === 'true') {
      window.history.replaceState({}, '', window.location.pathname);
      navigate('album');
    }
  }, [buildPool, launchQuiz, navigate, state.questionsPerRound]);

  const recordOutcome = useCallback(
    (q: QuizQuestion, isCorrect: boolean) => {
      if (session.answeredCurrent) return;
      const bonus = isCorrect && !session.hintUsedCurrent ? 5 : 0;
      const points = isCorrect ? 10 + bonus : 0;

      setSession((prev) => {
        if (prev.answeredCurrent) return prev;
        const nextStreak = isCorrect ? prev.streak + 1 : 0;
        const nextMaxStreak = Math.max(prev.maxStreak, nextStreak);
        const updatedSeisenas = prev.seisenas.map((t, idx) =>
          idx === prev.currentSeisenaIdx
            ? { ...t, score: t.score + points, participations: t.participations + 1 }
            : t,
        );
        return {
          ...prev,
          answeredCurrent: true,
          lastCorrect: isCorrect,
          lastBonus: bonus,
          retryMessage: null,
          streak: nextStreak,
          maxStreak: nextMaxStreak,
          score: prev.score + points,
          correctCount: prev.correctCount + (isCorrect ? 1 : 0),
          seisenas: updatedSeisenas,
          totalParticipations:
            prev.mode === 'seisenas' ? prev.totalParticipations + 1 : prev.totalParticipations,
        };
      });

      setState((prev) => {
        const missedSet = new Set(prev.missedIds);
        const topicMistakes = { ...prev.topicMistakes };
        if (isCorrect) {
          missedSet.delete(q.id);
        } else {
          missedSet.add(q.id);
          topicMistakes[q.topic] = (topicMistakes[q.topic] || 0) + 1;
        }
        return {
          ...prev,
          totalPoints: prev.totalPoints + points,
          missedIds: Array.from(missedSet),
          topicMistakes,
        };
      });

      if (state.voiceEnabled) {
        speakText(
          isCorrect ? `¡Buena Caza! ${q.explanation}` : `Buen intento. ${q.explanation}`,
          true,
        );
      }
    },
    [session.answeredCurrent, session.hintUsedCurrent, state.voiceEnabled],
  );

  const handleAnswerChoice = useCallback(
    (optionIdx: number) => {
      const q = session.questions[session.index];
      if (!q || session.answeredCurrent || session.eliminatedOptions.includes(optionIdx)) return;

      const optionsPool =
        session.shuffledOptions.length > 0 ? session.shuffledOptions : q.options || [];
      const picked = optionsPool[optionIdx];
      const correctText = getCorrectOptionText(q);
      const isCorrect = picked === correctText;

      if (isCorrect) {
        recordOutcome(q, true);
        return;
      }

      const remainingCount = optionsPool.length - session.eliminatedOptions.length;
      if (session.heartsLeft > 0 && remainingCount > 2) {
        setSession((prev) => ({
          ...prev,
          heartsLeft: Math.max(0, prev.heartsLeft - 1),
          eliminatedOptions: [...prev.eliminatedOptions, optionIdx],
          retryMessage: '¡Ánimo! Usaste un corazón para intentarlo de nuevo. Quitamos esa opción para ayudarte.',
        }));
        if (state.voiceEnabled) {
          speakText('¡Ánimo! Inténtalo de nuevo, quitamos esa opción.', true);
        }
        return;
      }

      recordOutcome(q, false);
    },
    [
      recordOutcome,
      session.answeredCurrent,
      session.eliminatedOptions,
      session.heartsLeft,
      session.index,
      session.questions,
      session.shuffledOptions,
      state.voiceEnabled,
    ],
  );

  const handleOrderPick = useCallback(
    (step: string) => {
      const q = session.questions[session.index];
      if (!q || !q.steps || session.answeredCurrent) return;
      if (session.orderSelection.includes(step)) return;

      const nextSel = [...session.orderSelection, step];
      setSession((prev) => ({ ...prev, orderSelection: nextSel }));
      if (nextSel.length === q.steps.length) {
        const isCorrect = q.steps.every((s, idx) => s === nextSel[idx]);
        recordOutcome(q, isCorrect);
      }
    },
    [recordOutcome, session.answeredCurrent, session.index, session.orderSelection, session.questions],
  );

  const handleMatchSelectLeft = useCallback((left: string) => {
    setSession((prev) => ({ ...prev, matchLeftSelected: left }));
  }, []);

  const handleMatchSelectRight = useCallback(
    (right: string) => {
      const q = session.questions[session.index];
      if (!q || !q.pairs || !session.matchLeftSelected || session.answeredCurrent) return;
      const pair = q.pairs.find((p) => p.left === session.matchLeftSelected);
      if (pair && pair.right === right) {
        const nextMatched = [...session.matchedPairs, pair.left];
        setSession((prev) => ({
          ...prev,
          matchedPairs: nextMatched,
          matchLeftSelected: null,
        }));
        if (nextMatched.length === q.pairs.length) {
          recordOutcome(q, true);
        }
      } else {
        setSession((prev) => ({ ...prev, matchLeftSelected: null }));
        if (state.voiceEnabled) speakText('Casi, intenta otra pareja.', true);
      }
    },
    [recordOutcome, session.answeredCurrent, session.index, session.matchLeftSelected, session.matchedPairs, session.questions, state.voiceEnabled],
  );

  const finishRound = useCallback(() => {
    const total = session.questions.length || 1;
    const pct = Math.round((session.correctCount / total) * 100);

    setState((prev) => {
      const nextStageProgress = { ...prev.stageProgress };
      const nextSpecialsProgress = { ...prev.specialsProgress };
      const nextValues = new Set(prev.unlockedValues);

      if (session.specialId) {
        nextSpecialsProgress[session.specialId] = Math.max(
          nextSpecialsProgress[session.specialId] || 0,
          pct,
        );
      } else {
        const stageIds = new Set(session.questions.map((q) => q.stage));
        if (session.questions.length > 0 && stageIds.size === 1) {
          const onlyStage = session.questions[0].stage;
          if (prev.unlockedStages[onlyStage]) {
            nextStageProgress[onlyStage] = Math.max(nextStageProgress[onlyStage] || 0, pct);
          }
        }
      }

      const sequentialUnlocked = computeSequentialUnlocks(nextStageProgress);

      if (pct >= 60 && nextValues.size < VALUES_BADGES.length) {
        const nextBadge = VALUES_BADGES.find((b) => !nextValues.has(b.id));
        if (nextBadge) nextValues.add(nextBadge.id);
      }

      return {
        ...prev,
        stageProgress: nextStageProgress,
        specialsProgress: nextSpecialsProgress,
        unlockedStages: sequentialUnlocked,
        unlockedValues: Array.from(nextValues),
      };
    });

    navigate('summary');
  }, [navigate, session.correctCount, session.questions, session.specialId]);

  const handleNextQuestion = useCallback(() => {
    if (session.index + 1 >= session.questions.length) {
      finishRound();
      return;
    }
    const nextIdx = session.index + 1;
    const nextQ = session.questions[nextIdx];
    setSession((prev) => ({
      ...prev,
      index: nextIdx,
      currentSeisenaIdx:
        prev.mode === 'seisenas' && prev.seisenas.length > 0
          ? (prev.currentSeisenaIdx + 1) % prev.seisenas.length
          : 0,
      ...prepareQuestionState(nextQ),
    }));
    if (state.voiceEnabled && nextQ) {
      speakText(nextQ.text, true);
    }
  }, [finishRound, session.index, session.questions, state.voiceEnabled]);

  const handleUseHint = useCallback(() => {
    setSession((prev) => {
      if (prev.hintsLeft <= 0 || prev.hintShown || prev.answeredCurrent) return prev;
      return { ...prev, hintsLeft: prev.hintsLeft - 1, hintShown: true, hintUsedCurrent: true };
    });
  }, []);

  const handleUse5050 = useCallback(() => {
    setSession((prev) => {
      const q = prev.questions[prev.index];
      const optionsPool = prev.shuffledOptions.length > 0 ? prev.shuffledOptions : q?.options || [];
      if (!q || optionsPool.length < 4 || prev.fiftyLeft <= 0 || prev.answeredCurrent) {
        return prev;
      }
      const correctText = getCorrectOptionText(q);
      const wrongIndices = optionsPool
        .map((opt, idx) => ({ opt, idx }))
        .filter(({ opt, idx }) => opt !== correctText && !prev.eliminatedOptions.includes(idx))
        .map(({ idx }) => idx);
      const toEliminate = shuffleArray(wrongIndices).slice(0, 2);
      return {
        ...prev,
        fiftyLeft: prev.fiftyLeft - 1,
        eliminatedOptions: Array.from(new Set([...prev.eliminatedOptions, ...toEliminate])),
      };
    });
  }, []);

  // Cuadro de Adelanto handlers (live synced with Etapas, Home & Manada)
  const handleUpdateField = (key: keyof LobatoFields, val: string) => {
    setState((prev) => ({
      ...prev,
      lobatoFields: { ...prev.lobatoFields, [key]: val },
    }));
  };

  const handleSaveProfile = (nickname: string, fields: LobatoFields) => {
    setState((prev) => ({
      ...prev,
      nickname,
      lobatoFields: { ...prev.lobatoFields, ...fields },
    }));
  };

  const handleToggleReadChapter = (chapterKey: string) => {
    setState((prev) => {
      const exists = prev.readChapters.includes(chapterKey);
      return {
        ...prev,
        readChapters: exists
          ? prev.readChapters.filter((k) => k !== chapterKey)
          : [...prev.readChapters, chapterKey],
      };
    });
  };

  const MOWGLI_TO_CUADRO: Record<string, string> = {
    'mow-1': 'm2',
    'mow-2': 'm3',
    'mow-3': 'm4',
    'mow-4': 'm5',
    'mow-5': 'm6',
    'mow-6': 'm7',
  };
  const CUADRO_TO_MOWGLI: Record<string, string> = {
    m2: 'mow-1',
    m3: 'mow-2',
    m4: 'mow-3',
    m5: 'mow-4',
    m6: 'mow-5',
    m7: 'mow-6',
  };

  const handleToggleCuadroItem = (id: string) => {
    setState((prev) => {
      const today = formatTodayDDMMYYYY();
      let toggledDone = false;
      const cuadroItems = prev.cuadroItems.map((item) => {
        if (item.id !== id) return item;
        toggledDone = !item.done;
        return { ...item, done: toggledDone, date: toggledDone ? today : '' };
      });
      const mowId = CUADRO_TO_MOWGLI[id];
      const aztlanMowgli = mowId
        ? prev.aztlanMowgli.map((m) =>
            m.id === mowId
              ? {
                  ...m,
                  status: (toggledDone ? 'lista' : 'pendiente') as typeof m.status,
                  detail: toggledDone ? `Entregado: ${today}` : m.required ? 'Requerida para Lobo Rampante' : 'Pendiente',
                }
              : m,
          )
        : prev.aztlanMowgli;
      return { ...prev, cuadroItems, aztlanMowgli };
    });
  };

  const handleSetCuadroItemDate = (id: string, date: string) => {
    setState((prev) => {
      const mowId = CUADRO_TO_MOWGLI[id];
      return {
        ...prev,
        cuadroItems: prev.cuadroItems.map((item) =>
          item.id === id ? { ...item, done: true, date } : item,
        ),
        aztlanMowgli: mowId
          ? prev.aztlanMowgli.map((m) =>
              m.id === mowId ? { ...m, status: 'lista', detail: `Entregado: ${date}` } : m,
            )
          : prev.aztlanMowgli,
      };
    });
  };

  const handleCycleMowgli = (id: string) => {
    setState((prev) => {
      const today = formatTodayDDMMYYYY();
      let nextStatus: 'pendiente' | 'curso' | 'lista' = 'pendiente';
      const aztlanMowgli = prev.aztlanMowgli.map((m) => {
        if (m.id !== id) return m;
        if (m.status === 'pendiente') {
          nextStatus = 'curso';
          return { ...m, status: 'curso' as const, detail: 'En curso · En desarrollo' };
        }
        if (m.status === 'curso') {
          nextStatus = 'lista';
          return { ...m, status: 'lista' as const, detail: `Entregado: ${today}` };
        }
        nextStatus = 'pendiente';
        return {
          ...m,
          status: 'pendiente' as const,
          detail: m.required ? 'Requerida para Lobo Rampante' : 'Pendiente',
        };
      });
      const cuadroId = MOWGLI_TO_CUADRO[id];
      const cuadroItems = cuadroId
        ? prev.cuadroItems.map((item) =>
            item.id === cuadroId
              ? {
                  ...item,
                  done: nextStatus === 'lista',
                  date: nextStatus === 'lista' ? today : '',
                }
              : item,
          )
        : prev.cuadroItems;
      return { ...prev, aztlanMowgli, cuadroItems };
    });
  };

  const handleRetoAkelaStart = (opts: { stage: string; topic: string; format: string; count: number }) => {
    const requestedStage =
      opts.stage !== 'all' && state.unlockedStages[opts.stage as StageId]
        ? (opts.stage as StageId)
        : null;

    let pool = allQuestions.filter((q) => {
      if (!state.unlockedStages[q.stage]) return false;
      if (requestedStage) {
        if (q.stage !== requestedStage) return false;
      } else if (!state.activeStages[q.stage]) {
        return false;
      }
      if (opts.topic !== 'all' && q.topic !== opts.topic) return false;
      if (opts.format !== 'all') {
        if (opts.format === 'multiple') {
          if (q.format !== 'multiple' && q.format !== 'situation') return false;
        } else if (q.format !== opts.format) {
          return false;
        }
      }
      return true;
    });
    if (pool.length === 0) {
      pool = allQuestions.filter((q) =>
        requestedStage ? q.stage === requestedStage : Boolean(state.unlockedStages[q.stage]),
      );
    }
    if (pool.length === 0) {
      pool = allQuestions.filter((q) => q.stage === 'lobezno');
    }
    launchQuiz('individual', shuffleArray(pool).slice(0, Math.min(opts.count, pool.length)));
  };

  const currentQ = session.questions[session.index];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-light-surface via-light-surface-variant to-light-surface-container-low text-light-on-surface font-body antialiased">
      {/* Barra superior contextual */}
      <header className="no-print sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant px-gutter-md md:px-gutter-lg py-gutter-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            {view !== 'home' && (
              <button
                type="button"
                onClick={() => navigate('home')}
                className="min-w-[44px] min-h-[44px] px-gutter-md inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high font-headline text-label-md transition-transform duration-150 active:scale-95 whitespace-nowrap shrink-0"
              >
                <Icon name="arrow_back" />
                <span>Inicio</span>
              </button>
            )}
            <div
              onMouseDown={startLongPress}
              onMouseUp={cancelLongPress}
              onMouseLeave={cancelLongPress}
              onTouchStart={startLongPress}
              onTouchEnd={cancelLongPress}
              onClick={() => {
                if (view !== 'home') navigate('home');
              }}
              className="flex items-center gap-gutter-sm select-none cursor-pointer min-w-0"
              title="Mantén presionado 1.2s para Panel de Dirigentes"
            >
              <span className="text-headline-md shrink-0" aria-hidden="true">🐺</span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-lg text-light-on-primary-container leading-tight truncate">
                  {view === 'cuadro' ? 'Cuadro de Adelanto · PUKEENA' : 'Recorrido del Lobato'}
                </span>
                <span className="font-label text-sm text-light-on-surface-variant hidden sm:inline truncate">
                  Selva del Seeonee · Clic largo para Dirigentes
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <PWAInstallButton />
            {state.nickname.trim() && (
              <span className="hidden md:inline px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface font-label text-label-md whitespace-nowrap">
                {state.nickname.trim()}
              </span>
            )}
            <span className="px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-mono text-mono-md tabular-nums whitespace-nowrap">
              ⭐ {state.totalPoints} pts
            </span>
            <button
              type="button"
              onClick={() => {
                setState((prev) => {
                  const next = !prev.voiceEnabled;
                  if (!next) stopSpeech();
                  return { ...prev, voiceEnabled: next };
                });
              }}
              aria-pressed={state.voiceEnabled}
              className={`min-w-[44px] min-h-[44px] px-gutter-md inline-flex items-center gap-gutter-xs rounded-full border font-label text-label-md transition-transform duration-150 active:scale-95 whitespace-nowrap ${
                state.voiceEnabled
                  ? 'bg-light-tertiary text-light-on-tertiary border-light-tertiary'
                  : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
              }`}
            >
              <Icon name={state.voiceEnabled ? 'volume_up' : 'volume_off'} />
              <span className="hidden sm:inline">
                {state.voiceEnabled ? 'Voz: Activa' : 'Voz: Apagada'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 px-gutter-md md:px-gutter-lg py-gutter-lg pb-28">
        <div className={view === 'cuadro' ? 'max-w-7xl mx-auto' : 'max-w-6xl mx-auto'}>
          {view === 'home' && (
            <HomeView
              state={state}
              onSaveNickname={(val) => setState((prev) => ({ ...prev, nickname: val }))}
              onStartIndividual={() => launchQuiz('individual', buildPool(state.questionsPerRound))}
              onStartProjector={() => launchQuiz('projector', buildPool(state.questionsPerRound))}
              onNavigate={navigate}
              onStartStageQuiz={(stageId) => {
                if (!state.unlockedStages[stageId] || !state.activeStages[stageId]) return;
                launchQuiz('individual', buildPool(state.questionsPerRound, stageId));
              }}
              onOpenStory={(stageId) => {
                if (!state.unlockedStages[stageId]) return;
                setStoryStage(stageId);
                setStoryInitialMode('stages');
                navigate('story');
              }}
              onOpenLibrary={() => {
                setStoryInitialMode('library');
                navigate('story');
              }}
              onOpenBiography={(id) => {
                setBioId(id);
                navigate('biography');
              }}
              onOpenGuiaModal={() => setGuiaModalOpen(true)}
              onOpenRetoAkela={() => setRetoAkelaOpen(true)}
              onOpenAkela={() => setAkelaOpen(true)}
              onOpenLeader={() => setLeaderOpen(true)}
            />
          )}

          {view === 'cuadro' && (
            <CuadroView
              items={state.cuadroItems}
              fields={state.lobatoFields}
              onUpdateField={handleUpdateField}
              onToggleItem={handleToggleCuadroItem}
              onSetItemDate={handleSetCuadroItemDate}
              onGoToHome={() => navigate('home')}
            />
          )}

          {view === 'seisenas-setup' && (
            <SeisenasSetupView
              count={state.seisenaCount}
              onChangeCount={(n) => setState((prev) => ({ ...prev, seisenaCount: n }))}
              onCancel={() => navigate('home')}
              onStart={() => launchQuiz('seisenas', buildPool(state.questionsPerRound))}
            />
          )}

          {view === 'quiz' && (
            <QuizView
              session={session}
              voiceEnabled={state.voiceEnabled}
              timerEnabled={state.timerEnabled}
              onToggleVoice={() =>
                setState((prev) => {
                  const next = !prev.voiceEnabled;
                  if (!next) stopSpeech();
                  return { ...prev, voiceEnabled: next };
                })
              }
              onTogglePause={() => setSession((prev) => ({ ...prev, paused: !prev.paused }))}
              onOpenQuickStory={() => setQuickStoryOpen(true)}
              onUseHint={handleUseHint}
              onUse5050={handleUse5050}
              onAnswerChoice={handleAnswerChoice}
              onAnswerPhysical={() => {
                if (currentQ) recordOutcome(currentQ, true);
              }}
              onOrderPick={handleOrderPick}
              onOrderReset={() => setSession((prev) => ({ ...prev, orderSelection: [] }))}
              onMatchSelectLeft={handleMatchSelectLeft}
              onMatchSelectRight={handleMatchSelectRight}
              onSkip={handleNextQuestion}
              onNext={handleNextQuestion}
            />
          )}

          {view === 'summary' && (
            <SummaryView
              session={session}
              onSaveReflection={(text) =>
                setState((prev) => ({
                  ...prev,
                  reflections: [{ text, date: formatTodayDDMMYYYY() }, ...prev.reflections],
                }))
              }
              onRetry={() => {
                if (lastRoundArgs) {
                  launchQuiz(lastRoundArgs.mode, shuffleArray(lastRoundArgs.questions), lastRoundArgs.specialId || null);
                } else {
                  launchQuiz('individual', buildPool(state.questionsPerRound));
                }
              }}
              onGoReview={() => navigate('review')}
              onGoHome={() => navigate('home')}
            />
          )}

          {view === 'album' && (
            <AlbumView
              state={state}
              allQuestions={allQuestions}
              onPracticeMissed={() => {
                const missed = allQuestions.filter(
                  (q) => state.missedIds.includes(q.id) && state.unlockedStages[q.stage],
                );
                if (missed.length > 0) launchQuiz('individual', shuffleArray(missed));
              }}
              onOpenGuiaModal={() => setGuiaModalOpen(true)}
            />
          )}

          {view === 'review' && <ReviewView allQuestions={allQuestions} />}

          {view === 'story' && (
            <StoryView
              stageId={storyStage}
              initialMode={storyInitialMode}
              unlockedStages={state.unlockedStages}
              readChapters={state.readChapters}
              onToggleReadChapter={handleToggleReadChapter}
              onSelectStage={(stId) => {
                if (state.unlockedStages[stId]) setStoryStage(stId);
              }}
              onStartQuiz={(stId) => {
                if (!state.unlockedStages[stId] || !state.activeStages[stId]) return;
                launchQuiz('individual', buildPool(state.questionsPerRound, stId));
              }}
            />
          )}

          {view === 'glossary' && <GlossaryView />}

          {view === 'biography' && (
            <BiographyView
              bioId={bioId}
              onGoHome={() => navigate('home')}
              onStartQuiz={(id) => launchQuiz('individual', shuffleArray(BIO_QUESTIONS[id]), id)}
            />
          )}

          {view === 'etapas' && (
            <EtapasView
              state={state}
              onChangeTab={(tab) => setState((prev) => ({ ...prev, aztlanStageTab: tab }))}
              onToggleItem={handleToggleCuadroItem}
              onGoCuadro={() => navigate('cuadro')}
              onOpenGuia={() => navigate('guia')}
            />
          )}

          {view === 'mowgli' && (
            <MowgliView
              state={state}
              onCycleStatus={handleCycleMowgli}
              onOpenGuia={() => navigate('guia')}
            />
          )}

          {view === 'manada' && (
            <ManadaProfileView
              state={state}
              onSaveProfile={handleSaveProfile}
              onGoCuadro={() => navigate('cuadro')}
              onOpenGuia={() => navigate('guia')}
            />
          )}

          {view === 'guia' && <GuiaView onNavigate={navigate} />}
        </div>
      </main>

      {/* Botón flotante: Pregunta a Akela */}
      {view !== 'quiz' && view !== 'cuadro' && (
        <button
          type="button"
          onClick={() => setAkelaOpen(true)}
          className="no-print fixed bottom-20 right-4 md:bottom-24 md:right-6 z-40 min-h-[52px] px-gutter-lg rounded-full bg-light-tertiary text-light-on-tertiary border-2 border-light-surface-container-lowest shadow-lg inline-flex items-center gap-gutter-xs font-headline text-label-lg hover:opacity-95 active:scale-95 transition-transform duration-150 whitespace-nowrap"
          aria-label="Pregunta a Akela"
        >
          <span aria-hidden="true">🐺</span>
          <span>Pregunta a Akela</span>
        </button>
      )}

      {/* Indicador discreto sin conexión */}
      <OfflineIndicator />

      {/* Barra inferior de navegación principal */}
      <nav
        aria-label="Navegación principal"
        className="no-print fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant px-gutter-sm py-gutter-xs"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-5 gap-gutter-xs">
          {(
            [
              { id: 'home', icon: 'home', label: 'Inicio' },
              { id: 'cuadro', icon: 'checklist_rtl', label: 'Cuadro' },
              { id: 'album', icon: 'workspace_premium', label: 'Mi Álbum' },
              { id: 'review', icon: 'menu_book', label: 'Repaso' },
              { id: 'glossary', icon: 'auto_stories', label: 'Glosario' },
            ] as const
          ).map((item) => {
            const active =
              view === item.id ||
              (item.id === 'home' && (view === 'etapas' || view === 'mowgli' || view === 'manada' || view === 'story' || view === 'biography' || view === 'guia'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`min-h-[52px] rounded-xl flex flex-col items-center justify-center gap-0.5 font-label text-xs sm:text-label-md transition-colors whitespace-nowrap ${
                  active
                    ? 'text-light-on-primary bg-light-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <Icon name={item.icon} filled={active} className="text-xl" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modales */}
      <QuickStoryModal
        open={quickStoryOpen}
        stageId={currentQ?.stage || 'lobezno'}
        onClose={() => setQuickStoryOpen(false)}
      />

      <GuiaQuickModal
        open={guiaModalOpen}
        onClose={() => setGuiaModalOpen(false)}
        onOpenFullGuia={() => navigate('guia')}
      />

      <AkelaModal open={akelaOpen} onClose={() => setAkelaOpen(false)} />

      <RetoAkelaModal
        open={retoAkelaOpen}
        unlockedStages={state.unlockedStages}
        onClose={() => setRetoAkelaOpen(false)}
        onStart={handleRetoAkelaStart}
      />

      <LeaderModal
        open={leaderOpen}
        state={state}
        onClose={() => setLeaderOpen(false)}
        onToggleStage={(stId, active) =>
          setState((prev) => ({
            ...prev,
            activeStages: { ...prev.activeStages, [stId]: active },
          }))
        }
        onToggleTimer={(enabled) =>
          setState((prev) => ({ ...prev, timerEnabled: enabled }))
        }
        onSetQuestionsPerRound={(count) =>
          setState((prev) => ({ ...prev, questionsPerRound: count }))
        }
        onAddExtraQuestions={(qs) =>
          setState((prev) => ({ ...prev, extraQuestions: [...prev.extraQuestions, ...qs] }))
        }
        onClearExtraQuestions={() =>
          setState((prev) => ({ ...prev, extraQuestions: [] }))
        }
        onSafeReset={() => {
          const fresh: AppState = JSON.parse(JSON.stringify(DEFAULT_STATE));
          setState(fresh);
        }}
      />
    </div>
  );
}
