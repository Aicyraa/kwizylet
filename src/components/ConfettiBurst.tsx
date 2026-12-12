import { useEffect, useRef } from 'react';

interface ConfettiBurstProps {
  active: boolean;
  triggerKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vRot: number;
  wobble: number;
  vWobble: number;
  life: number;
  maxLife: number;
}

const COLORS = [
  '#FEF08A', // highlighter yellow
  '#2563EB', // ink blue
  '#10B981', // emerald
  '#F43F5E', // rose
  '#F59E0B', // amber
  '#8B5CF6', // violet
  '#14B8A6', // teal
];

export function ConfettiBurst({ active, triggerKey }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || triggerKey <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', handleResize);

    const particles: Particle[] = [];
    const spawn = (originX: number, originY: number, angleBase: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = angleBase + (Math.random() - 0.5) * 1.1;
        const speed = 5 + Math.random() * 10;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          wobble: Math.random() * Math.PI * 2,
          vWobble: 0.08 + Math.random() * 0.1,
          life: 0,
          maxLife: 110 + Math.random() * 60,
        });
      }
    };

    // Left, right, and upper-center bursts
    spawn(width * 0.15, height * 0.65, -Math.PI / 3, 35);
    spawn(width * 0.85, height * 0.65, (-2 * Math.PI) / 3, 35);
    spawn(width * 0.5, height * 0.35, -Math.PI / 2, 40);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of particles) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive++;

        p.vy += 0.24; // gravity
        p.vx *= 0.988; // air drag
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.wobble += p.vWobble;

        const fade = p.life > p.maxLife * 0.7 ? 1 - (p.life - p.maxLife * 0.7) / (p.maxLife * 0.3) : 1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, fade));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.wobble));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (alive > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, triggerKey]);

  if (!active || triggerKey <= 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none"
    />
  );
}
