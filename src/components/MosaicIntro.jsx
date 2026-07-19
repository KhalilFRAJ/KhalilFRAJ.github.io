import { useEffect, useState } from 'react';

const COLS = 8;
const ROWS = 6;

// First-visit-per-session overlay: a wall of glaze tiles assembles, holds
// a beat, then dissolves to reveal the hero. Skipped for reduced motion.
export default function MosaicIntro() {
  const [gone, setGone] = useState(() => (
    window.sessionStorage.getItem('mosaic-done') === '1'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));

  useEffect(() => {
    if (gone) return undefined;
    document.body.classList.add('mosaic-fresh');
    const id = window.setTimeout(() => {
      window.sessionStorage.setItem('mosaic-done', '1');
      setGone(true);
      document.body.classList.remove('mosaic-fresh');
    }, 1500);
    return () => {
      window.clearTimeout(id);
      document.body.classList.remove('mosaic-fresh');
    };
  }, [gone]);

  if (gone) return null;
  return (
    <div className="mosaic-intro" aria-hidden="true">
      {Array.from({ length: COLS * ROWS }, (_, i) => (
        <span
          key={i}
          className="mosaic-tile"
          style={{ '--d': `${(i % COLS) * 0.05 + Math.floor(i / COLS) * 0.07}s` }}
        />
      ))}
    </div>
  );
}
