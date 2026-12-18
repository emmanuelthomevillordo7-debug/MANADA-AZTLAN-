export type StageId = 'lobezno' | 'lobato' | 'estrella1' | 'estrella2';
export type BioId = 'baden-powell' | 'hermano-francisco' | 'historia-scout';
export type QuizMode = 'individual' | 'seisenas' | 'projector';
export type QuestionFormat = 'multiple' | 'boolean' | 'situation' | 'physical' | 'order' | 'match';

export type AppView =
  | 'home'
  | 'cuadro'
  | 'seisenas-setup'
  | 'quiz'
  | 'summary'
  | 'album'
  | 'review'
  | 'story'
  | 'glossary'
  | 'biography'
  | 'etapas'
  | 'mowgli'
  | 'manada'
  | 'guia';

export interface StageInfo {
  id: StageId;
  emoji: string;
  name: string;
  subtitle: string;
  badge: string;
  goalText?: string;
}

export interface ValueBadge {
  id: string;
  name: string;
  emoji: string;
  desc: string;
}

export interface SeisenaPreset {
  name: string;
  emoji: string;
  colorClass: string;
}

export interface StoryKeyword {
  word: string;
  def: string;
}

export interface StoryChapter {
  title: string;
  sourceRef: string;
  paragraphs: string[];
}

export interface StageStory {
  title: string;
  pill: string;
  keywords: StoryKeyword[];
  sections: string[];
  chapters?: StoryChapter[];
}

export interface ClassicStory {
  id: string;
  title: string;
  authorRef: string;
  summary: string;
  lesson: string;
  keywords: StoryKeyword[];
  chapters: StoryChapter[];
}

export type GlossaryTag =
  | 'Personaje'
  | 'Viejo Lobo'
  | 'Símbolo'
  | 'Lugar'
  | 'Tradición'
  | 'Nombre de Caza'
  | 'Referencia';

export interface GlossaryItem {
  emoji: string;
  name: string;
  tag: GlossaryTag | string;
  desc: string;
}

export interface BioFact {
  label: string;
  val: string;
}

export interface BioChapter {
  heading: string;
  body: string;
}

export interface Biography {
  emoji: string;
  title: string;
  subtitle?: string;
  facts: BioFact[];
  story: string;
  chapters?: BioChapter[];
  sources?: string[];
}

export interface MatchPair {
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  stage: StageId;
  topic: string;
  format: QuestionFormat;
  text: string;
  options?: string[];
  answer?: number;
  correctText?: string;
  steps?: string[];
  pairs?: MatchPair[];
  hint: string;
  explanation: string;
  revisar?: boolean;
}

export interface ExtraChallenge {
  value: string;
  place: string;
  action: string;
}

export interface AkelaEntry {
  cat: string;
  keywords: string[];
  q: string;
  a: string;
  source: string;
}

export type CuadroGroupId =
  | 'lobato'
  | 'seeonee'
  | 'flor-roja'
  | 'explorador'
  | 'cazador'
  | 'mowgli'
  | 'terminal';

export interface CuadroItem {
  id: string;
  group: CuadroGroupId;
  title: string;
  description?: string;
  presa?: string;
  done: boolean;
  date: string;
}

export interface LobatoFields {
  nombre: string;
  grupo: string;
  nombreSelva?: string;
  seisena?: string;
  cargo?: string;
  ingreso: string;
  nacimiento: string;
  telefono: string;
  paseTropa?: string;
}

export type MowgliStatus = 'pendiente' | 'curso' | 'lista';

export interface MowgliSpecialty {
  id: string;
  name: string;
  icon: string;
  status: MowgliStatus;
  detail: string;
  required: boolean;
}

export interface ReflectionEntry {
  text: string;
  date: string;
}

export interface AppState {
  nickname: string;
  selectedStage: StageId;
  voiceEnabled: boolean;
  timerEnabled: boolean;
  activeStages: Record<StageId, boolean>;
  questionsPerRound: number;
  totalPoints: number;
  stageProgress: Record<StageId, number>;
  specialsProgress: Record<BioId, number>;
  unlockedStages: Record<StageId, boolean>;
  unlockedValues: string[];
  missedIds: string[];
  topicMistakes: Record<string, number>;
  reflections: ReflectionEntry[];
  readChapters: string[];
  extraQuestions: QuizQuestion[];
  seisenaCount: number;
  aztlanStageTab: 'estrella1' | 'lobato' | 'estrella2' | 'terminal';
  lobatoFields: LobatoFields;
  cuadroItems: CuadroItem[];
  aztlanMowgli: MowgliSpecialty[];
}

export interface SeisenaTeam {
  name: string;
  emoji: string;
  colorClass: string;
  score: number;
  participations: number;
}

export interface QuizSession {
  mode: QuizMode;
  specialId: BioId | null;
  questions: QuizQuestion[];
  index: number;
  score: number;
  correctCount: number;
  heartsLeft: number;
  streak: number;
  maxStreak: number;
  hintUsedCurrent: boolean;
  hintsLeft: number;
  fiftyLeft: number;
  shuffledOptions: string[];
  eliminatedOptions: number[];
  paused: boolean;
  answeredCurrent: boolean;
  lastCorrect: boolean | null;
  lastBonus: number;
  retryMessage: string | null;
  hintShown: boolean;
  orderShuffled: string[];
  orderSelection: string[];
  matchLeftSelected: string | null;
  matchedPairs: string[];
  seisenas: SeisenaTeam[];
  currentSeisenaIdx: number;
  totalParticipations: number;
}
