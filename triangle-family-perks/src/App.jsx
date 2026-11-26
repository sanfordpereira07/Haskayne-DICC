import React, { useCallback, useEffect, useRef, useState } from 'react';
import Phone, { PHONE_W, PHONE_H } from './components/Phone.jsx';
import { Icon } from './components/icons.jsx';
import Home from './screens/Home.jsx';
import Enroll from './screens/Enroll.jsx';
import Dashboard from './screens/Dashboard.jsx';
import Unlocked from './screens/Unlocked.jsx';
import Voucher from './screens/Voucher.jsx';
import { SCREENS, REWARDS } from './data.js';

const TAB_NAMES = { offers: 'Offers', money: 'CT Money', account: 'Account' };

function useViewport() {
  const [v, setV] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const on = () => setV({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return v;
}

/** One fully-rendered phone showing screen `id`. */
function PhoneScreen({ id, go, reward, setReward, onTab, toast, showDemo, onFindStore }) {
  const tab = id === 1 ? 'home' : 'perks';
  const unlocked = id === 4;
  let body;
  if (id === 1) body = <Home go={go} />;
  else if (id === 2) body = <Enroll go={go} />;
  else if (id === 3) body = <Dashboard go={go} showDemo={showDemo} />;
  else if (id === 4) body = <Unlocked go={go} reward={reward} setReward={setReward} />;
  else body = <Voucher go={go} reward={reward} onFindStore={onFindStore} />;
  return (
    <Phone
      tab={tab}
      onTab={onTab}
      toast={toast}
      statusTone={unlocked ? 'light' : 'dark'}
      statusBg={unlocked ? '#D0202A' : id === 1 ? 'rgba(255,255,255,.92)' : 'rgba(243,243,245,.92)'}
    >
      {body}
    </Phone>
  );
}

function Scaled({ scale, children }) {
  return (
    <div style={{ width: PHONE_W * scale, height: PHONE_H * scale, flex: 'none' }}>
      <div style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>{children}</div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState(1);
  const [furthest, setFurthest] = useState(1);
  const [reward, setReward] = useState('ct');
  const [mode, setMode] = useState('single'); // 'single' | 'journey'
  const [hide, setHide] = useState(false);
  const [bg, setBg] = useState('grey');
  const [runKey, setRunKey] = useState(0);
  const [toast, setToast] = useState(null);
  const [hint, setHint] = useState(null);
  const toastTimer = useRef();
  const hintTimer = useRef();
  const { w, h } = useViewport();

  const go = useCallback((n) => {
    setScreen(n);
    setFurthest((f) => Math.max(f, n));
    setToast(null);
  }, []);

  const showToast = useCallback((text) => {
    clearTimeout(toastTimer.current);
    setToast({ text, key: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const onTab = useCallback(
    (id) => {
      if (id === 'home') go(1);
      else if (id === 'perks') {
        if (screen === 1) go(Math.max(2, furthest));
      } else showToast(`${TAB_NAMES[id]} is an existing app tab — outside this concept`);
    },
    [go, screen, furthest, showToast],
  );

  const restart = useCallback(() => {
    setScreen(1);
    setFurthest(1);
    setReward('ct');
    setToast(null);
    setRunKey((k) => k + 1);
  }, []);

  const hideControls = useCallback(() => {
    setHide(true);
    clearTimeout(hintTimer.current);
    setHint('Controls hidden — press H or move to the bottom-right corner to bring them back');
    hintTimer.current = setTimeout(() => setHint(null), 2800);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') go(Math.min(5, screen + 1));
      else if (e.key === 'ArrowLeft') go(Math.max(1, screen - 1));
      else if (/^[1-5]$/.test(e.key)) go(Number(e.key));
      else if (e.key === 'j' || e.key === 'J') setMode((m) => (m === 'single' ? 'journey' : 'single'));
      else if (e.key === 'r' || e.key === 'R') restart();
      else if (e.key === 'h' || e.key === 'H') (hide ? setHide(false) : hideControls());
      else if (e.key === 'Escape') setHide(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, screen, restart, hide, hideControls]);

  const info = SCREENS[screen - 1];
  const common = { reward, setReward, onTab, showDemo: !hide, onFindStore: () => showToast(`Opens the ${REWARDS[reward].banner} store locator`) };

  // Layout scale
  const sideCaption = w >= 1000 && !hide; // caption sits beside the phone when there is room
  const chrome = (hide ? 100 : 175) + (!hide && !sideCaption ? 110 : 0);
  const singleScale = Math.max(0.45, Math.min(1.25, (h - chrome) / PHONE_H, (w - (sideCaption ? 660 : 40)) / PHONE_W));
  const GAP = 8;
  const ARROW = 18;
  const journeyFit = Math.min(1, (w - 48 - 4 * (ARROW + 2 * GAP)) / (5 * PHONE_W), (h - (hide ? 175 : 265)) / PHONE_H);
  const journeyScale = Math.max(0.5, journeyFit);
  const journeyScrolls = (w - 48 - 4 * (ARROW + 2 * GAP)) / (5 * PHONE_W) < 0.5; // too narrow to fit: allow horizontal scroll

  return (
    <div className={`stage bg-${bg} ${hide ? 'clean' : ''}`}>
      {/* Always-visible concept label (outside the phone frame) */}
      <div className="concept">
        <span className="concept-pill">Proposed concept</span>
        <span className="concept-text">
          <b>Triangle Family Perks</b> — a proposed feature for the Triangle Rewards app. Not an existing Canadian Tire product. All customer data is fictional.
        </span>
      </div>

      {!hide && (
        <div className="controls" role="toolbar" aria-label="Presentation controls">
          <div className="ctl-group">
            <button className="ctl icon" onClick={() => go(Math.max(1, screen - 1))} disabled={screen === 1} aria-label="Previous screen">
              <Icon name="chevL" size={18} stroke={2.4} />
            </button>
            {SCREENS.map((s) => (
              <button key={s.id} className={`ctl step ${mode === 'single' && screen === s.id ? 'on' : ''}`} onClick={() => { go(s.id); setMode('single'); }} title={s.title}>
                <i>{s.id}</i>
                <span>{s.label}</span>
              </button>
            ))}
            <button className="ctl icon" onClick={() => go(Math.min(5, screen + 1))} disabled={screen === 5} aria-label="Next screen">
              <Icon name="chevR" size={18} stroke={2.4} />
            </button>
          </div>
          <span className="ctl-sep" />
          <div className="ctl-group seg">
            <button className={`ctl ${mode === 'single' ? 'on' : ''}`} onClick={() => setMode('single')}>Single phone</button>
            <button className={`ctl ${mode === 'journey' ? 'on' : ''}`} onClick={() => setMode('journey')}>Journey overview</button>
          </div>
          <span className="ctl-sep" />
          <div className="ctl-group">
            <button className="ctl" onClick={restart}><Icon name="repeat" size={16} stroke={2.2} />Restart</button>
            <button className="ctl" onClick={hideControls} title="Also hides the in-phone demo button. Press H to toggle."><Icon name="close" size={15} stroke={2.4} />Hide controls</button>
          </div>
          <span className="ctl-sep" />
          <div className="ctl-group swatches" aria-label="Background">
            {['grey', 'white', 'dark'].map((b) => (
              <button key={b} className={`sw sw-${b} ${bg === b ? 'on' : ''}`} onClick={() => setBg(b)} aria-label={`${b} background`} />
            ))}
          </div>
        </div>
      )}

      <main className="stage-main">
        {mode === 'single' ? (
          <div className={`single ${sideCaption ? 'side' : ''}`}>
            {sideCaption && <div className="cap-spacer" />}
            <Scaled scale={singleScale}>
              <PhoneScreen key={`${screen}-${runKey}`} id={screen} go={go} toast={toast} {...common} />
            </Scaled>
            {!hide && (
              <div className="caption">
                <span className="cap-n">Screen {screen} of 5</span>
                <b>{info.title}</b>
                <p>{info.blurb}</p>
                <small>← → switch screens · J journey · H hide controls</small>
              </div>
            )}
          </div>
        ) : (
          <div className={`journey ${journeyScrolls ? 'scrolls' : ''}`} style={{ gap: GAP }}>
            {SCREENS.map((s, i) => (
              <React.Fragment key={s.id}>
                <button className="jcol" onClick={() => { go(s.id); setMode('single'); }} title="Open this screen full size">
                  <div className="inert">
                    <Scaled scale={journeyScale}>
                      <PhoneScreen key={`${s.id}-${runKey}-j`} id={s.id} go={() => {}} {...common} showDemo={false} />
                    </Scaled>
                  </div>
                  <span className="jcap">
                    <i>{s.id}</i>
                    <b>{s.label}</b>
                  </span>
                </button>
                {i < 4 && <Icon name="chevR" size={ARROW} stroke={2.4} className="jarrow" />}
              </React.Fragment>
            ))}
          </div>
        )}
      </main>

      {hide && <button className="reveal" onClick={() => setHide(false)}>Show controls</button>}
      {hint && <div className="hint">{hint}</div>}
    </div>
  );
}
