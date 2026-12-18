import { useState } from 'react';
import {
  ANSI_SPECIALTIES_GUIDE,
  ANSI_SPECIALTY_STEPS,
  BP_1916_SPECIALTIES_GUIDE,
  BP_1916_SPECIALTY_RULES,
  BP_FAULTS_REMEDIES,
  STAGES_GUIDE,
} from '../data/scoutGuides';
import type { AppView } from '../types/scout';
import { speakText } from '../utils/speech';
import { Icon } from './Icon';
import { ModalHeader, ModalShell } from './ModalShell';

export type GuiaTab = 'etapas' | 'ansi' | 'bp';

interface GuiaAdelantoContentProps {
  initialTab?: GuiaTab;
  compact?: boolean;
}

const TABS: Array<{ id: GuiaTab; label: string; icon: string }> = [
  { id: 'etapas', label: 'Etapas del Recorrido', icon: 'route' },
  { id: 'ansi', label: 'Especialidades ANSI', icon: 'military_tech' },
  { id: 'bp', label: 'Comparativa BP 1916', icon: 'history_edu' },
];

export function GuiaAdelantoContent({ initialTab = 'etapas', compact = false }: GuiaAdelantoContentProps) {
  const [activeTab, setActiveTab] = useState<GuiaTab>(initialTab);
  const [expandedStageId, setExpandedStageId] = useState<string>('lobezno');

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Selector de pestañas */}
      <div className="flex flex-wrap gap-gutter-sm" role="tablist" aria-label="Secciones de la Guía de Adelanto">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[46px] px-gutter-lg rounded-full font-headline text-label-md md:text-label-lg border inline-flex items-center gap-gutter-xs transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-light-primary text-light-on-primary border-light-primary shadow-sm'
                  : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
              }`}
            >
              <Icon name={tab.icon} className="text-lg" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ETAPAS DEL RECORRIDO */}
      {activeTab === 'etapas' && (
        <div className="flex flex-col gap-gutter-md">
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Los 3 momentos del Adelanto Progresivo en la Manada
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Preparación al ingreso · Vida en la sección (Seeonee, Flor Roja, Lobo Explorador, Lobo Cazador y Mowgli) · Preparación al futuro (Senda para Ser Scout).
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {STAGES_GUIDE.map((stage) => {
              const isOpen = !compact || expandedStageId === stage.id;
              return (
                <article
                  key={stage.id}
                  className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedStageId((prev) => (prev === stage.id ? '' : stage.id))}
                    className={`w-full p-gutter-md md:p-gutter-lg text-left flex items-start justify-between gap-gutter-md ${
                      compact ? 'hover:bg-light-surface-container-low transition-colors' : 'cursor-default'
                    }`}
                  >
                    <div className="flex items-start gap-gutter-md min-w-0">
                      <span className="font-mono text-title-lg tabular-nums text-light-on-primary-container shrink-0 pt-0.5">
                        {stage.order}
                      </span>
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <span className="font-label text-xs text-light-tertiary uppercase tracking-wide">
                          {stage.phase} · {stage.badgeName}
                        </span>
                        <h3 className="font-headline text-title-lg text-light-on-surface">{stage.title}</h3>
                        <p className="font-body text-sm text-light-on-surface-variant">
                          {stage.durationOrAge} · {stage.placement}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-gutter-xs shrink-0">
                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(stage.summarySpeech, true, true);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            speakText(stage.summarySpeech, true, true);
                          }
                        }}
                        aria-label={`Escuchar resumen de ${stage.title}`}
                        className="min-w-[40px] min-h-[40px] rounded-full bg-light-tertiary-container text-light-on-tertiary-container inline-flex items-center justify-center hover:opacity-90"
                      >
                        <Icon name="volume_up" className="text-lg" />
                      </span>
                      {compact && (
                        <Icon
                          name={isOpen ? 'expand_less' : 'expand_more'}
                          className="text-light-on-surface-variant text-headline-md"
                        />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-gutter-md md:px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant/70 flex flex-col gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-headline text-label-md text-light-on-surface">
                          ¿Cómo se obtiene esta etapa?
                        </span>
                        <ul className="flex flex-col gap-gutter-xs">
                          {stage.howToEarn.map((step, idx) => (
                            <li key={idx} className="font-body text-body-md text-light-on-surface flex items-start gap-gutter-sm">
                              <Icon name="check_circle" className="text-light-secondary text-lg shrink-0 mt-0.5" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
                        <span className="font-headline text-label-md text-light-on-primary-container">
                          Insignias y reconocimientos que se entregan
                        </span>
                        <p className="font-body text-body-md text-light-on-surface">
                          {stage.insigniasDelivered.join(' · ')}
                        </p>
                      </div>

                      <p className="font-label text-xs text-light-on-surface-variant">
                        Fuente: {stage.sourceRef}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ESPECIALIDADES ANSI ACTUAL */}
      {activeTab === 'ansi' && (
        <div className="flex flex-col gap-gutter-lg">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs max-w-2xl">
                <span className="font-label text-xs text-light-tertiary uppercase tracking-wide">
                  Recorrido de Mowgli · Guía ANSI actual
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  ¿Cómo obtener una especialidad?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Las especialidades te ayudan a servir a tu comunidad y desarrollar talentos reales con acompañamiento de un sinodal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakText(ANSI_SPECIALTY_STEPS.join(' '), true, true)}
                className="min-h-[44px] px-gutter-md rounded-full bg-light-tertiary text-light-on-tertiary font-headline text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
              >
                <Icon name="volume_up" className="text-lg" />
                <span>Escuchar pasos</span>
              </button>
            </div>

            <ol className="flex flex-col gap-gutter-sm">
              {ANSI_SPECIALTY_STEPS.map((step, idx) => (
                <li key={idx} className="font-body text-body-md text-light-on-surface flex items-start gap-gutter-sm">
                  <span className="font-mono text-sm tabular-nums font-bold text-light-on-primary-container shrink-0 w-6">
                    {idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {/* Escala de colores ANSI */}
            <div className="pt-gutter-sm border-t border-light-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              <div className="rounded-lg bg-amber-100 border border-amber-300 p-gutter-sm text-amber-950">
                <div className="font-headline text-label-md">1ª · Amarillo</div>
                <div className="font-body text-xs">Primer nivel</div>
              </div>
              <div className="rounded-lg bg-emerald-100 border border-emerald-300 p-gutter-sm text-emerald-950">
                <div className="font-headline text-label-md">2ª · Verde</div>
                <div className="font-body text-xs">Segundo nivel</div>
              </div>
              <div className="rounded-lg bg-red-100 border border-red-300 p-gutter-sm text-red-950">
                <div className="font-headline text-label-md">3ª · Rojo</div>
                <div className="font-body text-xs">Tercer nivel</div>
              </div>
              <div className="rounded-lg bg-light-surface-container border border-light-outline-variant p-gutter-sm text-light-on-surface">
                <div className="font-headline text-label-md">4ª · Certificado</div>
                <div className="font-body text-xs">No sustituye insignia</div>
              </div>
            </div>
          </div>

          {/* Requisitos exactos Lobo Rampante */}
          <div className="rounded-xl bg-warning-container/70 border border-sun-gold p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <Icon name="workspace_premium" className="text-on-warning-container text-headline-md shrink-0" />
              <h3 className="font-headline text-title-lg text-on-warning-container">
                Mínimo para la Insignia Terminal Lobo Rampante (9 especialidades)
              </h3>
            </div>
            <p className="font-body text-body-md text-on-warning-container tabular-nums">
              1 Deportes · 1 Expresión y Comunicación · 1 Ciencia y Tecnología · 2 Humanidades · 2 Ecología · 2 Seguridad y Rescate.
            </p>
            <span className="font-label text-xs text-on-warning-container/80">
              Fuente: ANSI «Tu labor en la Manada de Lobatos», pp. 32–33
            </span>
          </div>

          {/* Las 6 áreas ANSI */}
          <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-gutter-md`}>
            {ANSI_SPECIALTIES_GUIDE.map((area) => (
              <article
                key={area.id}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm shadow-sm"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-light-surface-container text-light-tertiary inline-flex items-center justify-center shrink-0">
                    <Icon name={area.icon} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-headline text-title-lg text-light-on-surface leading-tight">{area.name}</h3>
                    <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      Lobo Rampante: mín. {area.requiredForRampante}
                    </span>
                  </div>
                </div>
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  {area.examples.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: COMPARATIVA BP 1916 */}
      {activeTab === 'bp' && (
        <div className="flex flex-col gap-gutter-lg">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs max-w-2xl">
                <span className="font-label text-xs text-light-secondary uppercase tracking-wide">
                  Manual de Lobatos · Baden-Powell (1916)
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Esquema clásico de 4 grupos y 12 especialidades
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Conoce cómo nacieron las insignias de especialidad originales para compararlas con las 6 áreas actuales de ANSI.
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakText(BP_1916_SPECIALTY_RULES.join(' '), true, true)}
                className="min-h-[44px] px-gutter-md rounded-full bg-light-secondary text-light-on-secondary font-headline text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
              >
                <Icon name="volume_up" className="text-lg" />
                <span>Escuchar reglas BP</span>
              </button>
            </div>
            <ul className="flex flex-col gap-gutter-xs">
              {BP_1916_SPECIALTY_RULES.map((rule, idx) => (
                <li key={idx} className="font-body text-body-md text-light-on-surface flex items-start gap-gutter-sm">
                  <Icon name="auto_stories" className="text-light-secondary text-lg shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {BP_1916_SPECIALTIES_GUIDE.map((group) => (
              <article
                key={group.id}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-sm"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <span className="font-label text-xs text-light-on-surface-variant uppercase tracking-wide">
                      {group.roman} · {group.colorName}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">{group.name}</h3>
                    <p className="font-body text-sm text-light-on-surface-variant mt-0.5">{group.description}</p>
                  </div>
                  <span className={`px-gutter-sm py-1 rounded-full border text-xs font-label shrink-0 ${group.accentClass}`}>
                    {group.colorName.replace('Insignia ', '')}
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  {group.items.map((item) => (
                    <div key={item.name} className="flex flex-col gap-1">
                      <div className="font-headline text-label-lg text-light-on-surface">{item.name}</div>
                      <p className="font-body text-xs text-light-tertiary">{item.summary}</p>
                      <ul className="flex flex-col gap-0.5">
                        {item.requirements.map((req, rIdx) => (
                          <li key={rIdx} className="font-body text-sm text-light-on-surface-variant">
                            — {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Diagrama de faltas y remedios BP */}
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-sm overflow-x-auto">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Diagrama de BP: ¿qué fortalece cada especialidad?
              </h3>
              <p className="font-body text-sm text-light-on-surface-variant">
                Resumen del esquema de Baden-Powell (Manual de Lobatos, pp. 114–115 · ANSI p. 32).
              </p>
            </div>
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b-2 border-light-outline-variant text-light-on-surface-variant font-label text-xs uppercase">
                  <th className="py-2 pr-3">Tendencia a mejorar</th>
                  <th className="py-2 pr-3">Causa</th>
                  <th className="py-2 pr-3">Educación</th>
                  <th className="py-2 pr-3">Remedio</th>
                  <th className="py-2">Especialidades</th>
                </tr>
              </thead>
              <tbody>
                {BP_FAULTS_REMEDIES.map((row) => (
                  <tr key={row.remedy} className="border-b border-light-outline-variant/60 font-body text-sm text-light-on-surface">
                    <td className="py-2.5 pr-3">{row.faults}</td>
                    <td className="py-2.5 pr-3 text-light-on-surface-variant">{row.cause}</td>
                    <td className="py-2.5 pr-3 font-label text-xs">{row.education}</td>
                    <td className="py-2.5 pr-3 font-headline text-xs text-light-on-primary-container">{row.remedy}</td>
                    <td className="py-2.5">{row.bpSpecialties}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

interface GuiaViewProps {
  onNavigate: (view: AppView) => void;
}

export function GuiaView({ onNavigate }: GuiaViewProps) {
  return (
    <section className="flex flex-col gap-gutter-xl">
      <div className="rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-md text-light-tertiary">
              Manual ANSI · Manual de Lobatos BP 1916
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-primary-container">
              Guía de Adelanto y Especialidades
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Consulta paso a paso cómo alcanzar cada etapa del recorrido y cómo ganar tus especialidades hoy en ANSI, comparadas con el esquema original de Baden-Powell.
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('etapas')}
              className="min-h-[44px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-high whitespace-nowrap"
            >
              Ir a Etapas
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mowgli')}
              className="min-h-[44px] px-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-high whitespace-nowrap"
            >
              Ir a Mowgli
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cuadro')}
              className="min-h-[44px] px-gutter-md rounded-full bg-light-primary text-light-on-primary font-headline text-label-md whitespace-nowrap"
            >
              Abrir Cuadro
            </button>
          </div>
        </div>
      </div>

      <GuiaAdelantoContent initialTab="etapas" />
    </section>
  );
}

interface GuiaQuickModalProps {
  open: boolean;
  onClose: () => void;
  onOpenFullGuia: () => void;
}

export function GuiaQuickModal({ open, onClose, onOpenFullGuia }: GuiaQuickModalProps) {
  return (
    <ModalShell open={open} onClose={onClose} maxWidth="max-w-4xl">
      <ModalHeader
        title="Guía de Adelanto y Especialidades"
        subtitle="Consulta rápida · ANSI actual y comparativa BP 1916"
        leading={<Icon name="menu_book" className="text-headline-md text-light-on-primary-container" />}
        onClose={onClose}
        closeLabel="Cerrar guía de adelanto"
      />
      <div className="max-h-[60vh] overflow-y-auto pr-1">
        <GuiaAdelantoContent initialTab="ansi" compact />
      </div>
      <footer className="mt-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[46px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md whitespace-nowrap"
        >
          Cerrar
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenFullGuia();
          }}
          className="min-h-[46px] px-gutter-xl rounded-full bg-light-primary text-light-on-primary font-headline text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
        >
          <span>Ver guía completa</span>
          <Icon name="arrow_forward" className="text-lg" />
        </button>
      </footer>
    </ModalShell>
  );
}
