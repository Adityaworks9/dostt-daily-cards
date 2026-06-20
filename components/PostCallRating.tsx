'use client';
import { useState } from 'react';
import type { TopicCard, Listener } from '@/types';
import { RATING_TAGS } from '@/lib/data';
import { fmtSecs } from '@/lib/utils';

export default function PostCallRating({
  card,
  listener,
  durationSecs,
  onSubmit,
  onSkip,
}: {
  card: TopicCard;
  listener: Listener;
  durationSecs: number;
  onSubmit: (stars: number, tags: string[]) => void;
  onSkip: () => void;
}) {
  const [stars,    setStars]    = useState(0);
  const [hovering, setHovering] = useState(0);
  const [chosen,   setChosen]   = useState<Set<string>>(new Set());

  const LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Amazing!'];
  const active = hovering || stars;

  function toggle(id: string) {
    setChosen(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }

  return (
    <div
      className="anim-slide-up"
      style={{
        position: 'absolute', inset: 0, zIndex: 50,
        background: 'rgba(45,27,105,0.88)',
        display: 'flex', alignItems: 'flex-end',
        opacity: 0,
      }}
    >
      <div
        style={{
          width: '100%',
          background: 'white',
          borderRadius: '24px 24px 0 0',
          padding: '8px 24px 40px',
        }}
      >
        {/* Handle */}
        <div style={{ width: 40, height: 4, background: '#EDE9FE', borderRadius: 2, margin: '12px auto 20px' }} />

        {/* Listener info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div
            style={{
              width: 52, height: 52, borderRadius: '50%',
              background: listener.avatarColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 700, fontSize: 16, flexShrink: 0,
            }}
          >
            {listener.initials}
          </div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#2D1B69' }}>{listener.name}</p>
            <p style={{ fontSize: 12, color: '#9CA3AF' }}>{card.emoji} {card.title} · {fmtSecs(durationSecs)}</p>
          </div>
        </div>

        <h3 style={{ fontSize: 17, fontWeight: 700, color: '#2D1B69', textAlign: 'center', marginBottom: 4 }}>
          How was your call?
        </h3>
        <p style={{ fontSize: 12, color: '#9CA3AF', textAlign: 'center', marginBottom: 20 }}>
          Your rating helps {listener.name.split(' ')[0]} improve
        </p>

        {/* Stars */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 8 }}>
          {[1,2,3,4,5].map(s => (
            <button
              key={s}
              onClick={() => setStars(s)}
              onMouseEnter={() => setHovering(s)}
              onMouseLeave={() => setHovering(0)}
              style={{ fontSize: 36, background: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.1s', padding: 2 }}
              onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.88)')}
              onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {s <= active ? '⭐' : '☆'}
            </button>
          ))}
        </div>

        {stars > 0 && (
          <p style={{ textAlign: 'center', fontSize: 13, fontWeight: 600, color: '#7C3AED', marginBottom: 16 }}>
            {LABELS[stars]}
          </p>
        )}
        {stars === 0 && <div style={{ height: 32 }} />}

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
          {RATING_TAGS.map(tag => {
            const sel = chosen.has(tag.id);
            return (
              <button
                key={tag.id}
                onClick={() => toggle(tag.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '7px 14px', borderRadius: 20, border: 'none',
                  background: sel ? '#7C3AED' : '#F3F0FF',
                  color: sel ? 'white' : '#2D1B69',
                  fontSize: 12, fontWeight: 500, cursor: 'pointer',
                  transition: 'all 0.15s', fontFamily: 'inherit',
                }}
              >
                {tag.emoji} {tag.label}
              </button>
            );
          })}
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={onSkip}
            style={{
              flex: 1, padding: '13px 0', borderRadius: 12,
              border: '1px solid #EDE9FE', background: 'white',
              color: '#9CA3AF', fontSize: 14, fontWeight: 500,
              cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            Skip
          </button>
          <button
            onClick={() => onSubmit(stars || 4, Array.from(chosen))}
            style={{
              flex: 2, padding: '13px 0', borderRadius: 12, border: 'none',
              background: '#7C3AED', color: 'white', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'transform 0.15s',
            }}
            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Submit rating
          </button>
        </div>
      </div>
    </div>
  );
}
