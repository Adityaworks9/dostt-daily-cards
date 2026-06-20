// ── Navigation ──────────────────────────────────────────────────────────────
export type Tab = 'today' | 'history' | 'experiment';

export type ViewState =
  | { screen: 'cards' }
  | { screen: 'listener-match'; card: TopicCard }
  | { screen: 'call'; card: TopicCard; listener: Listener; startedAt: number }
  | { screen: 'post-call'; card: TopicCard; listener: Listener; durationSecs: number }
  | { screen: 'celebration'; card: TopicCard };

// ── Content ──────────────────────────────────────────────────────────────────
export interface TopicCard {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;   // CSS class e.g. "card-grad-1"
  tags: string[];
}

export interface Listener {
  id: string;
  name: string;
  initials: string;
  city: string;
  rating: number;
  totalCalls: number;
  tags: string[];
  bio: string;
  languages: string[];
  ratePerMin: number;
  experience: string;
  avatarColor: string; // bg color for initials circle
}

// ── State ────────────────────────────────────────────────────────────────────
export interface CallRecord {
  id: string;
  cardId: string;
  cardTitle: string;
  cardEmoji: string;
  listenerName: string;
  date: string;           // ISO string
  durationMins: number;
  rating: number;
  tags: string[];
}

export interface AppState {
  talkedCardIds: string[];   // cards tapped today
  history: CallRecord[];     // all past call records
  totalCoins: number;        // coin balance
}

// ── Rating ────────────────────────────────────────────────────────────────────
export interface RatingTag {
  id: string;
  label: string;
  emoji: string;
}
