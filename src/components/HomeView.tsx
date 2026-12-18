import { ASSETS, STAGES } from '../data/scoutData';
import type { AppState, AppView, BioId, StageId } from '../types/scout';
import { computeRealProgress } from '../utils/progress';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  state: AppState;
  onSaveNickname: (val: string) => void;
  onStartIndividual: () => void;
  onStartProjector: () => void;
  onNavigate: (view: AppView) => void;
  onStartStageQuiz: (stageId: StageId) => void;
  onOpenStory: (stageId: StageId) => void;
  onOpenLibrary: () => void;
  onOpenBiography: (bioId: BioId) => void;
  onOpenGuiaModal: () => void;
  onOpenRetoAkela: () => void;
  onOpenAkela: () => void;
  onOpenLeader: () => void;
}

export function HomeView({
  state,
  onSaveNickname,
  onStartIndividual,
  onStartProjector,
  onNavigate,
  onStartStageQuiz,
  onOpenStory,
  onOpenLibrary,
  onOpenBiography,
  onOpenGuiaModal,
  onOpenRetoAkela,
  onOpenAkela,
  onOpenLeader,
}: HomeViewProps) {
  const snap = computeRealProgress(state);
  const groupTitle = state.lobatoFields.grupo?.trim() || 'Tu Manada';

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Hero de Bienvenida */}
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg flex-1">
            <SafeImage
              src={ASSETS.seeoneeHero}
              alt="Lobatos en la Selva del Seeonee"
              fallbackIcon="forest"
              className="w-full sm:w-56 h-40 object-cover rounded-lg border border-light-outline-variant shrink-0"
            />
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <div className="flex items-center gap-gutter-sm text-headline-md" aria-hidden="true">
                <span>🐺</span>
                <span>🌴</span>
                <span>⭐</span>
                <span>🎲</span>
                <span>🔊</span>
              </div>
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary-container text-balance">
                Recorrido del Lobato: Quiz de la Selva
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Aprende jugando con la Manada del Seeonee, solo para Lobatos. Elige tu etapa y demuestra tu lema: ¡Siempre lo Mejor!
              </p>
            </div>
          </div>

          <div className="w-full lg:w-72 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm shrink-0">
            <label htmlFor="input-nickname" className="font-headline text-label-lg text-light-on-surface">
              Tu nombre o apodo Scout
            </label>
            <input
              id="input-nickname"
              type="text"
              maxLength={24}
              value={state.nickname}
              placeholder="Ej. Colmillo Alegre"
              onChange={(e) => onSaveNickname(e.target.value)}
              className="w-full min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/40"
            />
          </div>
        </div>
      </div>

      {/* Selector de Modo de Juego */}
      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            1. Elige cómo quieres jugar
          </h2>
          <span className="font-label text-label-md text-light-on-surface-variant">
            Sin relojes estresantes ni castigos
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={onStartIndividual}
            className="min-h-[88px] rounded-xl bg-light-primary text-light-on-primary p-gutter-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <Icon name="hiking" className="text-headline-lg shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Individual</span>
              <span className="font-body text-body-md opacity-95">A tu ritmo por la selva</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('seisenas-setup')}
            className="min-h-[88px] rounded-xl bg-light-secondary text-light-on-secondary p-gutter-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <Icon name="groups" className="text-headline-lg shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Seisenas (2-6 equipos)</span>
              <span className="font-body text-body-md opacity-95">Turnos positivos por equipo</span>
            </div>
          </button>

          <button
            type="button"
            onClick={onStartProjector}
            className="min-h-[88px] rounded-xl bg-light-tertiary text-light-on-tertiary p-gutter-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <Icon name="cast" className="text-headline-lg shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Modo Proyector</span>
              <span className="font-body text-body-md opacity-95">Letra gigante y atajos de teclado</span>
            </div>
          </button>
        </div>
      </div>

      {/* Mapa de las 4 Etapas */}
      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            2. Mapa de las 4 Etapas del Recorrido
          </h2>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onOpenLibrary}
              className="min-h-[42px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-light-surface-container-high whitespace-nowrap"
            >
              <Icon name="auto_stories" className="text-lg" />
              <span>Biblioteca de la Selva</span>
            </button>
            <span className="px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
              85% para avanzar a la siguiente etapa
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {STAGES.map((stage, idx) => {
            const pct = state.stageProgress[stage.id] || 0;
            const unlocked = Boolean(state.unlockedStages[stage.id]);
            const active = Boolean(state.activeStages[stage.id]);
            const prevStageName = idx > 0 ? STAGES[idx - 1].name : '';
            return (
              <div
                key={stage.id}
                className={`rounded-xl border-2 p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors ${
                  unlocked
                    ? 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary shadow-sm'
                    : 'bg-light-surface-container-low border-light-outline-variant opacity-80'
                }`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="text-headline-md" aria-hidden="true">{stage.emoji}</span>
                    <span className="font-mono text-sm tabular-nums text-light-on-surface-variant inline-flex items-center gap-1">
                      {!unlocked && <Icon name="lock" className="text-base" />}
                      {unlocked ? `${pct}%` : 'Bloqueada'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">{stage.name}</h3>
                    <p className="font-body text-sm text-light-on-surface-variant">{stage.subtitle}</p>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-full ${pct >= 85 ? 'bg-success' : 'bg-light-primary'}`}
                      style={{ width: `${unlocked ? Math.min(100, pct) : 0}%` }}
                    />
                  </div>
                  {!unlocked && prevStageName && (
                    <p className="font-label text-xs text-light-on-surface-variant">
                      Supera {prevStageName} con 85% para desbloquear
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <button
                    type="button"
                    disabled={!unlocked || !active}
                    onClick={() => onStartStageQuiz(stage.id)}
                    className="min-h-[44px] px-gutter-md rounded-full bg-light-primary text-light-on-primary font-headline text-label-md hover:bg-light-primary-container disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1 whitespace-nowrap"
                  >
                    {!unlocked && <Icon name="lock" className="text-base" />}
                    <span>{!active ? 'Desactivada' : unlocked ? 'Jugar etapa' : 'Bloqueada (85%)'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => onOpenStory(stage.id)}
                    className="min-h-[40px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1 whitespace-nowrap"
                  >
                    {!unlocked && <Icon name="lock" className="text-base" />}
                    <span>{unlocked ? 'Leer cuento' : 'Cuento bloqueado'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 Apartados Especiales */}
      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            3. Apartados Especiales
          </h2>
          <span className="font-label text-label-md text-light-on-surface-variant">
            Lee su historia y entra a las preguntas (15)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={() => onOpenBiography('baden-powell')}
            className="h-full min-h-[96px] rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant p-gutter-lg hover:border-light-primary active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <span className="w-12 h-12 rounded-full bg-warning-container text-on-warning-container inline-flex items-center justify-center shrink-0 text-headline-md" aria-hidden="true">
              ⛺
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Baden-Powell</span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Fundador del Movimiento Scout · {state.specialsProgress['baden-powell'] || 0}%
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenBiography('hermano-francisco')}
            className="h-full min-h-[96px] rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant p-gutter-lg hover:border-light-secondary active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <span className="w-12 h-12 rounded-full bg-success-container text-on-success-container inline-flex items-center justify-center shrink-0 text-headline-md" aria-hidden="true">
              🕊️
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Hermano Francisco</span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Amigo de la naturaleza y la paz · {state.specialsProgress['hermano-francisco'] || 0}%
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenBiography('historia-scout')}
            className="h-full min-h-[96px] rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant p-gutter-lg hover:border-light-tertiary active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <span className="w-12 h-12 rounded-full bg-light-tertiary-container text-light-on-tertiary-container inline-flex items-center justify-center shrink-0 text-headline-md" aria-hidden="true">
              📜
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Historia Scout</span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Inicio del Lobatismo y la Manada · {state.specialsProgress['historia-scout'] || 0}%
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Accesos Rápidos */}
      <div className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          4. Accesos rápidos de la Manada
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={onOpenGuiaModal}
            className="h-full min-h-[96px] rounded-xl bg-warning-container text-on-warning-container border-2 border-sun-gold p-gutter-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <Icon name="menu_book" className="text-headline-lg shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Guía de Adelanto</span>
              <span className="font-body text-body-md">Etapas y especialidades (ANSI + BP 1916)</span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenRetoAkela}
            className="h-full min-h-[96px] rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-light-primary p-gutter-lg shadow-sm hover:bg-light-surface-variant active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <span className="text-headline-lg shrink-0" aria-hidden="true">⭐</span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg text-light-on-primary-container">Reto de Akela</span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Arma tu ronda por etapa, tema y formato
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenAkela}
            className="h-full min-h-[96px] rounded-xl bg-light-tertiary-container text-light-on-tertiary-container border-2 border-light-tertiary p-gutter-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <span className="text-headline-lg shrink-0" aria-hidden="true">🐺</span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Pregunta a Akela</span>
              <span className="font-body text-body-md">Guía Scout 100% offline</span>
            </div>
          </button>
        </div>
      </div>

      {/* Apartados de Seguimiento: Progreso real en vivo */}
      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            5. Tu Recorrido en {groupTitle}
          </h2>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {snap.cuadro.done} de {snap.cuadro.total} pruebas · {snap.cuadro.pct}% completado
          </span>
        </div>

        {/* Tarjeta Etapa Actual + Resumen en vivo */}
        <div className="rounded-xl bg-light-surface-container-lowest/95 border-2 border-light-primary p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm flex-1">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-md whitespace-nowrap">
                  {snap.currentStage.groupId === 'complete' ? 'Recorrido completo' : 'Etapa actual'}
                </span>
                <span className="font-headline text-title-lg text-light-on-surface">
                  {snap.currentStage.label}
                </span>
              </div>
              <div className="flex items-center gap-gutter-md">
                <div className="flex-1 h-4 rounded-full bg-light-surface-container overflow-hidden border border-light-outline-variant">
                  <div
                    className="h-full bg-light-primary rounded-full transition-all duration-200"
                    style={{ width: `${snap.currentStage.pct}%` }}
                  />
                </div>
                <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums whitespace-nowrap">
                  {snap.currentStage.done} / {snap.currentStage.total}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {snap.currentStage.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('cuadro')}
                className="min-h-[52px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg inline-flex items-center justify-center gap-gutter-xs shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-150 whitespace-nowrap"
              >
                <Icon name="task_alt" />
                <span>Abrir Cuadro ({snap.cuadro.total})</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col">
              <span className="font-label text-xs text-light-on-surface-variant">Avance general</span>
              <span className="font-mono text-title-lg text-light-on-primary-container tabular-nums">
                {snap.overallPct}%
              </span>
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col">
              <span className="font-label text-xs text-light-on-surface-variant">Quiz (meta 85%)</span>
              <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                {snap.quiz.stagesPassed85}/4
              </span>
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col">
              <span className="font-label text-xs text-light-on-surface-variant">Insignias</span>
              <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                {snap.values.unlocked}/{snap.values.total}
              </span>
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col">
              <span className="font-label text-xs text-light-on-surface-variant">Lectura</span>
              <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                {snap.reading.readTotal}/{snap.reading.totalChapters}
              </span>
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col">
              <span className="font-label text-xs text-light-on-surface-variant">Puntos positivos</span>
              <span className="font-mono text-title-lg text-on-warning-container tabular-nums">
                {snap.extras.totalPoints} pts
              </span>
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col">
              <span className="font-label text-xs text-light-on-surface-variant">Retos extra</span>
              <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                {snap.extras.extraQuestions}
              </span>
            </div>
          </div>
        </div>

        {/* Accesos directos a los 3 apartados */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('etapas')}
            className="h-full min-h-[88px] rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant p-gutter-lg hover:border-light-primary active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <Icon name="checklist" className="text-headline-lg text-light-on-primary-container shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Etapas del Recorrido</span>
              <span className="font-body text-body-md text-light-on-surface-variant">Seeonee y Flor Roja</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('mowgli')}
            className="h-full min-h-[88px] rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant p-gutter-lg hover:border-light-tertiary active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <Icon name="military_tech" className="text-headline-lg text-light-tertiary shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">Recorrido de Mowgli</span>
              <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                {snap.mowgli.lista} de {snap.mowgli.total} especialidades
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('manada')}
            className="h-full min-h-[88px] rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant p-gutter-lg hover:border-light-secondary active:scale-95 transition-transform duration-150 text-left flex items-center gap-gutter-md"
          >
            <Icon name="badge" className="text-headline-lg text-light-secondary shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg">{groupTitle}</span>
              <span className="font-body text-body-md text-light-on-surface-variant">Ficha, insignias y ANSI</span>
            </div>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm border-t border-light-outline-variant">
        <span className="font-label text-label-md text-light-on-surface-variant">
          Basado en el manual &ldquo;Recorrido para ser Lobato&rdquo; · ¡Siempre lo Mejor!
        </span>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onOpenLeader}
            className="min-h-[48px] px-gutter-md rounded-full text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
          >
            <Icon name="admin_panel_settings" />
            <span>Dirigentes</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
