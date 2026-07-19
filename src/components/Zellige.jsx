// Signature zellige geometry. One eight-pointed khatim star path reused
// everywhere; pattern tiles are aria-hidden decoration.
export const KHATIM_PATH = 'M12 0l2.83 6.17L21 4l-2.17 6.17L24 12l-6.17 2.83L20 21l-6.17-2.17L12 24l-2.83-6.17L3 20l2.17-6.17L0 12l6.17-2.83L4 3l6.17 2.17z';

export function KhatimStar({ size = 16, className = '' }) {
  return (
    <svg className={`khatim ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={KHATIM_PATH} fill="currentColor" />
    </svg>
  );
}

export function StarDivider({ className = '' }) {
  return (
    <div className={`star-divider ${className}`} aria-hidden="true">
      <span className="star-divider-rule" />
      <KhatimStar size={14} />
      <span className="star-divider-rule" />
    </div>
  );
}

// Interlocking star-and-cross motif used as filler cells in the
// project lattice.
export function PatternTile({ variant = 0, className = '' }) {
  return (
    <svg className={`pattern-tile ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <path d={KHATIM_PATH} transform={`translate(12 12) rotate(${variant * 22.5} 12 12)`} fill="currentColor" opacity="0.55" />
      <path d="M0 24h9M39 24h9M24 0v9M24 39v9" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
    </svg>
  );
}
