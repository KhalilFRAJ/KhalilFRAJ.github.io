import { useEffect, useRef } from 'react';
import { KHATIM_PATH } from './Zellige';

const COLS = 10;
const ROWS = 6;

// Pointer-proximity "glazing" writes opacity/scale directly to cell DOM
// nodes in a rAF loop — no React re-renders on mouse move.
export default function GlazeWall() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    if (!window.matchMedia('(pointer: fine)').matches) {
      host.classList.add('ambient');
      return undefined;
    }

    const cells = Array.from(host.children);
    let raf = 0;
    let px = -1;
    let py = -1;

    const paint = () => {
      raf = 0;
      const rect = host.getBoundingClientRect();
      const cw = rect.width / COLS;
      const ch = rect.height / ROWS;
      cells.forEach((cell, i) => {
        const cx = ((i % COLS) + 0.5) * cw;
        const cy = (Math.floor(i / COLS) + 0.5) * ch;
        const d = Math.hypot(cx - (px - rect.left), cy - (py - rect.top));
        const near = Math.max(0, 1 - d / 260);
        cell.style.opacity = (0.05 + near * 0.5).toFixed(3);
        cell.style.transform = `scale(${1 + near * 0.12})`;
      });
    };

    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={hostRef} className="glaze-wall" aria-hidden="true">
      {Array.from({ length: COLS * ROWS }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="glaze-cell" style={{ '--i': i % 12 }}>
          <path d={KHATIM_PATH} fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}
