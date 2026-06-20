import type { TopicCard, Listener, RatingTag } from '@/types';

// ── 18 Topic Cards ────────────────────────────────────────────────────────────
export const ALL_CARDS: TopicCard[] = [
  // Career
  {
    id: 'career-1', emoji: '😟',
    title: "Am I falling behind?",
    subtitle: "Career anxiety",
    description: "Everyone around me seems to be growing faster. I feel stuck and don't know if I'm making the right choices.",
    gradient: 'card-grad-1',
    tags: ['career', 'anxiety', 'comparison'],
  },
  {
    id: 'career-2', emoji: '😶',
    title: "Work feels meaningless",
    subtitle: "Purpose at work",
    description: "I show up every day, do my job — but I feel nothing. I don't know what I'm actually working toward.",
    gradient: 'card-grad-5',
    tags: ['career', 'purpose', 'burnout'],
  },
  {
    id: 'career-3', emoji: '😮‍💨',
    title: "Office politics are draining me",
    subtitle: "Workplace stress",
    description: "It's not the work — it's the environment. The politics, the constant performance. I'm exhausted.",
    gradient: 'card-grad-6',
    tags: ['career', 'stress', 'workplace'],
  },
  // Family
  {
    id: 'family-1', emoji: '🏠',
    title: "My parents don't understand me",
    subtitle: "Family expectations",
    description: "They want one thing, I want another. Every conversation turns into an argument. I love them but I feel alone.",
    gradient: 'card-grad-4',
    tags: ['family', 'expectations', 'conflict'],
  },
  {
    id: 'family-2', emoji: '💍',
    title: "Pressure to get married",
    subtitle: "Independence vs tradition",
    description: "Relatives ask at every gathering. Parents bring it up daily. I'm not ready, but I don't know how to say that.",
    gradient: 'card-grad-1',
    tags: ['family', 'marriage', 'independence'],
  },
  {
    id: 'family-3', emoji: '🪞',
    title: "Always being compared",
    subtitle: "Family comparisons",
    description: '"Why can\'t you be like your cousin?" I\'m so tired of being measured against everyone else.',
    gradient: 'card-grad-3',
    tags: ['family', 'comparison', 'self-worth'],
  },
  // Relationships
  {
    id: 'rel-1', emoji: '🌑',
    title: "Lonely even around people",
    subtitle: "Loneliness",
    description: "I'm surrounded by people — friends, family, colleagues. But there's this hollow feeling that doesn't go away.",
    gradient: 'card-grad-6',
    tags: ['loneliness', 'connection', 'friendship'],
  },
  {
    id: 'rel-2', emoji: '🤝',
    title: "This friendship feels one-sided",
    subtitle: "Friendship",
    description: "I always reach out first. I always make the effort. I'm starting to wonder if this friendship is even real.",
    gradient: 'card-grad-2',
    tags: ['friendship', 'loneliness', 'connection'],
  },
  {
    id: 'rel-3', emoji: '💔',
    title: "My relationship feels off",
    subtitle: "Romantic relationships",
    description: "Something has shifted between us. I can feel it but I don't know how to talk about it without making things worse.",
    gradient: 'card-grad-4',
    tags: ['relationship', 'communication', 'love'],
  },
  // Self
  {
    id: 'self-1', emoji: '🧭',
    title: "I don't know what I want",
    subtitle: "Life direction",
    description: "I'm at a crossroads and every path seems wrong. How do other people figure out what they actually want from life?",
    gradient: 'card-grad-3',
    tags: ['purpose', 'direction', 'self-discovery'],
  },
  {
    id: 'self-2', emoji: '🎭',
    title: "I feel like a fraud",
    subtitle: "Imposter syndrome",
    description: "I got the job. I got the promotion. But I'm waiting for the day someone figures out I don't actually belong here.",
    gradient: 'card-grad-5',
    tags: ['career', 'self-worth', 'confidence'],
  },
  {
    id: 'self-3', emoji: '😰',
    title: "Scared of failing again",
    subtitle: "Fear of failure",
    description: "Last time I tried, it didn't work out. Now I'm frozen. I want to try again but the fear feels bigger than the dream.",
    gradient: 'card-grad-1',
    tags: ['fear', 'confidence', 'growth'],
  },
  // Mental health
  {
    id: 'mental-1', emoji: '🌀',
    title: "I can't stop overthinking",
    subtitle: "Anxiety",
    description: "My brain won't quiet down. I replay conversations, worry about tomorrow, analyse everything. It's exhausting.",
    gradient: 'card-grad-2',
    tags: ['anxiety', 'overthinking', 'stress'],
  },
  {
    id: 'mental-2', emoji: '👻',
    title: "I feel invisible",
    subtitle: "Self-worth",
    description: "I talk and people don't listen. I achieve and nobody notices. I'm starting to wonder if I matter to anyone.",
    gradient: 'card-grad-3',
    tags: ['self-worth', 'loneliness', 'confidence'],
  },
  {
    id: 'mental-3', emoji: '🔋',
    title: "Burnt out but can't stop",
    subtitle: "Burnout",
    description: "I'm running on empty. But if I stop, everything falls apart. I don't know how to rest without feeling guilty.",
    gradient: 'card-grad-4',
    tags: ['burnout', 'stress', 'work-life'],
  },
  // Finance
  {
    id: 'finance-1', emoji: '💸',
    title: "Money stress keeps me up",
    subtitle: "Financial anxiety",
    description: "Bills, EMIs, savings targets I'm nowhere near. I wake up at 3 AM calculating numbers. I don't know how to make it stop.",
    gradient: 'card-grad-6',
    tags: ['finance', 'anxiety', 'stress'],
  },
  {
    id: 'finance-2', emoji: '📊',
    title: "Behind financially at my age",
    subtitle: "Financial comparison",
    description: "My peers are buying homes, investing, planning futures. I'm just trying to make it to the end of the month.",
    gradient: 'card-grad-2',
    tags: ['finance', 'comparison', 'self-worth'],
  },
  {
    id: 'finance-3', emoji: '🏦',
    title: "I don't know how to save",
    subtitle: "Financial guidance",
    description: "Nobody taught me about money. I earn okay but I have nothing saved. I feel ashamed but I don't know where to start.",
    gradient: 'card-grad-5',
    tags: ['finance', 'guidance', 'growth'],
  },
];

// ── 8 Listeners ───────────────────────────────────────────────────────────────
export const LISTENERS: Listener[] = [
  {
    id: 'l1', name: 'Priya Sharma', initials: 'PS', city: 'Mumbai',
    rating: 4.9, totalCalls: 1247, experience: '3 years',
    tags: ['relationship', 'family', 'loneliness', 'love', 'friendship', 'communication'],
    bio: 'I help people navigate the messy, beautiful complexity of human relationships — romantic, family, or friend.',
    languages: ['Hindi', 'English', 'Marathi'],
    ratePerMin: 6, avatarColor: '#7C3AED',
  },
  {
    id: 'l2', name: 'Rahul Kumar', initials: 'RK', city: 'Delhi',
    rating: 4.8, totalCalls: 983, experience: '2 years',
    tags: ['career', 'workplace', 'comparison', 'finance', 'confidence', 'anxiety'],
    bio: 'Ex-corporate consultant. I understand career anxiety from the inside. I\'ve been exactly where you are.',
    languages: ['Hindi', 'English'],
    ratePerMin: 7, avatarColor: '#1D4ED8',
  },
  {
    id: 'l3', name: 'Meera Gupta', initials: 'MG', city: 'Bengaluru',
    rating: 4.9, totalCalls: 2103, experience: '5 years',
    tags: ['anxiety', 'overthinking', 'burnout', 'stress', 'self-worth', 'confidence'],
    bio: 'Certified counsellor specialising in anxiety and overthinking. I\'ve helped 2,000+ people find mental quiet.',
    languages: ['Hindi', 'English', 'Kannada'],
    ratePerMin: 8, avatarColor: '#065F46',
  },
  {
    id: 'l4', name: 'Arjun Reddy', initials: 'AR', city: 'Hyderabad',
    rating: 4.7, totalCalls: 756, experience: '2 years',
    tags: ['purpose', 'direction', 'self-discovery', 'growth', 'fear'],
    bio: 'Life transitions specialist. I help people who feel stuck find clarity about what comes next.',
    languages: ['Telugu', 'Hindi', 'English'],
    ratePerMin: 6, avatarColor: '#9A3412',
  },
  {
    id: 'l5', name: 'Anjali Nair', initials: 'AN', city: 'Kochi',
    rating: 4.8, totalCalls: 1456, experience: '4 years',
    tags: ['family', 'marriage', 'independence', 'expectations', 'conflict'],
    bio: 'Family dynamics are my speciality. I understand the unique pressures of Indian family life deeply.',
    languages: ['Malayalam', 'Hindi', 'English'],
    ratePerMin: 6, avatarColor: '#6D28D9',
  },
  {
    id: 'l6', name: 'Kiran Patel', initials: 'KP', city: 'Ahmedabad',
    rating: 4.7, totalCalls: 891, experience: '3 years',
    tags: ['career', 'self-worth', 'comparison', 'burnout', 'work-life'],
    bio: 'I specialise in helping high-achievers who secretly feel like they don\'t belong. You belong here.',
    languages: ['Gujarati', 'Hindi', 'English'],
    ratePerMin: 7, avatarColor: '#1F2937',
  },
  {
    id: 'l7', name: 'Deepa Pillai', initials: 'DP', city: 'Chennai',
    rating: 4.9, totalCalls: 1789, experience: '4 years',
    tags: ['loneliness', 'friendship', 'connection', 'self-worth', 'confidence'],
    bio: 'I help people who feel alone in a crowd. You deserve real, meaningful connection.',
    languages: ['Tamil', 'English', 'Hindi'],
    ratePerMin: 6, avatarColor: '#14532D',
  },
  {
    id: 'l8', name: 'Vivek Tiwari', initials: 'VT', city: 'Pune',
    rating: 4.8, totalCalls: 634, experience: '2 years',
    tags: ['finance', 'stress', 'work-life', 'career', 'guidance', 'anxiety'],
    bio: 'Financial wellness coach. I help people separate money stress from self-worth — they are not the same thing.',
    languages: ['Hindi', 'English', 'Marathi'],
    ratePerMin: 7, avatarColor: '#4C1D95',
  },
];

// ── Rating tags ───────────────────────────────────────────────────────────────
export const RATING_TAGS: RatingTag[] = [
  { id: 'genuine',         label: 'Genuine',          emoji: '💚' },
  { id: 'supportive',      label: 'Supportive',        emoji: '🤝' },
  { id: 'empathetic',      label: 'Empathetic',        emoji: '❤️' },
  { id: 'insightful',      label: 'Insightful',        emoji: '✨' },
  { id: 'non-judgemental', label: 'Non-judgemental',   emoji: '🙏' },
  { id: 'light-touch',     label: 'Made me laugh',     emoji: '😊' },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Returns 3 cards for today, cycling through ALL_CARDS by day-of-year. */
export function getTodaysCards(): TopicCard[] {
  const today    = new Date();
  const start    = new Date(today.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((today.getTime() - start.getTime()) / 86_400_000);
  const offset   = (dayOfYear * 3) % ALL_CARDS.length;

  const cards: TopicCard[] = [];
  for (let i = 0; i < 3; i++) {
    cards.push(ALL_CARDS[(offset + i) % ALL_CARDS.length]);
  }
  return cards;
}

/** Returns up to 3 listeners whose tags overlap most with the card's tags. */
export function getMatchedListeners(card: TopicCard): Listener[] {
  return LISTENERS
    .map(l => ({
      l,
      score: l.tags.filter(t => card.tags.includes(t)).length,
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(x => x.l);
}
