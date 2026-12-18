import { BIOGRAPHIES, STAGES, VALUES_BADGES } from '../data/scoutData';
import { CLASSIC_LIBRARY, EXPANDED_STAGE_STORIES } from '../data/scoutLibrary';
import type { AppState, BioId, CuadroGroupId, StageId } from '../types/scout';
import { getGroupCounts } from './storage';

export interface GroupProgress {
  id: CuadroGroupId;
  label: string;
  done: number;
  total: number;
  pct: number;
}

export interface StageQuizProgress {
  id: StageId;
  name: string;
  emoji: string;
  badge: string;
  pct: number;
  unlocked: boolean;
  passed85: boolean;
}

export interface SpecialQuizProgress {
  id: BioId;
  title: string;
  emoji: string;
  pct: number;
  passed85: boolean;
}

export interface RealProgressSnapshot {
  cuadro: {
    groups: GroupProgress[];
    done: number;
    total: number;
    pct: number;
  };
  currentStage: {
    groupId: CuadroGroupId | 'complete';
    label: string;
    subtitle: string;
    done: number;
    total: number;
    pct: number;
  };
  mowgli: {
    lista: number;
    curso: number;
    pendiente: number;
    total: number;
    pct: number;
  };
  quiz: {
    stages: StageQuizProgress[];
    stagesPassed85: number;
    stagesUnlocked: number;
    stagesAvgPct: number;
    specials: SpecialQuizProgress[];
    specialsAvgPct: number;
  };
  reading: {
    readStage: number;
    totalStage: number;
    readClassic: number;
    totalClassic: number;
    readTotal: number;
    totalChapters: number;
    pct: number;
  };
  values: {
    unlocked: number;
    total: number;
    pct: number;
  };
  extras: {
    totalPoints: number;
    extraQuestions: number;
    missedCount: number;
    reflectionsCount: number;
  };
  overallPct: number;
}

const ORDERED_GROUPS: Array<{ id: CuadroGroupId; label: string; stageTitle: string }> = [
  { id: 'lobato', label: 'Para ser Lobato', stageTitle: 'Lobezno · Recorrido para ser Lobato' },
  { id: 'seeonee', label: 'Seeonee', stageTitle: 'Primera Estrella · Seeonee' },
  { id: 'flor-roja', label: 'Flor Roja', stageTitle: 'Primera Estrella · Flor Roja' },
  { id: 'explorador', label: 'Lobo Explorador', stageTitle: 'Segunda Estrella · Lobo Explorador' },
  { id: 'cazador', label: 'Lobo Cazador', stageTitle: 'Segunda Estrella · Lobo Cazador' },
  { id: 'mowgli', label: 'Recorrido de Mowgli', stageTitle: 'Recorrido de Mowgli · Especialidades' },
  { id: 'terminal', label: 'Lobo Rampante', stageTitle: 'Insignia Terminal · Lobo Rampante' },
];

function pctOf(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((done / total) * 100);
}

export function computeRealProgress(state: AppState): RealProgressSnapshot {
  const groups: GroupProgress[] = ORDERED_GROUPS.map(({ id, label }) => {
    const counts = getGroupCounts(state.cuadroItems, [id]);
    return {
      id,
      label,
      done: counts.done,
      total: counts.total,
      pct: pctOf(counts.done, counts.total),
    };
  });

  const cuadroTotal = state.cuadroItems.length;
  const cuadroDone = state.cuadroItems.filter((i) => i.done).length;
  const cuadroPct = pctOf(cuadroDone, cuadroTotal);

  const firstIncompleteIdx = groups.findIndex((g) => g.done < g.total);
  const currentStage =
    firstIncompleteIdx === -1
      ? {
          groupId: 'complete' as const,
          label: '¡Recorrido completado!',
          subtitle: 'Todas las pruebas del Cuadro de Adelanto están marcadas.',
          done: cuadroDone,
          total: cuadroTotal,
          pct: cuadroPct,
        }
      : {
          groupId: groups[firstIncompleteIdx].id,
          label: ORDERED_GROUPS[firstIncompleteIdx].stageTitle,
          subtitle:
            groups[firstIncompleteIdx].done === 0
              ? `Siguiente etapa: ${groups[firstIncompleteIdx].total} prueba(s) pendientes.`
              : `Llevas ${groups[firstIncompleteIdx].done} de ${groups[firstIncompleteIdx].total}; te faltan ${
                  groups[firstIncompleteIdx].total - groups[firstIncompleteIdx].done
                }.`,
          done: groups[firstIncompleteIdx].done,
          total: groups[firstIncompleteIdx].total,
          pct: groups[firstIncompleteIdx].pct,
        };

  const mowgliLista = state.aztlanMowgli.filter((m) => m.status === 'lista').length;
  const mowgliCurso = state.aztlanMowgli.filter((m) => m.status === 'curso').length;
  const mowgliPendiente = state.aztlanMowgli.filter((m) => m.status === 'pendiente').length;
  const mowgliTotal = state.aztlanMowgli.length;
  const mowgliPct = pctOf(mowgliLista, mowgliTotal);

  const stages: StageQuizProgress[] = STAGES.map((st) => {
    const pct = Math.max(0, Math.min(100, Math.round(state.stageProgress[st.id] || 0)));
    return {
      id: st.id,
      name: st.name,
      emoji: st.emoji,
      badge: st.badge,
      pct,
      unlocked: Boolean(state.unlockedStages[st.id]),
      passed85: pct >= 85,
    };
  });

  const stagesPassed85 = stages.filter((s) => s.passed85).length;
  const stagesUnlocked = stages.filter((s) => s.unlocked).length;
  const stagesAvgPct =
    stages.length > 0 ? Math.round(stages.reduce((sum, s) => sum + s.pct, 0) / stages.length) : 0;

  const bioIds: BioId[] = ['baden-powell', 'hermano-francisco', 'historia-scout'];
  const specials: SpecialQuizProgress[] = bioIds.map((id) => {
    const bio = BIOGRAPHIES[id];
    const pct = Math.max(0, Math.min(100, Math.round(state.specialsProgress[id] || 0)));
    return {
      id,
      title: bio.title,
      emoji: bio.emoji,
      pct,
      passed85: pct >= 85,
    };
  });
  const specialsAvgPct =
    specials.length > 0
      ? Math.round(specials.reduce((sum, s) => sum + s.pct, 0) / specials.length)
      : 0;

  const readSet = new Set(state.readChapters || []);
  let totalStage = 0;
  let readStage = 0;
  STAGES.forEach((st) => {
    const story = EXPANDED_STAGE_STORIES[st.id];
    const chaptersCount = story?.chapters?.length || story?.sections?.length || 0;
    totalStage += chaptersCount;
    for (let i = 0; i < chaptersCount; i++) {
      if (readSet.has(`stage:${st.id}:${i}`)) readStage += 1;
    }
  });

  let totalClassic = 0;
  let readClassic = 0;
  CLASSIC_LIBRARY.forEach((c) => {
    const chaptersCount = c.chapters.length;
    totalClassic += chaptersCount;
    for (let i = 0; i < chaptersCount; i++) {
      if (readSet.has(`classic:${c.id}:${i}`)) readClassic += 1;
    }
  });

  const totalChapters = totalStage + totalClassic;
  const readTotal = readStage + readClassic;
  const readingPct = pctOf(readTotal, totalChapters);

  const valuesTotal = VALUES_BADGES.length;
  const valuesUnlocked = state.unlockedValues.filter((id) =>
    VALUES_BADGES.some((b) => b.id === id),
  ).length;
  const valuesPct = pctOf(valuesUnlocked, valuesTotal);

  const overallPct = Math.round((cuadroPct + stagesAvgPct + mowgliPct + readingPct) / 4);

  return {
    cuadro: {
      groups,
      done: cuadroDone,
      total: cuadroTotal,
      pct: cuadroPct,
    },
    currentStage,
    mowgli: {
      lista: mowgliLista,
      curso: mowgliCurso,
      pendiente: mowgliPendiente,
      total: mowgliTotal,
      pct: mowgliPct,
    },
    quiz: {
      stages,
      stagesPassed85,
      stagesUnlocked,
      stagesAvgPct,
      specials,
      specialsAvgPct,
    },
    reading: {
      readStage,
      totalStage,
      readClassic,
      totalClassic,
      readTotal,
      totalChapters,
      pct: readingPct,
    },
    values: {
      unlocked: valuesUnlocked,
      total: valuesTotal,
      pct: valuesPct,
    },
    extras: {
      totalPoints: state.totalPoints,
      extraQuestions: state.extraQuestions.length,
      missedCount: state.missedIds.length,
      reflectionsCount: state.reflections.length,
    },
    overallPct,
  };
}

export function buildProgressTextReport(state: AppState, snap: RealProgressSnapshot): string {
  const displayName =
    state.nickname.trim() || state.lobatoFields.nombre?.trim() || 'Lobato';
  const groupName = state.lobatoFields.grupo?.trim() || 'Sin grupo asignado';
  const seisena = state.lobatoFields.seisena?.trim() || 'Sin asignar';
  const lines: string[] = [
    'RECORRIDO DEL LOBATO · RESUMEN DE AVANCE REAL',
    `Lobato/Gacela: ${displayName}`,
    `Grupo: ${groupName} · Seisena: ${seisena}`,
    `Avance general: ${snap.overallPct}%`,
    `Puntos positivos acumulados: ${snap.extras.totalPoints} pts`,
    '',
    `ETAPA ACTUAL: ${snap.currentStage.label} (${snap.currentStage.done}/${snap.currentStage.total})`,
    `CUADRO DE ADELANTO: ${snap.cuadro.done}/${snap.cuadro.total} (${snap.cuadro.pct}%)`,
    ...snap.cuadro.groups.map((g) => `  - ${g.label}: ${g.done}/${g.total} (${g.pct}%)`),
    '',
    `QUIZ (Meta 85% para avanzar): ${snap.quiz.stagesPassed85}/4 etapas superadas`,
    ...snap.quiz.stages.map(
      (s) =>
        `  - ${s.name}: ${s.pct}% ${s.passed85 ? '[Meta lograda]' : s.unlocked ? '[En curso]' : '[Bloqueada]'}`,
    ),
    ...snap.quiz.specials.map((sp) => `  - ${sp.title}: ${sp.pct}%`),
    '',
    `ESPECIALIDADES MOWGLI: ${snap.mowgli.lista}/${snap.mowgli.total} listas (${snap.mowgli.curso} en curso)`,
    `INSIGNIAS DE VALORES: ${snap.values.unlocked}/${snap.values.total}`,
    `LECTURA (Cuentos + Biblioteca): ${snap.reading.readTotal}/${snap.reading.totalChapters} capítulos (${snap.reading.pct}%)`,
    `RETOS EXTRA AGREGADOS: ${snap.extras.extraQuestions}`,
    `RETOS POR REPASAR: ${snap.extras.missedCount}`,
    `REFLEXIONES GUARDADAS: ${snap.extras.reflectionsCount}`,
    '',
    '¡Siempre lo Mejor!',
  ];
  return lines.join('\n');
}
