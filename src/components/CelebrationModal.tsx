import { useEffect, useRef } from 'react';
import { Award, RotateCcw } from 'lucide-react';
import { formatINR, TOTAL_DAYS, TOTAL_TARGET } from '../lib/savings';

interface CelebrationModalProps {
  open: boolean;
  onClose: () => void;
  onReset: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  alpha: number;
}

const CONFETTI_COLORS = ['#10B981', '#34D399', '#6EE7B7', '#FDE68A', '#F59E0B', '#F8FAFC'];

export function CelebrationModal({ open, onClose, onReset }: CelebrationModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];
    const count = 130;
    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      particles.push({
        x: fromLeft ? canvas.width * 0.2 : canvas.width * 0.8,
        y: canvas.height * 0.42,
        vx: (Math.random() - 0.5) * 14 + (fromLeft ? 3 : -3),
        vy: -Math.random() * 14 - 4,
        size: 5 + Math.random() * 6,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        alpha: 1,
      });
    }

    let rafId = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = 0;
      for (const p of particles) {
        p.vy += 0.28;
        p.vx *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        if (elapsed > 2200) {
          p.alpha = Math.max(0, 1 - (elapsed - 2200) / 1400);
        }
        if (p.alpha > 0.01 && p.y < canvas.height + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      }

      if (alive > 0 && elapsed < 4200) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
      onClick={onClose}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      />

      <div
        className="animate-modal-enter relative z-[51] w-full max-w-md overflow-hidden rounded-3xl border border-emerald-500/40 bg-[#0C1424] p-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-emerald-500/20 blur-3xl"
        />

        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-slate-950 shadow-lg shadow-emerald-500/25">
          <Award className="h-8 w-8 stroke-[2.2]" aria-hidden="true" />
        </div>

        <h2
          id="celebration-title"
          className="relative mt-5 text-2xl font-bold tracking-tight text-white"
        >
          Challenge Complete
        </h2>
        <p className="relative mt-2 text-sm leading-relaxed text-slate-300">
          Congratulations. You checked every single box from ₹1 to ₹365 and reached your full saving goal.
        </p>

        <div className="relative mt-6 grid grid-cols-2 divide-x divide-slate-800 rounded-2xl border border-slate-800/90 bg-[#080F1D] py-4">
          <div className="px-3">
            <p className="text-xs text-slate-400">Total Saved</p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-400 tabular-nums">
              {formatINR(TOTAL_TARGET)}
            </p>
          </div>
          <div className="px-3">
            <p className="text-xs text-slate-400">Completed</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-100 tabular-nums">
              {TOTAL_DAYS} / {TOTAL_DAYS}
            </p>
          </div>
        </div>

        <div className="relative mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] flex-1 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 cursor-pointer whitespace-nowrap shrink-0"
          >
            View Challenge
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onReset();
            }}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700 px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start New
          </button>
        </div>
      </div>
    </div>
  );
}
