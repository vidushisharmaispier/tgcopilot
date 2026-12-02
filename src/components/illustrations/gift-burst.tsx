import { cn } from '@/lib/utils';

type Particle = { x: number; y: number; r: number; kind: 'confetti' | 'dot' | 'star' | 'sparkle' | 'gift'; c: string; d: number };

const particles: Particle[] = [
  { x: -23, y: -21, r: -50, kind: 'confetti', c: '#fbbf24', d: 0 },
  { x: 21, y: -23, r: 70, kind: 'star', c: '#2aabee', d: 0.04 },
  { x: 31, y: -6, r: 40, kind: 'confetti', c: '#f472b6', d: 0.02 },
  { x: -31, y: -4, r: -40, kind: 'dot', c: '#34d399', d: 0.06 },
  { x: -10, y: -32, r: 25, kind: 'sparkle', c: '#fde68a', d: 0.03 },
  { x: 8, y: -35, r: -20, kind: 'gift', c: '#6e56f7', d: 0.08 },
  { x: 29, y: 10, r: 90, kind: 'dot', c: '#7dd3fc', d: 0.05 },
  { x: -26, y: 12, r: -90, kind: 'confetti', c: '#c4b5fd', d: 0.01 },
  { x: 16, y: -16, r: 45, kind: 'sparkle', c: '#a78bfa', d: 0.07 },
  { x: -17, y: -14, r: -45, kind: 'star', c: '#fbbf24', d: 0.05 },
];

function Shape({ kind, c }: { kind: Particle['kind']; c: string }) {
  switch (kind) {
    case 'confetti':
      return <span className="block h-[7px] w-[3px] rounded-[1px]" style={{ background: c }} />;
    case 'dot':
      return <span className="block h-[5px] w-[5px] rounded-full" style={{ background: c }} />;
    case 'star':
      return <svg viewBox="0 0 10 10" className="block h-[9px] w-[9px]"><path d="M5 0.6l1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.3-2 3-.3z" fill={c} /></svg>;
    case 'sparkle':
      return <svg viewBox="0 0 10 10" className="block h-[9px] w-[9px]"><path d="M5 0q.6 4.4 5 5-4.4.6-5 5-.6-4.4-5-5 4.4-.6 5-5z" fill={c} /></svg>;
    case 'gift':
      return (
        <svg viewBox="0 0 10 10" className="block h-[9px] w-[9px]">
          <rect x="1" y="4" width="8" height="5.5" rx="0.8" fill={c} />
          <rect x="0.5" y="2.6" width="9" height="1.8" rx="0.5" fill={c} />
          <rect x="4.3" y="2.6" width="1.4" height="6.9" fill="#f472b6" />
        </svg>
      );
  }
}

/**
 * Animated gift for the hero "Free" badge. On a loop: the box shakes, the lid pops open,
 * confetti, stars, sparkles and tiny gifts burst out with a soft glow, then the lid closes again.
 * Pure CSS (see .gb-* in globals.css); static under prefers-reduced-motion.
 */
export function GiftBurst({ className }: { className?: string }) {
  return (
    <span className={cn('gift-burst relative z-10 inline-flex h-4 w-4 flex-none', className)} aria-hidden="true">
      <span className="gb-glow pointer-events-none absolute -inset-2 rounded-full" />
      <span className="gb-shake relative block h-4 w-4">
        <svg viewBox="0 0 24 24" className="h-4 w-4 overflow-visible">
          <g className="gb-body">
            <rect x="4" y="11" width="16" height="10.5" rx="1.6" fill="#ffffff" />
            <rect x="10.9" y="11" width="2.2" height="10.5" fill="#fbbf24" />
          </g>
          <g className="gb-lid">
            <rect x="2.8" y="7.4" width="18.4" height="4" rx="1.1" fill="#ffffff" />
            <rect x="10.9" y="7.4" width="2.2" height="4" fill="#fbbf24" />
            <path d="M12 7.4C10.6 4.2 6.8 3.6 6.8 5.9 6.8 7.6 9.9 7.4 12 7.4ZM12 7.4c1.4-3.2 5.2-3.8 5.2-1.5 0 1.7-3.1 1.5-5.2 1.5Z" fill="#fbbf24" />
          </g>
        </svg>
      </span>
      {particles.map((p, i) => (
        <span
          key={i}
          className="gb-p pointer-events-none absolute left-1/2 top-[40%]"
          style={{ ['--x' as string]: `${p.x}px`, ['--y' as string]: `${p.y}px`, ['--r' as string]: `${p.r}deg`, animationDelay: `${p.d}s` } as React.CSSProperties}
        >
          <Shape kind={p.kind} c={p.c} />
        </span>
      ))}
    </span>
  );
}
