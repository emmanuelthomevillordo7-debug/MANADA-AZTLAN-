import { CUADRO_DESCRIPTIONS } from '../data/scoutContent';
import { DEFAULT_LOBATO_FIELDS, DEFAULT_STATE, INITIAL_CUADRO_ITEMS } from '../data/scoutData';
import type { AppState, CuadroGroupId, CuadroItem, StageId } from '../types/scout';

const QUIZ_KEY = 'lobato_quiz_state_v1';
const CUADRO_KEY = 'cuadro_adelanto_ansi_v1';

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function formatTodayDDMMYYYY(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${now.getFullYear()}`;
}

export function ddmmyyyyToIso(dateStr: string): string {
  if (dateStr && dateStr.includes('/')) {
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      const [dd, mm, yyyy] = parts;
      return `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
    }
  }
  return new Date().toISOString().slice(0, 10);
}

export function isoToDdmmyyyy(isoStr: string): string {
  if (!isoStr || !isoStr.includes('-')) return formatTodayDDMMYYYY();
  const [yyyy, mm, dd] = isoStr.split('-');
  return `${dd}/${mm}/${yyyy}`;
}

export function parseDDMMYYYY(str: string): Date | null {
  if (!str) return null;
  const parts = str.trim().split('/');
  if (parts.length !== 3) return null;
  const dd = Number(parts[0]);
  const mm = Number(parts[1]);
  const yyyy = Number(parts[2]);
  if (!Number.isInteger(dd) || !Number.isInteger(mm) || !Number.isInteger(yyyy)) return null;
  if (yyyy < 1900 || yyyy > 2100 || mm < 1 || mm > 12 || dd < 1 || dd > 31) return null;
  const dt = new Date(yyyy, mm - 1, dd);
  if (dt.getFullYear() !== yyyy || dt.getMonth() !== mm - 1 || dt.getDate() !== dd) return null;
  return dt;
}

export function calculateMonthsInPack(ingresoStr: string): number | null {
  const start = parseDDMMYYYY(ingresoStr);
  if (!start) return null;
  const now = new Date();
  const months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  const adjust = now.getDate() < start.getDate() ? -1 : 0;
  return Math.max(0, months + adjust);
}

export function estimatePaseTropa(nacimientoStr: string): string {
  const birth = parseDDMMYYYY(nacimientoStr);
  if (!birth) return '';
  const targetYear = birth.getFullYear() + 11;
  const dd = String(birth.getDate()).padStart(2, '0');
  const mm = String(birth.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${targetYear}`;
}

export const CUADRO_GROUP_LABELS: Record<CuadroGroupId, { tab: 'estrella1' | 'lobato' | 'estrella2' | 'terminal'; label: string }> = {
  lobato: { tab: 'lobato', label: 'Recorrido para ser Lobato' },
  seeonee: { tab: 'estrella1', label: 'Seeonee · Selva' },
  'flor-roja': { tab: 'estrella1', label: 'Flor Roja' },
  explorador: { tab: 'estrella2', label: 'Lobo Explorador' },
  cazador: { tab: 'estrella2', label: 'Lobo Cazador' },
  mowgli: { tab: 'estrella1', label: 'Recorrido de Mowgli' },
  terminal: { tab: 'terminal', label: 'Insignia Terminal: Lobo Rampante' },
};

export function computeSequentialUnlocks(
  stageProgress: Record<StageId, number>,
): Record<StageId, boolean> {
  const lobezno = true;
  const lobato = (stageProgress.lobezno || 0) >= 85;
  const estrella1 = lobato && (stageProgress.lobato || 0) >= 85;
  const estrella2 = estrella1 && (stageProgress.estrella1 || 0) >= 85;
  return { lobezno, lobato, estrella1, estrella2 };
}

export function loadAppState(): AppState {
  const fresh: AppState = JSON.parse(JSON.stringify(DEFAULT_STATE));
  try {
    const raw = localStorage.getItem(QUIZ_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      Object.assign(fresh, {
        ...fresh,
        ...parsed,
        stageProgress: { ...DEFAULT_STATE.stageProgress, ...(parsed.stageProgress || {}) },
        specialsProgress: { ...DEFAULT_STATE.specialsProgress, ...(parsed.specialsProgress || {}) },
        unlockedStages: { ...DEFAULT_STATE.unlockedStages, ...(parsed.unlockedStages || {}) },
        activeStages: { ...DEFAULT_STATE.activeStages, ...(parsed.activeStages || {}) },
        lobatoFields: { ...DEFAULT_LOBATO_FIELDS, ...(parsed.lobatoFields || {}) },
        extraQuestions: Array.isArray(parsed.extraQuestions) ? parsed.extraQuestions : [],
        reflections: Array.isArray(parsed.reflections) ? parsed.reflections : [],
        readChapters: Array.isArray(parsed.readChapters) ? parsed.readChapters : [],
        missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
        unlockedValues: Array.isArray(parsed.unlockedValues) ? parsed.unlockedValues : DEFAULT_STATE.unlockedValues,
        voiceEnabled: Boolean(parsed.voiceEnabled),
        timerEnabled: Boolean(parsed.timerEnabled),
        cuadroItems:
          Array.isArray(parsed.cuadroItems) && parsed.cuadroItems.length === INITIAL_CUADRO_ITEMS.length
            ? parsed.cuadroItems
            : INITIAL_CUADRO_ITEMS.map((i) => ({ ...i })),
      });
    }

    const cuadroRaw = localStorage.getItem(CUADRO_KEY);
    if (cuadroRaw) {
      const cuadro = JSON.parse(cuadroRaw);
      if (Array.isArray(cuadro.items)) {
        fresh.cuadroItems = fresh.cuadroItems.map((item: CuadroItem) => {
          const match = cuadro.items.find((ci: CuadroItem) => ci.id === item.id);
          return match ? { ...item, done: Boolean(match.done), date: match.date || '' } : item;
        });
      }
      if (cuadro.fields && typeof cuadro.fields === 'object') {
        fresh.lobatoFields = { ...fresh.lobatoFields, ...cuadro.fields };
      }
    }
  } catch {
    // Fallback cleanly to DEFAULT_STATE
  }

  fresh.cuadroItems = fresh.cuadroItems.map((item) => {
    const meta = CUADRO_DESCRIPTIONS[item.id];
    return meta
      ? { ...item, description: meta.description, presa: meta.presa }
      : item;
  });

  fresh.unlockedStages = computeSequentialUnlocks(fresh.stageProgress);

  return fresh;
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(QUIZ_KEY, JSON.stringify(state));
    localStorage.setItem(
      CUADRO_KEY,
      JSON.stringify({
        fields: state.lobatoFields,
        items: state.cuadroItems,
      }),
    );
  } catch {
    // Storage quota or unavailable
  }
}

export function getEtapasItems(items: CuadroItem[]) {
  return items.filter((item) => item.group !== 'mowgli');
}

export function getGroupCounts(items: CuadroItem[], groups: CuadroGroupId[]): { done: number; total: number } {
  const subset = items.filter((item) => groups.includes(item.group));
  return {
    done: subset.filter((i) => i.done).length,
    total: subset.length,
  };
}
