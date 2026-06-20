'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Tab, ViewState, TopicCard, Listener, AppState } from '@/types';
import { loadState, saveState, uid } from '@/lib/utils';

import NavBar               from '@/components/NavBar';
import HomeScreen           from '@/components/HomeScreen';
import ListenerMatchScreen  from '@/components/ListenerMatchScreen';
import CallScreen           from '@/components/CallScreen';
import PostCallRating       from '@/components/PostCallRating';
import CelebrationModal     from '@/components/CelebrationModal';
import TalkHistory          from '@/components/TalkHistory';
import ExperimentScreen     from '@/components/ExperimentScreen';

export default function DosttApp() {
  const [tab,       setTab]       = useState<Tab>('today');
  const [view,      setView]      = useState<ViewState>({ screen: 'cards' });
  const [appState,  setAppState]  = useState<AppState>(() => loadState());
  const [pendingCoins, setPendingCoins] = useState(0);

  /* Persist on every state change */
  useEffect(() => { saveState(appState); }, [appState]);

  /* ── Navigation helpers ── */
  const goCards = useCallback(() => setView({ screen: 'cards' }), []);

  const handleCardSelect = useCallback((card: TopicCard) => {
    setView({ screen: 'listener-match', card });
  }, []);

  const handleConnect = useCallback((card: TopicCard, listener: Listener) => {
    setView({ screen: 'call', card, listener, startedAt: Date.now() });
  }, []);

  const handleEndCall = useCallback((
    card: TopicCard,
    listener: Listener,
    durationSecs: number,
    coinsSpent: number,
  ) => {
    setPendingCoins(coinsSpent);
    setView({ screen: 'post-call', card, listener, durationSecs });
  }, []);

  const handleRatingSubmit = useCallback((
    card: TopicCard,
    listener: Listener,
    durationSecs: number,
    coinsSpent: number,
    stars: number,
    tags: string[],
  ) => {
    const record = {
      id:           uid(),
      cardId:       card.id,
      cardTitle:    card.title,
      cardEmoji:    card.emoji,
      listenerName: listener.name,
      date:         new Date().toISOString(),
      durationMins: Math.max(1, Math.round(durationSecs / 60)),
      rating:       stars,
      tags,
    };

    setAppState(prev => ({
      ...prev,
      history:       [...prev.history, record],
      talkedCardIds: [...new Set([...prev.talkedCardIds, card.id])],
      totalCoins:    Math.max(0, prev.totalCoins - coinsSpent),
    }));

    setView({ screen: 'celebration', card });
  }, []);

  const handleCelebrationDone = useCallback(() => {
    setPendingCoins(0);
    goCards();
  }, [goCards]);

  /* ── Tab change: reset view when going back to Today ── */
  function handleTabChange(t: Tab) {
    if (t === 'today') goCards();
    setTab(t);
  }

  /* ── Render current "Today" view ── */
  function renderTodayView() {
    switch (view.screen) {
      case 'cards':
        return (
          <HomeScreen
            appState={appState}
            onCardSelect={handleCardSelect}
          />
        );

      case 'listener-match':
        return (
          <ListenerMatchScreen
            card={view.card}
            onConnect={(l) => handleConnect(view.card, l)}
            onBack={goCards}
          />
        );

      case 'call':
        return (
          <CallScreen
            card={view.card}
            listener={view.listener}
            startedAt={view.startedAt}
            initialCoins={appState.totalCoins}
            onEndCall={(secs, coins) =>
              handleEndCall(view.card, view.listener, secs, coins)
            }
          />
        );

      case 'post-call':
        return (
          <>
            {/* Keep cards visible behind the rating sheet */}
            <HomeScreen appState={appState} onCardSelect={handleCardSelect} />
            <PostCallRating
              card={view.card}
              listener={view.listener}
              durationSecs={view.durationSecs}
              onSubmit={(stars, tags) =>
                handleRatingSubmit(
                  view.card, view.listener,
                  view.durationSecs, pendingCoins,
                  stars, tags,
                )
              }
              onSkip={() =>
                handleRatingSubmit(
                  view.card, view.listener,
                  view.durationSecs, pendingCoins,
                  4, [],
                )
              }
            />
          </>
        );

      case 'celebration':
        return (
          <>
            <HomeScreen appState={appState} onCardSelect={handleCardSelect} />
            <CelebrationModal
              card={view.card}
              coinsSpent={pendingCoins}
              onContinue={handleCelebrationDone}
            />
          </>
        );
    }
  }

  /* ── App shell ── */
  return (
    <div className="app-shell">

      {/* ── Top header ── */}
      <header
        className="hero-grad"
        style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px 14px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>👻</span>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700, color: 'white', lineHeight: 1.1 }}>
              Dostt{' '}
              <span style={{ color: '#C4B5FD', fontWeight: 400, fontSize: 14 }}>Daily Cards</span>
            </p>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 1 }}>talk about what matters</p>
          </div>
        </div>

        {/* Coin badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: 20, padding: '6px 12px',
        }}>
          <span style={{ fontSize: 15 }}>🪙</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{appState.totalCoins}</span>
        </div>
      </header>

      {/* ── Content ── */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        {tab === 'today'      && renderTodayView()}
        {tab === 'history'    && <TalkHistory history={appState.history} />}
        {tab === 'experiment' && <ExperimentScreen />}
      </main>

      {/* ── Bottom nav (hide during active call) ── */}
      {view.screen !== 'call' && (
        <NavBar active={tab} onChange={handleTabChange} />
      )}
    </div>
  );
}
