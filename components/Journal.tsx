'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { spreads, views, tabOf } from '@/content/spreads';
import { Peeks, CoverArt } from '@/components/decor';

type View = (typeof views)[number];

const TABS: { v: View; label: string; color: string }[] = [
  { v: 'cover', label: 'Cover', color: '#f0a6c8' },
  { v: 'about', label: 'About', color: '#fff1a8' },
  { v: 'work', label: 'Work', color: '#ffb08a' },
  { v: 'process', label: 'Process', color: '#c9d3ff' },
  { v: 'community', label: 'Community', color: '#d8b4ff' },
  { v: 'contact', label: 'Contact', color: '#ffffff' },
];

function viewFromHash(): View {
  const h = typeof window === 'undefined' ? '' : window.location.hash.slice(1);
  return (views as readonly string[]).includes(h) ? (h as View) : 'cover';
}

export default function Journal() {
  const [cur, setCur] = useState<View>('cover');
  const [dir, setDir] = useState(1);
  const curRef = useRef<View>('cover');
  const spreadRef = useRef<HTMLDivElement>(null);

  const show = useCallback((v: View) => {
    const prev = curRef.current;
    setDir(views.indexOf(v) >= views.indexOf(prev) ? 1 : -1);
    curRef.current = v;
    setCur(v);
  }, []);

  const go = useCallback(
    (v: View) => {
      if (window.location.hash !== '#' + v) window.location.hash = v;
      else show(v);
    },
    [show],
  );

  const step = useCallback(
    (d: number) => {
      const n = views.indexOf(curRef.current) + d;
      if (n >= 0 && n < views.length) go(views[n]);
    },
    [go],
  );

  // Hash routing: every spread has a shareable link, like #crm or #about.
  useEffect(() => {
    show(viewFromHash());
    const onHash = () => show(viewFromHash());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') step(1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') step(-1);
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
    };
  }, [show, step]);

  useEffect(() => {
    spreadRef.current?.scrollTo({ top: 0 });
  }, [cur]);

  const open = cur !== 'cover';
  const idx = views.indexOf(cur);
  const activeTab = tabOf[cur] ?? cur;
  const spread = open ? spreads[cur] : null;
  const turn = dir > 0 ? 'turn' : 'turnb';

  return (
    <>
      <header className="top">
        <h1>Firuza Ibrahimova</h1>
        <p>Senior Product Designer · Baku · open to new roles</p>
      </header>

      <main className="desk">
        <div className={`book${open ? ' open' : ''}`} id="book">
          <div className="stack" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
          </div>
          <Peeks />

          <button className="cover" id="cover" aria-label="Open the journal" onClick={() => go('index')}>
            <CoverArt />
          </button>
          <p className="hand hint" aria-hidden="true">
            open me ♡
          </p>

          <div className="spread" id="spread" aria-live="polite" ref={spreadRef}>
            <section className={`pg ${turn}`} id="pL" key={cur + '-L'}>
              {spread?.L}
            </section>
            <section className={`pg ${turn}`} id="pR" key={cur + '-R'}>
              {spread?.R}
            </section>
          </div>

          <button className="corner prev" type="button" aria-label="Previous page" onClick={() => step(-1)}>
            <span>‹ prev</span>
          </button>
          <button
            className="corner next"
            type="button"
            aria-label="Next page"
            onClick={() => step(1)}
            hidden={cur === 'contact'}
          >
            <span>next ›</span>
          </button>
        </div>

        <nav className="tabs" aria-label="Pages">
          {TABS.map((t) => (
            <button
              key={t.v}
              style={{ '--c': t.color } as React.CSSProperties}
              aria-current={activeTab === t.v ? 'page' : undefined}
              onClick={() => go(t.v)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className="mnav" aria-label="Page navigation">
          <button type="button" onClick={() => step(-1)}>
            ‹ prev
          </button>
          <span>
            {idx} / {views.length - 1}
          </span>
          <button type="button" onClick={() => step(1)} disabled={cur === 'contact'}>
            next ›
          </button>
        </div>

        <p className="scrollhint">
          {!open ? (
            <>
              click the cover to open <b>→</b>
            </>
          ) : cur === 'contact' ? (
            'click ‹ prev to go back'
          ) : (
            <>
              click the page corner to turn <b>→</b>
            </>
          )}
        </p>
      </main>
    </>
  );
}
