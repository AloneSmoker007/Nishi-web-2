import { useEffect, useRef, useState } from 'react';

interface ParticleTulipWelcomeProps {
  onOpen: () => void;
}

type Point = { x: number; y: number; color: string; size: number; phase: number };

const PETALS = [
  {
    color: 'rose',
    points: [
      [0.37, 0.57], [0.35, 0.47], [0.35, 0.34], [0.38, 0.22],
      [0.43, 0.13], [0.48, 0.20], [0.50, 0.31], [0.52, 0.20],
      [0.57, 0.13], [0.62, 0.22], [0.65, 0.34], [0.65, 0.47],
      [0.63, 0.57], [0.50, 0.63],
    ],
  },
  {
    color: 'left',
    points: [
      [0.40, 0.57], [0.32, 0.55], [0.25, 0.49], [0.19, 0.40],
      [0.16, 0.31], [0.18, 0.25], [0.23, 0.27], [0.29, 0.36],
      [0.30, 0.25], [0.34, 0.20], [0.39, 0.29], [0.43, 0.42],
      [0.45, 0.53],
    ],
  },
  {
    color: 'right',
    points: [
      [0.60, 0.57], [0.68, 0.55], [0.75, 0.49], [0.81, 0.40],
      [0.84, 0.31], [0.82, 0.25], [0.77, 0.27], [0.71, 0.36],
      [0.70, 0.25], [0.66, 0.20], [0.61, 0.29], [0.57, 0.42],
      [0.55, 0.53],
    ],
  },
];

const GREEN_SHAPES = [
  [[0.485, 0.54], [0.515, 0.54], [0.525, 0.96], [0.475, 0.96]],
  [[0.50, 0.76], [0.35, 0.67], [0.23, 0.69], [0.30, 0.79], [0.47, 0.84], [0.51, 0.82]],
  [[0.50, 0.79], [0.64, 0.68], [0.78, 0.69], [0.71, 0.79], [0.53, 0.85]],
];

function insidePolygon(x: number, y: number, polygon: number[][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const crosses = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / ((yj - yi) || 0.00001) + xi;
    if (crosses) inside = !inside;
  }
  return inside;
}

function smoothClosedPolygon(points: number[][], steps = 5): number[][] {
  const smooth: number[][] = [];
  for (let i = 0; i < points.length; i += 1) {
    const p0 = points[(i - 1 + points.length) % points.length];
    const p1 = points[i];
    const p2 = points[(i + 1) % points.length];
    const p3 = points[(i + 2) % points.length];
    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2*p0[0] - 5*p1[0] + 4*p2[0] - p3[0]) * t2 + (-p0[0] + 3*p1[0] - 3*p2[0] + p3[0]) * t3);
      const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2*p0[1] - 5*p1[1] + 4*p2[1] - p3[1]) * t2 + (-p0[1] + 3*p1[1] - 3*p2[1] + p3[1]) * t3);
      smooth.push([x, y]);
    }
  }
  return smooth;
}

function sampleShape(polygon: number[][], count: number, color: string): Point[] {
  polygon = smoothClosedPolygon(polygon);
  const xs = polygon.map((p) => p[0]);
  const ys = polygon.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const points: Point[] = [];
  let attempts = 0;

  while (points.length < count && attempts < count * 35) {
    attempts += 1;
    const x = minX + Math.random() * (maxX - minX);
    const y = minY + Math.random() * (maxY - minY);
    if (!insidePolygon(x, y, polygon)) continue;
    points.push({ x, y, color, size: 0.75 + Math.random() * 1.75, phase: Math.random() * Math.PI * 2 });
  }

  return points;
}

function createTulipParticles(): Point[] {
  return [
    ...PETALS.flatMap((petal, index) =>
      sampleShape(
        petal.points,
        index === 0 ? 125 : 105,
        petal.color,
      ),
    ),
    ...GREEN_SHAPES.flatMap((shape, index) =>
      sampleShape(shape, index === 0 ? 58 : 42, 'green'),
    ),
  ];
}

export function ParticleTulipWelcome({ onOpen }: ParticleTulipWelcomeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startRef = useRef(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) {
      setReady(true);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particles = createTulipParticles();
    const ambience = Array.from({ length: 100 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.35 + Math.random() * 1.1,
      drift: 0.025 + Math.random() * 0.08,
      phase: Math.random() * Math.PI * 2,
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let completeSent = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.8);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    startRef.current = performance.now();
    const duration = reducedMotion ? 900 : 5200;

    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);

      const elapsed = now - startRef.current;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const artWidth = Math.min(width * 0.78, height * 0.44);
      const artHeight = artWidth * 1.17;
      const originX = width / 2;
      const originY = height * 0.35 - artHeight * 0.5;

      // A quiet field of drifting light keeps the black sky alive without clutter.
      for (const star of ambience) {
        const x = star.x * width + Math.sin(now * 0.00018 + star.phase) * 8;
        const y = ((star.y + now * 0.000012 * star.drift) % 1) * height;
        const alpha = 0.16 + (Math.sin(now * 0.001 + star.phase) + 1) * 0.13;
        context.beginPath();
        context.fillStyle = `rgba(223, 202, 255, ${alpha})`;
        context.arc(x, y, star.radius, 0, Math.PI * 2);
        context.fill();
      }

      // Soft halo behind the flower.
      const halo = context.createRadialGradient(originX, originY + artHeight * 0.42, 3, originX, originY + artHeight * 0.42, artWidth * 0.72);
      halo.addColorStop(0, 'rgba(171, 104, 190, 0.16)');
      halo.addColorStop(0.48, 'rgba(83, 65, 135, 0.075)');
      halo.addColorStop(1, 'rgba(8, 7, 20, 0)');
      context.fillStyle = halo;
      context.fillRect(0, 0, width, height);

      for (const particle of particles) {
        const stagger = (particle.phase / (Math.PI * 2)) * 0.18;
        const localProgress = Math.max(0, Math.min(1, (progress - stagger) / (1 - stagger)));
        const localEase = 1 - Math.pow(1 - localProgress, 3);
        const tx = originX + (particle.x - 0.5) * artWidth;
        const ty = originY + (particle.y - 0.5) * artHeight;
        const angle = particle.phase + now * 0.0005;
        const spread = (1 - localEase) * artWidth * 0.58;
        const sx = tx + Math.cos(angle) * spread + Math.sin(angle * 1.7) * 22;
        const sy = ty + Math.sin(angle) * spread * 0.72 - (1 - localEase) * artHeight * 0.18;
        const x = sx + (tx - sx) * localEase;
        const y = sy + (ty - sy) * localEase;
        const twinkle = 0.72 + Math.sin(now * 0.0022 + particle.phase) * 0.24;
        const alpha = Math.min(1, localProgress * 1.8) * twinkle;

        let color = '#f5c7d8';
        if (particle.color === 'left') color = '#d88eae';
        if (particle.color === 'right') color = '#ef9bb4';
        if (particle.color === 'green') color = '#a7d7bd';
        if (particle.color === 'rose' && particle.y < 0.23) color = '#ffe1e9';

        context.globalAlpha = alpha;
        context.shadowBlur = particle.phase > 4.6 ? (particle.color === 'green' ? 6 : 8) : 0;
        context.shadowColor = color;
        context.fillStyle = color;
        context.beginPath();
        context.arc(x, y, particle.size * (0.76 + localEase * 0.24), 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;

      if (progress >= 1 && !completeSent) {
        completeSent = true;
        setReady(true);
      }

      raf = window.requestAnimationFrame(draw);
    };

    raf = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, []);

  const skipAnimation = () => {
    startRef.current = performance.now() - 6000;
    setReady(true);
  };

  return (
    <section
      id="tulip-welcome"
      role="dialog"
      aria-modal="true"
      aria-label="A blooming welcome for Nishi"
      className="fixed inset-0 z-[70] flex min-h-[100svh] flex-col items-center overflow-hidden bg-[#05050b] px-5 text-center text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(67,48,100,.24),transparent_52%),linear-gradient(180deg,#05050b_0%,#0c0a18_58%,#080711_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/30 to-transparent" />

      <div className="relative z-10 mt-[max(3.8rem,env(safe-area-inset-top))] flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.38em] text-[#d7bddb]/75">
        <span className="h-px w-7 bg-[#cda7c8]/60" />
        A little magic is blooming
        <span className="h-px w-7 bg-[#cda7c8]/60" />
      </div>

      <button
        type="button"
        onClick={skipAnimation}
        className="absolute right-5 top-[max(1.2rem,env(safe-area-inset-top))] z-20 rounded-full border border-white/15 bg-white/[0.045] px-3 py-2 text-[11px] text-white/65 transition hover:bg-white/10"
        aria-label="Skip flower animation"
      >
        Skip
      </button>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mt-auto mb-[max(3.2rem,env(safe-area-inset-bottom))] flex w-full max-w-md flex-col items-center">
        <div className={`transition-all duration-[1400ms] ease-out ${ready ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.42em] text-[#d6b8d2]/80">
            For someone wonderful
          </p>
          <h1 className="font-script text-[3.7rem] leading-[1.05] text-[#f7e7f3] drop-shadow-[0_0_26px_rgba(220,157,203,.4)] sm:text-6xl">
            Welcome, Nishi
          </h1>
          <p className="mt-3 text-sm tracking-[0.06em] text-[#d6c9e5]/80">
            A little wonder, made just for you.
          </p>
        </div>

        <div className={`mt-7 flex flex-col items-center transition-all duration-1000 delay-300 ${ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0 pointer-events-none'}`}>
          <button
            type="button"
            onClick={onOpen}
            disabled={!ready}
            className="group relative min-h-12 rounded-full border border-[#d6b0ce]/70 bg-[linear-gradient(115deg,rgba(68,52,96,.95),rgba(117,74,117,.94),rgba(58,61,100,.95))] px-8 py-3 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_0_32px_rgba(181,130,177,.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_42px_rgba(209,155,198,.38)] disabled:cursor-default"
          >
            <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition group-hover:opacity-100" />
            <span className="relative">Step Inside</span>
          </button>
          <p className="mt-5 text-[10px] tracking-[0.3em] text-[#c9b4ca]/65">
            WITH LOVE, YOUR BILAL
            <span className="ml-1 text-[#d9afd1]">♥</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default ParticleTulipWelcome;
