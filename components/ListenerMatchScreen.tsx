'use client';
import type { TopicCard, Listener } from '@/types';
import { getMatchedListeners } from '@/lib/data';

export default function ListenerMatchScreen({
  card,
  onConnect,
  onBack,
}: {
  card: TopicCard;
  onConnect: (l: Listener) => void;
  onBack: () => void;
}) {
  const listeners = getMatchedListeners(card);

  return (
    <div className="flex flex-col flex-1 overflow-y-auto anim-fade-up" style={{ opacity: 0 }}>
      {/* ── Card preview ── */}
      <div
        className={card.gradient}
        style={{ padding: '20px 20px 24px', position: 'relative', overflow: 'hidden' }}
      >
        <button
          onClick={onBack}
          style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 20,
            padding: '6px 14px', color: 'white', fontSize: 13, fontWeight: 500,
            cursor: 'pointer', marginBottom: 16, fontFamily: 'inherit',
          }}
        >
          ← Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 32 }}>{card.emoji}</span>
          <div>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {card.subtitle}
            </p>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>{card.title}</h3>
          </div>
        </div>
      </div>

      {/* ── Listener list ── */}
      <div style={{ padding: '20px 20px 0' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#2D1B69', marginBottom: 4 }}>
          Matched listeners
        </h2>
        <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 20, lineHeight: 1.5 }}>
          These listeners know this topic well. They{"'"}re ready for you right now.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {listeners.map((l, i) => (
            <div
              key={l.id}
              className="anim-fade-up"
              style={{
                background: 'white',
                border: '1px solid #EDE9FE',
                borderRadius: 16,
                padding: 16,
                animationDelay: `${i * 0.07}s`,
                opacity: 0,
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                {/* Avatar */}
                <div
                  style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: l.avatarColor,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: 15, flexShrink: 0,
                  }}
                >
                  {l.initials}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <p style={{ fontSize: 15, fontWeight: 600, color: '#2D1B69' }}>{l.name}</p>
                    <span style={{ fontSize: 11, color: '#6B7280' }}>{l.city}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
                    <span style={{ fontSize: 12, color: '#F59E0B', fontWeight: 600 }}>★ {l.rating}</span>
                    <span style={{ fontSize: 11, color: '#9CA3AF' }}>{l.totalCalls.toLocaleString()} calls</span>
                    <span style={{ fontSize: 11, color: '#9CA3AF' }}>{l.experience}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#7C3AED' }}>{l.ratePerMin}</p>
                  <p style={{ fontSize: 10, color: '#9CA3AF' }}>coins/min</p>
                </div>
              </div>

              {/* Bio */}
              <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.55, marginBottom: 10 }}>{l.bio}</p>

              {/* Languages */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                {l.languages.map(lang => (
                  <span
                    key={lang}
                    style={{ fontSize: 11, background: '#F3F0FF', color: '#7C3AED', borderRadius: 20, padding: '3px 10px', fontWeight: 500 }}
                  >
                    {lang}
                  </span>
                ))}
              </div>

              {/* Connect button */}
              <button
                onClick={() => onConnect(l)}
                style={{
                  width: '100%', padding: '12px 0', borderRadius: 12, border: 'none',
                  background: '#7C3AED', color: 'white', fontWeight: 600, fontSize: 14,
                  cursor: 'pointer', transition: 'transform 0.15s, opacity 0.15s',
                  fontFamily: 'inherit',
                }}
                onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
                onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
              >
                Connect now →
              </button>
            </div>
          ))}
        </div>
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}
