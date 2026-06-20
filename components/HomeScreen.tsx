'use client';
import type { TopicCard, AppState } from '@/types';
import { getTodaysCards } from '@/lib/data';

export default function HomeScreen({
  appState,
  onCardSelect,
}: {
  appState: AppState;
  onCardSelect: (c: TopicCard) => void;
}) {
  const cards = getTodaysCards();
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long',
  });
  const talked = appState.talkedCardIds;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* ── Header ── */}
      <div className="px-5 pt-6 pb-2">
        <p style={{ fontSize: 11, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500, marginBottom: 4 }}>
          {today}
        </p>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#2D1B69', marginBottom: 4 }}>
          {"Today's topics"}
        </h2>
        <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>
          Tap a card that resonates. Your listener will be matched instantly.
        </p>
      </div>

      {/* ── Card count dots ── */}
      <div className="flex gap-2 px-5 py-3">
        {cards.map((c, i) => (
          <div
            key={i}
            style={{
              height: 4,
              flex: 1,
              borderRadius: 2,
              background: talked.includes(c.id) ? '#7C3AED' : '#EDE9FE',
              transition: 'background 0.4s',
            }}
          />
        ))}
      </div>

      {/* ── Cards horizontal scroll ── */}
      <div className="cards-scroll flex-1">
        {cards.map((card, idx) => {
          const done = talked.includes(card.id);
          return (
            <div
              key={card.id}
              className={`card-snap ${card.gradient} anim-fade-up`}
              style={{
                borderRadius: 20,
                padding: 24,
                minHeight: 280,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                animationDelay: `${idx * 0.08}s`,
                opacity: 0,
              }}
            >
              {/* Decorative circle */}
              <div
                style={{
                  position: 'absolute', top: -24, right: -24,
                  width: 96, height: 96, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.07)',
                }}
              />

              {/* Done badge */}
              {done && (
                <div
                  style={{
                    position: 'absolute', top: 16, right: 16,
                    background: '#10B981', borderRadius: 20,
                    padding: '4px 12px', fontSize: 11,
                    color: 'white', fontWeight: 600,
                  }}
                >
                  ✓ Talked
                </div>
              )}

              {/* Content */}
              <div>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{card.emoji}</div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                  {card.subtitle}
                </p>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: 'white', lineHeight: 1.3, marginBottom: 10 }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', lineHeight: 1.6 }}>
                  {card.description}
                </p>
              </div>

              {/* CTA */}
              <button
                onClick={() => onCardSelect(card)}
                className="anim-pulse"
                style={{
                  marginTop: 20,
                  width: '100%',
                  padding: '13px 0',
                  borderRadius: 12,
                  border: 'none',
                  background: done ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.95)',
                  color: done ? 'rgba(255,255,255,0.7)' : '#2D1B69',
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'transform 0.15s',
                  fontFamily: 'inherit',
                }}
                onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
                onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
              >
                {done ? 'Talk again →' : 'Talk about this →'}
              </button>
            </div>
          );
        })}
      </div>

      {/* ── Daily stats ── */}
      <div className="px-5 pb-5 pt-2">
        <div style={{ background: '#F3F0FF', borderRadius: 16, padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 20, fontWeight: 700, color: '#7C3AED' }}>{talked.length}</p>
            <p style={{ fontSize: 11, color: '#6B7280', marginTop: 2 }}>Talked today</p>
          </div>
          <div style={{ width: 1, height: 32, background: '#EDE9FE' }} />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 20, fontWeight: 700, color: '#7C3AED' }}>{appState.history.length}</p>
            <p style={{ fontSize: 11, color: '#6B7280', marginTop: 2 }}>Total calls</p>
          </div>
          <div style={{ width: 1, height: 32, background: '#EDE9FE' }} />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 20, fontWeight: 700, color: '#7C3AED' }}>🪙 {appState.totalCoins}</p>
            <p style={{ fontSize: 11, color: '#6B7280', marginTop: 2 }}>Coins</p>
          </div>
        </div>
      </div>
    </div>
  );
}
