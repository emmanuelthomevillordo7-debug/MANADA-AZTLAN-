import { useEffect, useState } from 'react';
import { ASSETS } from '../data/scoutData';
import {
  ANSI_SPECIALTIES_GUIDE,
  ANSI_SPECIALTY_STEPS,
  BP_1916_SPECIALTIES_GUIDE,
  BP_1916_SPECIALTY_RULES,
  CARGO_OPTIONS,
  SEISENA_COLOR_OPTIONS,
  STAGES_GUIDE,
} from '../data/scoutGuides';
import type { AppState, CuadroGroupId, LobatoFields } from '../types/scout';
import { speakText } from '../utils/speech';
import {
  calculateMonthsInPack,
  ddmmyyyyToIso,
  estimatePaseTropa,
  getGroupCounts,
  isoToDdmmyyyy,
} from '../utils/storage';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

const ETAPAS_TABS: Array<{ id: AppState['aztlanStageTab']; label: string; groups: Array<{ id: CuadroGroupId; title: string }> }> = [
  {
    id: 'estrella1',
    label: '1ª Est.',
    groups: [
      { id: 'seeonee', title: 'Seeonee · Selva' },
      { id: 'flor-roja', title: 'Flor Roja' },
    ],
  },
  {
    id: 'lobato',
    label: 'Lobato',
    groups: [{ id: 'lobato', title: 'Recorrido para ser Lobato' }],
  },
  {
    id: 'estrella2',
    label: '2ª Est.',
    groups: [
      { id: 'explorador', title: 'Lobo Explorador' },
      { id: 'cazador', title: 'Lobo Cazador' },
    ],
  },
  {
    id: 'terminal',
    label: 'Terminal',
    groups: [{ id: 'terminal', title: 'Insignia Terminal: Lobo Rampante' }],
  },
];

interface EtapasViewProps {
  state: AppState;
  onChangeTab: (tab: AppState['aztlanStageTab']) => void;
  onToggleItem: (id: string) => void;
  onGoCuadro: () => void;
  onOpenGuia: () => void;
}

export function EtapasView({ state, onChangeTab, onToggleItem, onGoCuadro, onOpenGuia }: EtapasViewProps) {
  const [guideOpen, setGuideOpen] = useState(true);
  const etapasOnly = state.cuadroItems.filter((i) => i.group !== 'mowgli');
  const totalDone = etapasOnly.filter((i) => i.done).length;
  const activeTabDef = ETAPAS_TABS.find((t) => t.id === state.aztlanStageTab) || ETAPAS_TABS[0];

  const matchingGuides =
    state.aztlanStageTab === 'terminal'
      ? STAGES_GUIDE.filter((g) => g.id === 'mowgli' || g.id === 'senda')
      : STAGES_GUIDE.filter((g) => g.id === state.aztlanStageTab);

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-primary-container">Etapas del Recorrido</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Toca cualquier prueba para registrar o actualizar su entrega (sincronizado con el Cuadro de Adelanto).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-mono text-mono-md text-on-warning-container bg-warning-container px-gutter-md py-gutter-xs rounded-full tabular-nums">
              {totalDone} / {etapasOnly.length} pruebas
            </span>
            <button
              type="button"
              onClick={onOpenGuia}
              className="min-h-[44px] px-gutter-md rounded-full bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary/40 font-label text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
            >
              <Icon name="menu_book" className="text-lg" />
              <span>Guía completa</span>
            </button>
            <button
              type="button"
              onClick={onGoCuadro}
              className="min-h-[44px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-high whitespace-nowrap"
            >
              Ver tablero completo
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-gutter-sm">
          {ETAPAS_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onChangeTab(t.id)}
              className={`min-h-[48px] px-gutter-lg rounded-full font-headline text-label-lg border transition-transform duration-150 active:scale-95 whitespace-nowrap ${
                state.aztlanStageTab === t.id
                  ? 'bg-light-primary text-light-on-primary border-light-primary shadow-sm'
                  : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guía integrada de la etapa seleccionada */}
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setGuideOpen((o) => !o)}
          className="w-full p-gutter-md md:p-gutter-lg text-left flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low transition-colors"
        >
          <div className="flex items-center gap-gutter-sm min-w-0">
            <Icon name="help_outline" className="text-light-tertiary text-headline-md shrink-0" />
            <div className="min-w-0">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                ¿Cómo obtener esta etapa?
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant truncate">
                Requisitos, insignias que se entregan y referencia ANSI / BP 1916
              </p>
            </div>
          </div>
          <Icon name={guideOpen ? 'expand_less' : 'expand_more'} className="text-headline-md text-light-on-surface-variant shrink-0" />
        </button>

        {guideOpen && (
          <div className="px-gutter-md md:px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-md">
            {matchingGuides.map((guide) => (
              <div key={guide.id} className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
                  <div>
                    <span className="font-label text-xs text-light-tertiary">
                      {guide.phase} · {guide.badgeName}
                    </span>
                    <h3 className="font-headline text-label-lg text-light-on-surface">{guide.title}</h3>
                    <p className="font-body text-xs text-light-on-surface-variant mt-0.5">
                      {guide.durationOrAge} · {guide.placement}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(guide.summarySpeech, true, true)}
                    className="min-h-[40px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface font-label text-xs inline-flex items-center gap-1 whitespace-nowrap hover:bg-light-surface-container-high"
                  >
                    <Icon name="volume_up" className="text-base" />
                    <span>Escuchar</span>
                  </button>
                </div>
                <ul className="flex flex-col gap-1">
                  {guide.howToEarn.map((step, idx) => (
                    <li key={idx} className="font-body text-sm text-light-on-surface flex items-start gap-2">
                      <Icon name="check_circle" className="text-light-secondary text-base shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-body text-sm text-light-on-surface-variant bg-light-surface-container-low rounded-lg p-gutter-sm">
                  <strong className="font-headline text-light-on-surface">Se entrega:</strong>{' '}
                  {guide.insigniasDelivered.join(' · ')}
                </p>
                <span className="font-label text-xs text-light-on-surface-variant">
                  Fuente: {guide.sourceRef}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-gutter-lg">
        {activeTabDef.groups.map((grp) => {
          const groupItems = state.cuadroItems.filter((i) => i.group === grp.id);
          const doneCount = groupItems.filter((i) => i.done).length;
          const allDone = doneCount === groupItems.length;
          return (
            <div
              key={grp.id}
              className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">{grp.title}</h2>
                <span
                  className={`px-gutter-md py-gutter-xs rounded-full font-mono text-mono-md tabular-nums ${
                    allDone
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  {doneCount}/{groupItems.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm items-stretch">
                {groupItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleItem(item.id)}
                    className={`h-full min-h-[72px] rounded-lg p-gutter-md border-2 text-left flex items-center justify-between gap-gutter-md transition-transform duration-150 active:scale-[0.99] ${
                      item.done
                        ? 'bg-light-surface-container-low border-light-outline-variant hover:border-success'
                        : 'bg-light-surface-container-lowest border-light-secondary hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-md min-w-0">
                      <Icon
                        name={item.done ? 'check_circle' : 'radio_button_unchecked'}
                        filled={item.done}
                        className={`text-headline-md shrink-0 ${item.done ? 'text-success' : 'text-light-on-surface-variant'}`}
                      />
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <span className="font-headline text-label-lg text-light-on-surface">{item.title}</span>
                        {item.presa && (
                          <span className="font-label text-xs text-light-tertiary">
                            Presa: {item.presa}
                          </span>
                        )}
                        {item.description && (
                          <span className="font-body text-sm text-light-on-surface-variant leading-snug">
                            {item.description}
                          </span>
                        )}
                        <span className="font-label text-xs text-light-on-surface-variant tabular-nums pt-0.5">
                          {item.done ? `Entregado: ${item.date}` : 'Pendiente · toca para registrar'}
                        </span>
                      </div>
                    </div>
                    <Icon
                      name={item.done ? 'edit_calendar' : 'add_circle'}
                      className="text-light-on-surface-variant shrink-0"
                    />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

interface MowgliViewProps {
  state: AppState;
  onCycleStatus: (id: string) => void;
  onOpenGuia: () => void;
}

export function MowgliView({ state, onCycleStatus, onOpenGuia }: MowgliViewProps) {
  const [guideMode, setGuideMode] = useState<'ansi' | 'bp'>('ansi');
  const doneCount = state.aztlanMowgli.filter((m) => m.status === 'lista').length;
  const badgeStyles = {
    lista: { cls: 'bg-success-container text-on-success-container', text: 'Lista' },
    curso: { cls: 'bg-warning-container text-on-warning-container', text: 'En curso' },
    pendiente: { cls: 'bg-light-surface-container text-light-on-surface-variant', text: 'Pendiente' },
  };

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div className="rounded-xl bg-light-tertiary text-light-on-tertiary p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-md opacity-90">Especialidades</span>
            <h1 className="font-headline text-headline-lg">Recorrido de Mowgli</h1>
            <p className="font-body text-body-lg opacity-95">
              Completa las 6 áreas de especialidad. Ecología y Seguridad y Rescate son clave para tu Lobo Rampante.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGuia}
            className="min-h-[44px] px-gutter-lg rounded-full bg-light-surface-container-lowest text-light-on-surface font-headline text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
          >
            <Icon name="menu_book" className="text-lg" />
            <span>Guía completa</span>
          </button>
        </div>
        <div className="pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm border-t border-light-on-tertiary/20">
          <span className="font-headline text-label-lg">Progreso total</span>
          <span className="font-mono text-mono-md tabular-nums">
            {doneCount} de {state.aztlanMowgli.length} entregadas
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        {state.aztlanMowgli.map((item) => {
          const st = badgeStyles[item.status] || badgeStyles.pendiente;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onCycleStatus(item.id)}
              className={`h-full min-h-[88px] rounded-xl p-gutter-lg border-2 text-left flex items-center justify-between gap-gutter-md transition-transform duration-150 active:scale-[0.99] ${
                item.required && item.status !== 'lista'
                  ? 'bg-light-surface-container-lowest border-light-secondary shadow-sm'
                  : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <span
                  className={`w-12 h-12 rounded-full inline-flex items-center justify-center shrink-0 ${
                    item.status === 'lista'
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  <Icon name={item.icon} />
                </span>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-headline text-title-lg text-light-on-surface">{item.name}</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">{item.detail}</span>
                </div>
              </div>
              <span className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md shrink-0 whitespace-nowrap ${st.cls}`}>
                {st.text}
              </span>
            </button>
          );
        })}
      </div>

      {/* Guía integrada de especialidades ANSI vs BP 1916 */}
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              ¿Cómo obtener las especialidades?
            </h2>
            <p className="font-body text-sm text-light-on-surface-variant">
              Sinodal, aprox. 3 meses de práctica y servicio · Compara el plan ANSI actual con el Manual de BP (1916).
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            <button
              type="button"
              onClick={() => setGuideMode('ansi')}
              className={`min-h-[40px] px-gutter-md rounded-full font-headline text-xs border whitespace-nowrap ${
                guideMode === 'ansi'
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container text-light-on-surface border-light-outline-variant'
              }`}
            >
              ANSI actual
            </button>
            <button
              type="button"
              onClick={() => setGuideMode('bp')}
              className={`min-h-[40px] px-gutter-md rounded-full font-headline text-xs border whitespace-nowrap ${
                guideMode === 'bp'
                  ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                  : 'bg-light-surface-container text-light-on-surface border-light-outline-variant'
              }`}
            >
              Comparativa BP 1916
            </button>
          </div>
        </div>

        {guideMode === 'ansi' ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="rounded-lg bg-warning-container/70 border border-sun-gold p-gutter-md font-body text-sm text-on-warning-container tabular-nums">
              <strong className="font-headline">Lobo Rampante requiere mínimo 9 especialidades:</strong>{' '}
              1 Deportes · 1 Expresión y Comunicación · 1 Ciencia y Tecnología · 2 Humanidades · 2 Ecología · 2 Seguridad y Rescate.
            </div>
            <ol className="flex flex-col gap-1.5">
              {ANSI_SPECIALTY_STEPS.map((step, idx) => (
                <li key={idx} className="font-body text-sm text-light-on-surface flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-light-on-primary-container shrink-0 w-5">{idx + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-sm pt-gutter-xs">
              {ANSI_SPECIALTIES_GUIDE.map((area) => (
                <div key={area.id} className="rounded-lg bg-light-surface-container-low p-gutter-md border border-light-outline-variant/60 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-label-md text-light-on-surface">{area.name}</span>
                    <span className="font-mono text-xs text-light-tertiary tabular-nums">mín. {area.requiredForRampante}</span>
                  </div>
                  <p className="font-body text-xs text-light-on-surface-variant">{area.examples.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            <ul className="flex flex-col gap-1.5">
              {BP_1916_SPECIALTY_RULES.map((rule, idx) => (
                <li key={idx} className="font-body text-sm text-light-on-surface flex items-start gap-2">
                  <Icon name="auto_stories" className="text-light-secondary text-base shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {BP_1916_SPECIALTIES_GUIDE.map((grp) => (
                <div key={grp.id} className="rounded-lg bg-light-surface-container-low p-gutter-md border border-light-outline-variant/60 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-label-md text-light-on-surface">
                      {grp.roman}: {grp.name}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full border text-xs font-label ${grp.accentClass}`}>
                      {grp.colorName.replace('Insignia ', '')}
                    </span>
                  </div>
                  <p className="font-body text-xs text-light-on-surface-variant">{grp.description}</p>
                  <p className="font-body text-xs text-light-on-surface pt-1">
                    {grp.items.map((i) => i.name).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

interface ManadaProfileViewProps {
  state: AppState;
  onSaveProfile: (nickname: string, fields: LobatoFields) => void;
  onGoCuadro: () => void;
  onOpenGuia: () => void;
}

export function ManadaProfileView({ state, onSaveProfile, onGoCuadro, onOpenGuia }: ManadaProfileViewProps) {
  const [editing, setEditing] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);
  const [draftNickname, setDraftNickname] = useState(state.nickname);
  const [draftFields, setDraftFields] = useState<LobatoFields>(state.lobatoFields);

  useEffect(() => {
    if (!editing) {
      setDraftNickname(state.nickname);
      setDraftFields(state.lobatoFields);
    }
  }, [editing, state.lobatoFields, state.nickname]);

  const seeonee = getGroupCounts(state.cuadroItems, ['seeonee']);
  const flor = getGroupCounts(state.cuadroItems, ['flor-roja']);
  const terminal = getGroupCounts(state.cuadroItems, ['terminal']);
  const displayName = state.nickname.trim() || state.lobatoFields.nombre.trim() || 'Lobato sin nombre';

  const monthsInPack = calculateMonthsInPack(state.lobatoFields.ingreso);
  const monthsDisplay = monthsInPack !== null ? `${monthsInPack} / 24 meses` : 'Sin fecha de ingreso';
  const monthsPct = monthsInPack !== null ? Math.min(100, Math.round((monthsInPack / 24) * 100)) : 0;
  const effectivePase = state.lobatoFields.paseTropa?.trim() || estimatePaseTropa(state.lobatoFields.nacimiento) || 'Por definir';
  const seisenaMeta = SEISENA_COLOR_OPTIONS.find((c) => c.name === state.lobatoFields.seisena);

  const handleStartEdit = () => {
    setDraftNickname(state.nickname);
    setDraftFields({ ...state.lobatoFields });
    setSavedMsg(false);
    setEditing(true);
  };

  const handleCancelEdit = () => {
    setEditing(false);
    setDraftNickname(state.nickname);
    setDraftFields({ ...state.lobatoFields });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draftNickname.trim(), {
      ...draftFields,
      nombre: draftFields.nombre.trim(),
      grupo: draftFields.grupo.trim(),
      nombreSelva: (draftFields.nombreSelva || '').trim(),
      telefono: draftFields.telefono.trim(),
      paseTropa: (draftFields.paseTropa || '').trim(),
    });
    setEditing(false);
    setSavedMsg(true);
    window.setTimeout(() => setSavedMsg(false), 3500);
  };

  const handleDateChange = (key: 'ingreso' | 'nacimiento' | 'paseTropa', isoVal: string) => {
    setDraftFields((prev) => ({
      ...prev,
      [key]: isoVal ? isoToDdmmyyyy(isoVal) : '',
    }));
  };

  const badges = [
    {
      title: 'Seeonee',
      status: seeonee.done === seeonee.total ? 'Obtenida' : `${seeonee.done} de ${seeonee.total}`,
      icon: 'pets',
      obtained: seeonee.done === seeonee.total && seeonee.total > 0,
    },
    {
      title: 'Flor Roja',
      status: flor.done === flor.total ? 'Obtenida' : `${flor.done} de ${flor.total}`,
      icon: 'local_fire_department',
      obtained: flor.done === flor.total && flor.total > 0,
    },
    {
      title: 'Rampante',
      status:
        terminal.total > 0 && terminal.done === terminal.total
          ? 'Obtenida'
          : `${terminal.done} de ${terminal.total}`,
      icon: 'workspace_premium',
      obtained: terminal.total > 0 && terminal.done === terminal.total,
    },
  ];

  return (
    <section className="flex flex-col gap-gutter-xl">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border-2 border-light-on-surface p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <SafeImage
              src={ASSETS.wolfEmblem}
              alt="Emblema de la Manada"
              fallbackIcon="pets"
              className="w-20 h-20 rounded-full object-cover border-2 border-sun-gold shrink-0"
            />
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-light-on-primary-container">{displayName}</h1>
              <p className="font-body text-body-md text-light-on-surface-variant flex flex-wrap items-center gap-1.5">
                {state.lobatoFields.nombreSelva?.trim() && (
                  <>
                    <strong className="font-headline text-light-on-surface">{state.lobatoFields.nombreSelva.trim()}</strong>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{state.lobatoFields.cargo || 'Lobato'}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  {seisenaMeta && <span className={`w-2.5 h-2.5 rounded-full inline-block ${seisenaMeta.dotClass}`} aria-hidden="true" />}
                  <span>{seisenaMeta ? seisenaMeta.note : 'Seisena sin asignar'}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{state.lobatoFields.grupo || 'Grupo sin asignar'}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            {!editing && (
              <button
                type="button"
                onClick={handleStartEdit}
                className="min-h-[48px] px-gutter-lg rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg inline-flex items-center gap-gutter-xs whitespace-nowrap"
              >
                <Icon name="edit" className="text-lg" />
                <span>Editar ficha</span>
              </button>
            )}
            <button
              type="button"
              onClick={onGoCuadro}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md whitespace-nowrap"
            >
              Ver en Cuadro
            </button>
          </div>
        </div>

        {savedMsg && (
          <div className="rounded-lg bg-success-container text-on-success-container border border-success px-gutter-md py-gutter-sm font-label text-label-md inline-flex items-center gap-gutter-xs self-start">
            <Icon name="check_circle" className="text-lg" />
            <span>¡Ficha guardada!</span>
          </div>
        )}

        {editing ? (
          <form onSubmit={handleSave} className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Apodo Scout</span>
                <input
                  type="text"
                  maxLength={32}
                  value={draftNickname}
                  onChange={(e) => setDraftNickname(e.target.value)}
                  placeholder="Ej. Colmillo Alegre"
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Nombre completo</span>
                <input
                  type="text"
                  maxLength={60}
                  value={draftFields.nombre}
                  onChange={(e) => setDraftFields((p) => ({ ...p, nombre: e.target.value }))}
                  placeholder="Nombre del Lobato o Gacela"
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Nombre de Selva</span>
                <input
                  type="text"
                  maxLength={40}
                  value={draftFields.nombreSelva || ''}
                  onChange={(e) => setDraftFields((p) => ({ ...p, nombreSelva: e.target.value }))}
                  placeholder="Ej. Pukeena, Rikki, Karela"
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Grupo Scout</span>
                <input
                  type="text"
                  maxLength={60}
                  value={draftFields.grupo}
                  onChange={(e) => setDraftFields((p) => ({ ...p, grupo: e.target.value }))}
                  placeholder="Ej. Grupo Scout 12"
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Cargo en la Manada</span>
                <select
                  value={draftFields.cargo || 'Lobato'}
                  onChange={(e) => setDraftFields((p) => ({ ...p, cargo: e.target.value }))}
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                >
                  {CARGO_OPTIONS.map((cargo) => (
                    <option key={cargo} value={cargo}>{cargo}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Teléfono de contacto</span>
                <input
                  type="tel"
                  maxLength={24}
                  value={draftFields.telefono}
                  onChange={(e) => setDraftFields((p) => ({ ...p, telefono: e.target.value }))}
                  placeholder="Ej. 55 1234 5678"
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-mono text-mono-md focus:outline-none focus:border-light-primary"
                />
              </label>
            </div>

            {/* Selector visual de color de Seisena (7 oficiales ANSI) */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Seisena (colores oficiales ANSI)
              </span>
              <div className="flex flex-wrap gap-2">
                {SEISENA_COLOR_OPTIONS.map((opt) => {
                  const selected = draftFields.seisena === opt.name;
                  return (
                    <button
                      key={opt.name}
                      type="button"
                      onClick={() => setDraftFields((p) => ({ ...p, seisena: opt.name }))}
                      className={`min-h-[42px] px-gutter-md rounded-full border inline-flex items-center gap-2 font-label text-sm transition-colors ${
                        selected
                          ? 'bg-light-primary text-light-on-primary border-light-primary shadow-sm'
                          : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${opt.dotClass}`} aria-hidden="true" />
                      <span>{opt.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Fecha de ingreso</span>
                <input
                  type="date"
                  value={draftFields.ingreso ? ddmmyyyyToIso(draftFields.ingreso) : ''}
                  onChange={(e) => handleDateChange('ingreso', e.target.value)}
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-mono text-mono-md focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">Fecha de nacimiento</span>
                <input
                  type="date"
                  value={draftFields.nacimiento ? ddmmyyyyToIso(draftFields.nacimiento) : ''}
                  onChange={(e) => handleDateChange('nacimiento', e.target.value)}
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-mono text-mono-md focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Pase a Tropa est. (opcional)
                </span>
                <input
                  type="date"
                  value={draftFields.paseTropa ? ddmmyyyyToIso(draftFields.paseTropa) : ''}
                  onChange={(e) => handleDateChange('paseTropa', e.target.value)}
                  className="min-h-[46px] px-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-mono text-mono-md focus:outline-none focus:border-light-primary"
                />
                <span className="font-body text-xs text-light-on-surface-variant">
                  Si se deja vacío se estima a los 11 años ({estimatePaseTropa(draftFields.nacimiento) || 'sin fecha'}).
                </span>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={handleCancelEdit}
                className="min-h-[46px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="min-h-[46px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm inline-flex items-center gap-gutter-xs"
              >
                <Icon name="save" className="text-lg" />
                <span>Guardar cambios</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Nombre completo</span>
              <span className="font-body text-body-md font-medium text-light-on-surface">
                {state.lobatoFields.nombre || 'Por completar'}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Fecha de ingreso</span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {state.lobatoFields.ingreso || 'Por definir'}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Nacimiento</span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {state.lobatoFields.nacimiento || 'Por definir'}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Pase a Tropa est.</span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">{effectivePase}</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Nombre de Selva</span>
              <span className="font-body text-body-md text-light-on-surface">
                {state.lobatoFields.nombreSelva?.trim() || 'Aún por otorgar'}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Cargo</span>
              <span className="font-body text-body-md text-light-on-surface">{state.lobatoFields.cargo || 'Lobato'}</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Seisena</span>
              <span className="font-body text-body-md text-light-on-surface inline-flex items-center gap-1.5">
                {seisenaMeta && <span className={`w-3 h-3 rounded-full inline-block ${seisenaMeta.dotClass}`} aria-hidden="true" />}
                <span>{seisenaMeta ? seisenaMeta.note : 'Por asignar'}</span>
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Teléfono</span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {state.lobatoFields.telefono || 'Por completar'}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">Insignias del Recorrido</h2>
          <button
            type="button"
            onClick={onOpenGuia}
            className="min-h-[42px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-sm inline-flex items-center gap-1"
          >
            <Icon name="menu_book" className="text-base" />
            <span>Ver cómo obtenerlas</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
          {badges.map((b) => (
            <div
              key={b.title}
              className={`h-full rounded-xl p-gutter-lg border-2 text-center flex flex-col items-center justify-between gap-gutter-sm ${
                b.obtained
                  ? 'bg-light-surface-container-lowest border-sun-gold shadow-sm'
                  : 'bg-light-surface-container-lowest border-light-outline-variant'
              }`}
            >
              <span
                className={`w-14 h-14 rounded-full inline-flex items-center justify-center ${
                  b.obtained
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface-variant'
                }`}
              >
                <Icon name={b.icon} filled={b.obtained} className="text-headline-md" />
              </span>
              <span className="font-headline text-title-lg text-light-on-surface">{b.title}</span>
              <span
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md tabular-nums ${
                  b.obtained
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-light-surface-container text-light-on-surface-variant'
                }`}
              >
                {b.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-on-surface">Tiempo en la Manada (Registro ANSI)</h2>
          <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums">{monthsDisplay}</span>
        </div>
        <div className="w-full h-4 rounded-full bg-light-surface-container overflow-hidden border border-light-outline-variant">
          <div className="h-full bg-light-secondary rounded-full transition-all duration-200" style={{ width: `${monthsPct}%` }} />
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Calculado automáticamente desde tu fecha de ingreso · &ldquo;Tú y yo somos de la misma sangre&rdquo;
        </p>
      </div>
    </section>
  );
}
