'use client';
import { useEffect } from 'react';
import type { TopicCard } from '@/types';
import { spawnConfetti } from '@/lib/utils';

export default function CelebrationModal({
  card,
  coinsSpent,
  onContinue,
}: {
  card: TopicCard;
  coinsSpent: number;
  onContinue: () => void;
}) {
  useEffect(() => {
    spawnConfetti();
  }, []);

  return (
    <div
      style={{
        position: 'absolute', inset: 0, zIndex: 60,
        background: 'rgba(45,27,105,0.92)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
      }}
    >
      <div
        className="anim-pop"
        style={{
          background: 'white', borderRadius: 24,
          padding: '32px 28px', textAlign: 'center',
          width: '100%', maxWidth: 340,
          opacity: 0,
        }}
      >
        <p style={{ fontSize: 56, marginBottom: 12 }}>🎉</p>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2D1B69', marginBottom: 6 }}>
          Great conversation!
        </h2>
        <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, marginBottom: 20 }}>
          You talked about <strong style={{ color: '#2D1B69' }}>{card.emoji} {card.title}</strong>.<br />
          Doing this regularly makes a real difference.
        </p>

        {/* Coins spent */}
        <div style={{ background: '#F3F0FF', borderRadius: 14, padding: '14px 0', marginBottom: 24 }}>
          <p style={{ fontSize: 26, fontWeight: 700, color: '#7C3AED' }}>🪙 {coinsSpent} coins used</p>
          <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>Card added to your talk history</p>
        </div>

        <button
          onClick={onContinue}
          style={{
            width: '100%', padding: '14px 0', borderRadius: 14, border: 'none',
            background: '#7C3AED', color: 'white', fontWeight: 600, fontSize: 15,
            cursor: 'pointer', fontFamily: 'inherit',
            transition: 'transform 0.15s',
          }}
          onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Back to today's cards →
        </button>
      </div>
    </div>
  );
}
