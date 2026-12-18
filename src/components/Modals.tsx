import { useMemo, useState } from 'react';
import { DIRIGENTES_GUIDE, EXTENDED_AKELA_KB } from '../data/scoutContent';
import { STAGES } from '../data/scoutData';
import { EXPANDED_STAGE_STORIES } from '../data/scoutLibrary';
import type { AppState, QuizQuestion, StageId } from '../types/scout';
import { speakText } from '../utils/speech';
import { ModalHeader, ModalShell } from './ModalShell';

interface QuickStoryModalProps {
  open: boolean;
  stageId: StageId;
  onClose: () => void;
}

export function QuickStoryModal({ open, stageId, onClose }: QuickStoryModalProps) {
  const story = EXPANDED_STAGE_STORIES[stageId] || EXPANDED_STAGE_STORIES.lobezno;
  const fullSpeech =
    story.chapters && story.chapters.length > 0
      ? story.chapters.map((ch) => `${ch.title}. ${ch.paragraphs.join(' ')}`).join(' ')
      : story.sections.join(' ');
  return (
    <ModalShell open={open} onClose={onClose} maxWidth="max-w-2xl">
      <ModalHeader
        title={story.title}
        subtitle="Consulta rápida"
        onClose={onClose}
        closeLabel="Cerrar cuento"
      />
      <div className="font-body text-body-md text-light-on-surface leading-relaxed max-h-[55vh] overflow-y-auto flex flex-col gap-gutter-md">
        {story.chapters && story.chapters.length > 0
          ? story.chapters.map((ch) => (
              <div key={ch.title} className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-label-lg text-light-on-primary-container">{ch.title}</h3>
                {ch.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            ))
          : story.sections.map((sec, idx) => <p key={idx}>{sec}</p>)}
      </div>
      <footer className="mt-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex flex-wrap justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => speakText(fullSpeech, true, true)}
          className="min-h-[48px] px-gutter-lg rounded-full bg-light-tertiary text-light-on-tertiary font-headline text-label-lg whitespace-nowrap"
        >
          Escuchar
        </button>
        <button
          type="button"
          onClick={onClose}
          className="min-h-[48px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg whitespace-nowrap"
        >
          Volver al Quiz
        </button>
      </footer>
    </ModalShell>
  );
}

interface AkelaModalProps {
  open: boolean;
  onClose: () => void;
}

interface AkelaBubble {
  id: number;
  text: string;
  source?: string;
}

export function AkelaModal({ open, onClose }: AkelaModalProps) {
  const [query, setQuery] = useState('');
  const [log, setLog] = useState<AkelaBubble[]>([
    {
      id: 0,
      text: '¡Buena Caza, Lobato! Elige un tema o escribe tu duda sobre el Manual de Lobatos o ANSI para ayudarte sin conexión.',
      source: 'Akela · Manada del Seeonee',
    },
  ]);

  const categories = useMemo(
    () => Array.from(new Set(EXTENDED_AKELA_KB.map((e) => e.cat))),
    [],
  );

  const pushAnswer = (text: string, source: string) => {
    setLog((prev) => [...prev, { id: Date.now() + Math.random(), text, source }]);
  };

  const askCategory = (cat: string) => {
    const matches = EXTENDED_AKELA_KB.filter((e) => e.cat === cat);
    if (matches.length > 0) {
      const pick = matches[Math.floor(Math.random() * matches.length)];
      pushAnswer(`${pick.q} — ${pick.a}`, pick.source);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const match = EXTENDED_AKELA_KB.find(
      (item) =>
        item.cat.toLowerCase().includes(q) ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.keywords.some((kw) => q.includes(kw.toLowerCase())),
    );
    if (match) {
      pushAnswer(match.a, match.source);
    } else {
      pushAnswer(
        'No encontré esa duda exacta en mi guía rápida. Prueba tocar una de las categorías de arriba o consulta el Glosario de la Selva.',
        'Consejo de Akela',
      );
    }
    setQuery('');
  };

  return (
    <ModalShell open={open} onClose={onClose} maxWidth="max-w-2xl" borderClass="border-light-tertiary">
      <ModalHeader
        title="Pregunta a Akela"
        subtitle="Guía Scout 100% offline con respuestas de los manuales."
        leading={
          <span className="w-12 h-12 rounded-full bg-light-tertiary text-light-on-tertiary inline-flex items-center justify-center text-headline-md shrink-0">
            🐺
          </span>
        }
        onClose={onClose}
        closeLabel="Cerrar Akela"
      />

      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap gap-gutter-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => askCategory(cat)}
              className="min-h-[38px] px-gutter-md rounded-full bg-light-surface-variant text-light-on-surface font-label text-xs sm:text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearch} className="flex gap-gutter-sm">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Escribe tu duda Scout..."
            className="flex-1 min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md focus:outline-none focus:border-light-tertiary"
          />
          <button
            type="submit"
            className="min-h-[48px] px-gutter-lg rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg whitespace-nowrap"
          >
            Preguntar
          </button>
        </form>

        <div className="flex flex-col gap-gutter-sm max-h-[42vh] overflow-y-auto p-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant">
          {log.map((bubble) => (
            <div
              key={bubble.id}
              className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
            >
              <p className="font-body text-body-md text-light-on-surface">{bubble.text}</p>
              {bubble.source && (
                <span className="font-label text-sm text-light-on-surface-variant">{bubble.source}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

interface RetoAkelaModalProps {
  open: boolean;
  unlockedStages: Record<StageId, boolean>;
  onClose: () => void;
  onStart: (opts: { stage: string; topic: string; format: string; count: number }) => void;
}

export function RetoAkelaModal({ open, unlockedStages, onClose, onStart }: RetoAkelaModalProps) {
  const [stage, setStage] = useState('all');
  const [topic, setTopic] = useState('all');
  const [format, setFormat] = useState('all');
  const [count, setCount] = useState(15);

  const effectiveStage =
    stage !== 'all' && !unlockedStages[stage as StageId] ? 'all' : stage;

  return (
    <ModalShell open={open} onClose={onClose} maxWidth="max-w-xl">
      <ModalHeader
        title="Reto de Akela"
        subtitle="Elige etapa desbloqueada, tema, formato y cantidad para tu ronda."
        onClose={onClose}
        closeLabel="Cerrar Reto de Akela"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reto-stage" className="font-headline text-label-lg">
            Etapa
          </label>
          <select
            id="reto-stage"
            value={effectiveStage}
            onChange={(e) => setStage(e.target.value)}
            className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md font-body text-body-md"
          >
            <option value="all">Todas las etapas desbloqueadas</option>
            {STAGES.map((st) => {
              const unlocked = Boolean(unlockedStages[st.id]);
              return (
                <option key={st.id} value={st.id} disabled={!unlocked}>
                  {st.name} {!unlocked ? '(Bloqueada · 85%)' : ''}
                </option>
              );
            })}
          </select>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reto-topic" className="font-headline text-label-lg">
            Tema
          </label>
          <select
            id="reto-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md font-body text-body-md"
          >
            <option value="all">Todos los temas</option>
            <option value="Ley">Ley</option>
            <option value="Máximas">Máximas</option>
            <option value="Personajes">Personajes</option>
            <option value="Círculos">Círculos</option>
            <option value="Saludo">Saludo</option>
            <option value="Uniforme">Uniforme</option>
            <option value="Pionerismo">Pionerismo</option>
            <option value="Etapas">Etapas</option>
          </select>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reto-format" className="font-headline text-label-lg">
            Formato
          </label>
          <select
            id="reto-format"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md font-body text-body-md"
          >
            <option value="all">Todos los formatos</option>
            <option value="multiple">Opción múltiple / Situacional</option>
            <option value="boolean">Verdadero / Falso</option>
            <option value="order">Ordenación</option>
            <option value="match">Emparejamiento</option>
            <option value="physical">Desafío sin pantalla</option>
          </select>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reto-count" className="font-headline text-label-lg">
            Cantidad
          </label>
          <select
            id="reto-count"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md font-body text-body-md"
          >
            <option value={5}>5 preguntas</option>
            <option value={10}>10 preguntas</option>
            <option value={15}>15 preguntas</option>
            <option value={25}>25 preguntas</option>
          </select>
        </div>
      </div>

      <footer className="mt-gutter-lg flex justify-end gap-gutter-sm">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[48px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface font-headline text-label-lg"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={() => {
            onStart({ stage: effectiveStage, topic, format, count });
            onClose();
          }}
          className="min-h-[48px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm"
        >
          Comenzar reto
        </button>
      </footer>
    </ModalShell>
  );
}

interface LeaderModalProps {
  open: boolean;
  state: AppState;
  onClose: () => void;
  onToggleStage: (stage: StageId, active: boolean) => void;
  onToggleTimer: (enabled: boolean) => void;
  onSetQuestionsPerRound: (count: number) => void;
  onAddExtraQuestions: (questions: QuizQuestion[]) => void;
  onClearExtraQuestions: () => void;
  onSafeReset: () => void;
}

type LeaderTab = 'config' | 'guide' | 'json' | 'progress';

export function LeaderModal({
  open,
  state,
  onClose,
  onToggleStage,
  onToggleTimer,
  onSetQuestionsPerRound,
  onAddExtraQuestions,
  onClearExtraQuestions,
  onSafeReset,
}: LeaderModalProps) {
  const [tab, setTab] = useState<LeaderTab>('config');
  const [genStage, setGenStage] = useState<StageId>('lobezno');
  const [genTopic, setGenTopic] = useState('Ley');
  const [genQty, setGenQty] = useState(3);
  const [jsonInput, setJsonInput] = useState('');
  const [importMsg, setImportMsg] = useState<{ text: string; isError?: boolean } | null>(null);
  const [copyMsg, setCopyMsg] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);

  const handleCopyPrompt = async () => {
    const promptText = `Genera exactamente ${genQty} preguntas en JSON puro para un quiz infantil de Lobatos Scouts sobre etapa "${genStage}" y tema "${genTopic}". Formato de cada elemento: {"id":"extra_${Date.now()}_1","stage":"${genStage}","topic":"${genTopic}","format":"multiple","text":"...","options":["Correcta","Distractor 1","Distractor 2","Distractor 3"],"answer":0,"correctText":"Correcta","hint":"...","explanation":"..."}. Devuelve solo el arreglo JSON.`;
    try {
      await navigator.clipboard.writeText(promptText);
      setCopyMsg(true);
      setTimeout(() => setCopyMsg(false), 2500);
    } catch {
      setImportMsg({ text: 'No se pudo copiar al portapapeles en este navegador.', isError: true });
    }
  };

  const handleImport = () => {
    setImportMsg(null);
    try {
      const parsed = JSON.parse(jsonInput.trim());
      if (!Array.isArray(parsed)) throw new Error('Debe ser un arreglo JSON');
      const valid: QuizQuestion[] = parsed
        .filter((q) => q && typeof q.text === 'string' && Array.isArray(q.options) && q.options.length >= 2)
        .map((q, idx) => {
          const ansIdx = typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length ? q.answer : 0;
          const correctText = typeof q.correctText === 'string' && q.correctText.trim() ? q.correctText : q.options[ansIdx];
          return {
            id: q.id || `extra_${Date.now()}_${idx}`,
            stage: (['lobezno', 'lobato', 'estrella1', 'estrella2'].includes(q.stage) ? q.stage : genStage) as StageId,
            topic: q.topic || genTopic,
            format: q.format || 'multiple',
            text: q.text,
            options: q.options,
            answer: ansIdx,
            correctText,
            hint: q.hint || 'Recuerda la Ley de la Manada.',
            explanation: q.explanation || 'Buena Caza, sigue aprendiendo con la Manada.',
            revisar: Boolean(q.revisar),
          };
        });
      if (valid.length === 0) throw new Error('Sin preguntas válidas');
      onAddExtraQuestions(valid);
      setJsonInput('');
      setImportMsg({ text: `Se agregaron ${valid.length} preguntas al banco local.` });
    } catch {
      setImportMsg({ text: 'Revisa que el texto sea un arreglo JSON válido con text y options.', isError: true });
    }
  };

  const handleReset = () => {
    if (!resetArmed) {
      setResetArmed(true);
      setTimeout(() => setResetArmed(false), 4000);
      return;
    }
    onSafeReset();
    setResetArmed(false);
    onClose();
  };

  const mistakesEntries = Object.entries(state.topicMistakes).sort((a, b) => b[1] - a[1]);

  const TABS: Array<{ id: LeaderTab; label: string }> = [
    { id: 'config', label: 'Configuración' },
    { id: 'guide', label: 'Manual y Reunión' },
    { id: 'json', label: 'Banco y JSON' },
    { id: 'progress', label: 'Progreso y Reinicio' },
  ];

  return (
    <ModalShell open={open} onClose={onClose} maxWidth="max-w-4xl">
      <ModalHeader
        title="Panel de Dirigentes"
        subtitle="Guía práctica de Baden-Powell / ANSI y configuración de la Manada."
        onClose={onClose}
        closeLabel="Cerrar panel"
      />

      {/* Navegación por pestañas */}
      <div className="flex flex-wrap gap-gutter-xs pb-gutter-md border-b border-light-outline-variant">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[42px] px-gutter-md rounded-full font-headline text-label-md border transition-colors whitespace-nowrap ${
              tab === t.id
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-gutter-lg max-h-[60vh] overflow-y-auto pt-gutter-md pr-gutter-xs">
        {tab === 'config' && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-lg text-light-on-surface">Etapas activas</h3>
                <div className="grid grid-cols-2 gap-gutter-xs">
                  {STAGES.map((st) => (
                    <label
                      key={st.id}
                      className="min-h-[44px] px-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-low flex items-center gap-gutter-xs font-label text-label-md"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(state.activeStages[st.id])}
                        onChange={(e) => onToggleStage(st.id, e.target.checked)}
                        className="rounded text-light-secondary focus:ring-light-primary"
                      />
                      <span className="truncate">{st.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <label htmlFor="leader-q-count" className="font-headline text-title-lg text-light-on-surface">
                  Preguntas por ronda
                </label>
                <select
                  id="leader-q-count"
                  value={state.questionsPerRound}
                  onChange={(e) => onSetQuestionsPerRound(Number(e.target.value))}
                  className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md px-gutter-md"
                >
                  <option value={5}>5 preguntas (rápida)</option>
                  <option value={10}>10 preguntas (corta)</option>
                  <option value={15}>15 preguntas (predeterminada)</option>
                  <option value={25}>25 preguntas (maratón)</option>
                </select>
              </div>
            </div>

            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-label-lg text-light-on-surface">
                  Temporizador suave opcional (30 s)
                </span>
                <span className="font-body text-sm text-light-on-surface-variant">
                  Sin alarmas ni castigos. Si llega a 0 solo invita a responder con calma. Apagado por defecto.
                </span>
              </div>
              <label className="inline-flex items-center gap-gutter-xs cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={Boolean(state.timerEnabled)}
                  onChange={(e) => onToggleTimer(e.target.checked)}
                  className="w-5 h-5 rounded text-light-primary focus:ring-light-primary"
                />
                <span className="font-label text-label-md">
                  {state.timerEnabled ? 'Activo' : 'Apagado'}
                </span>
              </label>
            </div>
          </div>
        )}

        {tab === 'guide' && (
          <div className="flex flex-col gap-gutter-lg">
            {/* Agenda típica de reunión según BP */}
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-primary-container">
                Esquema de Junta de Manada (Manual de Lobatos BP)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                {DIRIGENTES_GUIDE.meetingSchedule.map((row) => (
                  <div
                    key={row.time + row.activity}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm flex items-start gap-gutter-sm"
                  >
                    <span className="px-gutter-sm py-0.5 rounded bg-warning-container text-on-warning-container font-mono text-xs shrink-0 whitespace-nowrap">
                      {row.time}
                    </span>
                    <span className="font-body text-sm text-light-on-surface">{row.activity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5 reglas de ceremonia */}
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-primary-container">
                5 Reglas para toda Ceremonia (ANSI)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-xs">
                {DIRIGENTES_GUIDE.ceremonyRules.map((rule) => (
                  <div
                    key={rule.title}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm"
                  >
                    <div className="font-headline text-label-md text-light-tertiary">{rule.title}</div>
                    <p className="font-body text-xs text-light-on-surface-variant mt-0.5">{rule.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Método Scout y Objetivos de BP */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-light-on-primary-container">
                  5 Puntos del Método Scout
                </h3>
                <ol className="list-decimal list-inside font-body text-sm text-light-on-surface flex flex-col gap-1">
                  {DIRIGENTES_GUIDE.scoutMethod5.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ol>
              </div>
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-light-on-primary-container">
                  5 Objetivos de Baden-Powell
                </h3>
                <ol className="list-decimal list-inside font-body text-sm text-light-on-surface flex flex-col gap-1">
                  {DIRIGENTES_GUIDE.bpObjectives5.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Nombres de Selva para Dirigentes */}
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-primary-container">
                Nombres de Selva para Dirigentes (Viejos Lobos)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                {DIRIGENTES_GUIDE.leaderNames.map((ln) => (
                  <div
                    key={ln.name}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm"
                  >
                    <span className="font-headline text-label-md text-light-on-surface">{ln.name}</span>
                    <p className="font-body text-xs text-light-on-surface-variant">{ln.role}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 Grupos de Especialidades ANSI */}
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-primary-container">
                6 Grupos de Especialidades (Recorrido de Mowgli · ANSI)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                {DIRIGENTES_GUIDE.mowgliGroups.map((mg) => (
                  <div
                    key={mg.group}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline text-label-md text-light-on-surface">{mg.group}</span>
                      <span className="font-label text-xs text-light-tertiary">{mg.req}</span>
                    </div>
                    <p className="font-body text-xs text-light-on-surface-variant mt-0.5">{mg.examples}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Diagrama de las faltas y el remedio del Lobatismo */}
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-primary-container">
                Diagrama de las faltas y el remedio del Lobatismo (BP)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-body text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-light-outline-variant text-light-on-primary-container font-headline">
                      <th className="py-1.5 pr-2">Faltas comunes</th>
                      <th className="py-1.5 pr-2">Causa</th>
                      <th className="py-1.5 pr-2">Remedio</th>
                      <th className="py-1.5">Especialidades sugeridas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DIRIGENTES_GUIDE.faultsDiagram.map((row) => (
                      <tr key={row.fault} className="border-b border-light-outline-variant/60">
                        <td className="py-2 pr-2 font-label">{row.fault}</td>
                        <td className="py-2 pr-2 text-light-on-surface-variant">{row.cause}</td>
                        <td className="py-2 pr-2 text-light-tertiary font-label">{row.remedy}</td>
                        <td className="py-2 text-light-on-surface-variant">{row.badges}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'json' && (
          <div className="rounded-xl bg-light-surface-container-low border-2 border-light-primary p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-title-lg text-light-on-primary-container">
                  Importar retos en JSON
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Copia una plantilla de prompt o pega preguntas en formato JSON al banco local.
                </p>
              </div>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-mono text-mono-md tabular-nums">
                {state.extraQuestions.length} retos extra
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="gen-stage" className="font-label text-label-md">Etapa</label>
                <select
                  id="gen-stage"
                  value={genStage}
                  onChange={(e) => setGenStage(e.target.value as StageId)}
                  className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm font-body text-body-md"
                >
                  <option value="lobezno">Lobezno</option>
                  <option value="lobato">Lobato</option>
                  <option value="estrella1">Primera Estrella</option>
                  <option value="estrella2">Segunda Estrella</option>
                </select>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="gen-topic" className="font-label text-label-md">Tema</label>
                <select
                  id="gen-topic"
                  value={genTopic}
                  onChange={(e) => setGenTopic(e.target.value)}
                  className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm font-body text-body-md"
                >
                  <option value="Ley">Ley y Promesa</option>
                  <option value="Máximas">Máximas</option>
                  <option value="Personajes">Selva del Seeonee</option>
                  <option value="Círculos">Círculos y Saludo</option>
                  <option value="Uniforme">Uniforme y Tótem</option>
                </select>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="gen-qty" className="font-label text-label-md">Cantidad (1 a 5)</label>
                <select
                  id="gen-qty"
                  value={genQty}
                  onChange={(e) => setGenQty(Number(e.target.value))}
                  className="min-h-[48px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm font-body text-body-md"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyPrompt}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-tertiary text-light-on-tertiary font-headline text-label-lg self-start whitespace-nowrap"
            >
              {copyMsg ? 'Prompt copiado' : 'Copiar prompt'}
            </button>

            <textarea
              rows={4}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Pega aquí el arreglo JSON de preguntas..."
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md font-mono text-sm"
            />

            {importMsg && (
              <p className={`font-label text-label-md ${importMsg.isError ? 'text-light-error' : 'text-success'}`}>
                {importMsg.text}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={handleImport}
                className="min-h-[48px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg"
              >
                Sumar al banco
              </button>
              <button
                type="button"
                onClick={onClearExtraQuestions}
                className="min-h-[48px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-headline text-label-lg"
              >
                Borrar retos extra
              </button>
            </div>
          </div>
        )}

        {tab === 'progress' && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Temas por reforzar en la sesión
              </h3>
              <div className="flex flex-col gap-gutter-sm rounded-lg bg-light-surface-container-low p-gutter-md">
                {mistakesEntries.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Aún no hay retos registrados por reforzar.
                  </p>
                ) : (
                  mistakesEntries.map(([topicName, count]) => (
                    <div key={topicName} className="flex items-center justify-between gap-gutter-md">
                      <span className="font-label text-label-md">{topicName}</span>
                      <span className="font-mono text-label-md tabular-nums text-warning">{count} repaso(s)</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-label-lg text-light-on-surface">
                  Reiniciar datos guardados
                </span>
                <span className="font-body text-sm text-light-on-surface-variant">
                  Toca dos veces para restablecer el progreso y el Cuadro de Adelanto en este navegador.
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className={`min-h-[48px] px-gutter-lg rounded-full font-headline text-label-lg transition-colors whitespace-nowrap ${
                  resetArmed
                    ? 'bg-light-error text-light-on-error'
                    : 'bg-warning-container text-on-warning-container'
                }`}
              >
                {resetArmed ? 'Toca otra vez para confirmar' : 'Reiniciar progreso'}
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="flex items-center justify-end gap-gutter-md mt-gutter-lg pt-gutter-md border-t border-light-outline-variant">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[48px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg"
        >
          Listo
        </button>
      </footer>
    </ModalShell>
  );
}
