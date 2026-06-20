'use client';
import type { CallRecord } from '@/types';
import { formatDate } from '@/lib/utils';

const STAR_LABELS = ['', '★', '★★', '★★★', '★★★★', '★★★★★'];

export default function TalkHistory({ history }: { history: CallRecord[] }) {
  if (history.length === 0) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 32px', textAlign: 'center' }}>
        <p style={{ fontSize: 52, marginBottom: 16 }}>📋</p>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: '#2D1B69', marginBottom: 8 }}>No calls yet</h3>
        <p style={{ fontSize: 13, color: '#9CA3AF', lineHeight: 1.6 }}>
          Go to Today's Cards, pick a topic, and have your first conversation. It shows up here.
        </p>
      </div>
    );
  }

  const totalMins = history.reduce((s, r) => s + r.durationMins, 0);
  const avgRating = (history.reduce((s, r) => s + r.rating, 0) / history.length).toFixed(1);

  return (
    <div style={{ flex: 1, overflowY: 'auto' }}>
      {/* Summary */}
      <div style={{ padding: '20px 20px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2D1B69', marginBottom: 4 }}>Your talk history</h2>
        <p style={{ fontSize: 13, color: '#9CA3AF', marginBottom: 16 }}>{history.length} conversation{history.length !== 1 ? 's' : ''} so far</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
          {[
            { label: 'Total calls', value: String(history.length) },
            { label: 'Minutes talked', value: String(totalMins) },
            { label: 'Avg rating', value: `★ ${avgRating}` },
          ].map(s => (
            <div key={s.label} style={{ background: '#F3F0FF', borderRadius: 14, padding: '12px 8px', textAlign: 'center' }}>
              <p style={{ fontSize: 18, fontWeight: 700, color: '#7C3AED' }}>{s.value}</p>
              <p style={{ fontSize: 10, color: '#9CA3AF', marginTop: 3 }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* List */}
      <div style={{ padding: '0 20px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[...history].reverse().map((r, i) => (
          <div
            key={r.id}
            className="anim-fade-up"
            style={{
              background: 'white', border: '1px solid #EDE9FE',
              borderRadius: 16, padding: 14,
              animationDelay: `${i * 0.05}s`, opacity: 0,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: 28, flexShrink: 0 }}>{r.cardEmoji}</span>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#2D1B69', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {r.cardTitle}
                  </p>
                  <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>
                    with {r.listenerName} · {r.durationMins} min
                  </p>
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 8 }}>
                <p style={{ fontSize: 12, color: '#F59E0B', fontWeight: 600 }}>{STAR_LABELS[r.rating]}</p>
                <p style={{ fontSize: 10, color: '#D1D5DB', marginTop: 2 }}>{formatDate(r.date)}</p>
              </div>
            </div>
            {r.tags.length > 0 && (
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                {r.tags.slice(0, 3).map(t => (
                  <span key={t} style={{ fontSize: 10, background: '#F3F0FF', color: '#7C3AED', borderRadius: 20, padding: '2px 8px', fontWeight: 500 }}>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
