'use client';

const METRICS = [
  { icon: '📈', label: 'North star',          value: 'D7 retention', sub: 'users returning on day 7' },
  { icon: '🎯', label: 'Target',              value: '15% → 25%',    sub: 'D7 lift within 60 days' },
  { icon: '📞', label: 'Leading indicator',   value: 'Day-1 calls',  sub: '40% higher with cards' },
  { icon: '⏱️', label: 'Session quality',     value: '+20% longer',  sub: 'avg call duration' },
];

const ROADMAP = [
  { version: 'v1 (now)', desc: 'Daily Cards — 3 topic cards, matched listeners, full call loop' },
  { version: 'v2',       desc: 'Listener Left You a Note — post-call async message, creates unresolved loop' },
  { version: 'v3',       desc: 'My Dostt Circle — save favourite listeners, notified when they\'re live' },
  { version: 'v4',       desc: 'Monthly Wrapped — shareable card: topics explored, minutes talked, growth' },
];

export default function ExperimentScreen() {
  return (
    <div style={{ flex: 1, overflowY: 'auto' }}>

      {/* Hero */}
      <div className="hero-grad" style={{ padding: '28px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <p style={{ fontSize: 40, marginBottom: 8 }}>🃏</p>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: 'white', marginBottom: 6 }}>Dostt Daily Cards</h2>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
          A retention experiment that solves the real reason users don't return: they don't know what to say.
        </p>
      </div>

      <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Hypothesis */}
        <div style={{ background: '#F3F0FF', borderRadius: 16, padding: 16, borderLeft: '3px solid #7C3AED' }}>
          <p style={{ fontSize: 11, color: '#7C3AED', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
            Experiment hypothesis
          </p>
          <p style={{ fontSize: 13, color: '#2D1B69', lineHeight: 1.7, fontStyle: 'italic' }}>
            "If Dostt users are shown 3 emotionally resonant daily topic cards instead of a generic browse feed,
            D7 retention will increase from ~15% to ~25%, because topic-first intent removes pre-call anxiety
            and creates a daily opening ritual."
          </p>
        </div>

        {/* The real insight */}
        <div style={{ background: 'white', border: '1px solid #EDE9FE', borderRadius: 16, padding: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#2D1B69', marginBottom: 10 }}>The counter-intuitive insight</h3>
          <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7, marginBottom: 10 }}>
            The real barrier to calling on Dostt isn{"'"}t the coin cost. It{"'"}s the blank screen before connecting —{" "}
            <strong style={{ color: '#2D1B69' }}>"What am I even going to say?"</strong>
          </p>
          <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7 }}>
            Daily Cards remove this friction entirely. When you tap a card, you{"'"}ve already decided what you want to discuss.
            The listener already knows the topic. The first 30 seconds of the call are immediately meaningful.
          </p>
        </div>

        {/* Metrics */}
        <div style={{ background: 'white', border: '1px solid #EDE9FE', borderRadius: 16, padding: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#2D1B69', marginBottom: 14 }}>Success metrics</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {METRICS.map(m => (
              <div key={m.label} style={{ background: '#F3F0FF', borderRadius: 12, padding: 12 }}>
                <p style={{ fontSize: 18, marginBottom: 4 }}>{m.icon}</p>
                <p style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{m.label}</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#7C3AED' }}>{m.value}</p>
                <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1 }}>{m.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* A/B test design */}
        <div style={{ background: 'white', border: '1px solid #EDE9FE', borderRadius: 16, padding: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#2D1B69', marginBottom: 10 }}>A/B test design</h3>
          {[
            ['Treatment (50%)', 'Daily Cards visible — 3 cards, topic-matched listeners, full call loop'],
            ['Control (50%)',   'Standard Dostt browse feed — no cards, generic listener discovery'],
            ['Sample size',     '1,000 new users per arm — read at D7 and D30'],
            ['Success signal',  'D7 ≥ 25% in treatment vs ≤ 17% in control (p < 0.05)'],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', gap: 10, paddingBottom: 8, borderBottom: '1px solid #F3F0FF', marginBottom: 8 }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#7C3AED', width: 100, flexShrink: 0 }}>{l}</p>
              <p style={{ fontSize: 11, color: '#6B7280', lineHeight: 1.5 }}>{v}</p>
            </div>
          ))}
        </div>

        {/* Roadmap */}
        <div style={{ background: 'white', border: '1px solid #EDE9FE', borderRadius: 16, padding: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#2D1B69', marginBottom: 14 }}>Future roadmap</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {ROADMAP.map(r => (
              <div key={r.version} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#7C3AED', background: '#F3F0FF', padding: '3px 8px', borderRadius: 8, flexShrink: 0, whiteSpace: 'nowrap' }}>
                  {r.version}
                </span>
                <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.5 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Attribution */}
        <div className="hero-grad" style={{ borderRadius: 16, padding: '24px 20px', textAlign: 'center', marginBottom: 32 }}>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            Designed and built by
          </p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 4 }}>
            Aditya Mudholkar
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
            PM Strategy Assignment · Dostt · 2026{'\n'}
            Built with Next.js · TypeScript · Tailwind CSS{'\n'}
            Deployed on Vercel
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            {['D7 Retention', 'Indian Consumer Apps', 'Habit Loops'].map(t => (
              <span key={t} style={{ fontSize: 11, background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', borderRadius: 20, padding: '4px 12px' }}>
                {t}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
