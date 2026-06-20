'use client';
import { useEffect, useState } from 'react';
import type { TopicCard, Listener } from '@/types';
import { fmtSecs } from '@/lib/utils';

export default function CallScreen({
  card,
  listener,
  startedAt,
  initialCoins,
  onEndCall,
}: {
  card: TopicCard;
  listener: Listener;
  startedAt: number;
  initialCoins: number;
  onEndCall: (durationSecs: number, coinsSpent: number) => void;
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [startedAt]);

  const coinsPerSec = listener.ratePerMin / 60;
  const coinsSpent  = Math.ceil(elapsed * coinsPerSec);
  const coinsLeft   = Math.max(0, initialCoins - coinsSpent);

  function handleEnd() {
    onEndCall(elapsed, coinsSpent);
  }

  return (
    <div
      className="hero-grad flex flex-col items-center anim-fade-up"
      style={{ flex: 1, padding: '40px 24px 32px', opacity: 0 }}
    >
      {/* Status pill */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(16,185,129,0.18)', borderRadius: 20, padding: '6px 16px', marginBottom: 36 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', display: 'inline-block', boxShadow: '0 0 0 4px rgba(16,185,129,0.3)' }} />
        <span style={{ color: '#6EE7B7', fontSize: 13, fontWeight: 500 }}>Call connected</span>
      </div>

      {/* Avatar */}
      <div
        style={{
          width: 96, height: 96, borderRadius: '50%',
          background: listener.avatarColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 700, fontSize: 28,
          marginBottom: 14,
          border: '3px solid rgba(255,255,255,0.25)',
        }}
      >
        {listener.initials}
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 4 }}>{listener.name}</h2>
      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>{listener.city}</p>

      {/* Topic pill */}
      <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 20, padding: '5px 16px', marginBottom: 36 }}>
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>{card.emoji} {card.title}</span>
      </div>

      {/* Timer */}
      <div style={{ marginBottom: 12 }}>
        <p
          key={elapsed}
          style={{ fontSize: 52, fontWeight: 700, color: 'white', letterSpacing: '0.04em', textAlign: 'center', lineHeight: 1 }}
        >
          {fmtSecs(elapsed)}
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: 4 }}>duration</p>
      </div>

      {/* Coin counter */}
      <div style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 14, padding: '12px 28px', marginBottom: 48, textAlign: 'center' }}>
        <p style={{ fontSize: 22, fontWeight: 700, color: '#FDE68A' }}>🪙 {coinsLeft}</p>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{listener.ratePerMin} coins / min</p>
      </div>

      {/* End call */}
      <button
        onClick={handleEnd}
        style={{
          width: 72, height: 72, borderRadius: '50%',
          background: '#EF4444', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, cursor: 'pointer',
          boxShadow: '0 0 0 8px rgba(239,68,68,0.2)',
          transition: 'transform 0.15s',
        }}
        onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.92)')}
        onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        title="End call"
      >
        📵
      </button>
      <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, marginTop: 10 }}>Tap to end call</p>
    </div>
  );
}
