'use client';
import type { Tab } from '@/types';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'today',      label: 'Today',      icon: '🃏' },
  { id: 'history',    label: 'History',    icon: '📋' },
  { id: 'experiment', label: 'Experiment', icon: '🧪' },
];

export default function NavBar({
  active,
  onChange,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <nav
      className="flex border-t border-[#EDE9FE] bg-white"
      style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
    >
      {TABS.map((tab) => {
        const on = tab.id === active;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="flex-1 flex flex-col items-center gap-1 pt-3 pb-1 relative transition-colors"
            style={{ color: on ? '#7C3AED' : '#9CA3AF' }}
          >
            {on && (
              <span
                className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full"
                style={{ width: 32, height: 3, background: '#7C3AED' }}
              />
            )}
            <span style={{ fontSize: 20 }}>{tab.icon}</span>
            <span
              style={{
                fontSize: 10,
                fontWeight: on ? 600 : 400,
                letterSpacing: '0.02em',
              }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
