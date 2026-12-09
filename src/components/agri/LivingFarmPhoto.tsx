import { useEffect, useRef } from "react";

export type LivingPhotoVariant = "hero" | "hens" | "brooder" | "chicks" | "eggs";

interface LivingFarmPhotoProps {
  src: string;
  videoSrc?: string;
  alt: string;
  variant?: LivingPhotoVariant;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}

type DustMote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  alpha: number;
};

type FeatherParticle = {
  x: number;
  y: number;
  len: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  swayPhase: number;
  alpha: number;
};

type GrainSparkle = {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
};

function createParticles(variant: LivingPhotoVariant) {
  const isHero = variant === "hero";
  const moteCount = isHero ? 26 : variant === "brooder" ? 20 : 16;
  const featherCount = variant === "eggs" ? 0 : isHero ? 5 : 3;
  const grainCount = variant === "eggs" ? 0 : isHero ? 16 : 10;

  const motes: DustMote[] = Array.from({ length: moteCount }, (_, i) => ({
    x: (i * 0.6180339887) % 1,
    y: (i * 0.3819660113) % 1,
    r: 1.1 + ((i * 7) % 10) * 0.18,
    vx: 0.008 + ((i * 3) % 7) * 0.0025,
    vy: variant === "brooder" ? -(0.012 + (i % 5) * 0.003) : -(0.006 + (i % 5) * 0.002),
    phase: i * 1.37,
    alpha: 0.28 + (i % 6) * 0.09,
  }));

  const feathers: FeatherParticle[] = Array.from({ length: featherCount }, (_, i) => ({
    x: (0.18 + i * 0.21) % 1,
    y: (0.15 + i * 0.19) % 0.78,
    len: 5 + (i % 3) * 2.2,
    vx: 0.012 + (i % 3) * 0.004,
    vy: 0.007 + (i % 2) * 0.004,
    angle: i * 0.9,
    spin: (i % 2 === 0 ? 1 : -1) * 0.45,
    swayPhase: i * 2.1,
    alpha: 0.32 + (i % 3) * 0.1,
  }));

  const grains: GrainSparkle[] = Array.from({ length: grainCount }, (_, i) => ({
    x: (0.08 + ((i * 0.173) % 0.86)),
    y: 0.74 + ((i * 0.097) % 0.22),
    r: 1.2 + (i % 3) * 0.55,
    phase: i * 1.9,
    speed: 1.8 + (i % 4) * 0.55,
  }));

  return { motes, feathers, grains };
}

export function LivingFarmPhoto({
  src,
  videoSrc,
  alt,
  variant = "hens",
  eager = false,
  className = "",
  imgClassName = "",
}: LivingFarmPhotoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay fallback handled via poster attribute.
      });
    }
  }, [videoSrc]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const { motes, feathers, grains } = createParticles(variant);
    let width = 0;
    let height = 0;
    let visible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => resize())
        : null;
    ro?.observe(container);

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;

      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      // 1. Morning golden sunbeams (or brooder warm heat-lamp bloom)
      ctx.save();
      ctx.globalCompositeOperation = "screen";

      if (variant === "brooder") {
        const flicker =
          0.76 +
          0.14 * Math.sin(t * 3.4) +
          0.1 * Math.sin(t * 7.9 + 1.2);
        const lampX = width * 0.52 + Math.sin(t * 0.6) * width * 0.02;
        const lampY = height * 0.08;
        const radius = Math.max(width, height) * 0.78;
        const grad = ctx.createRadialGradient(lampX, lampY, 4, lampX, lampY, radius);
        grad.addColorStop(0, `rgba(255, 206, 110, ${0.34 * flicker})`);
        grad.addColorStop(0.35, `rgba(255, 152, 54, ${0.18 * flicker})`);
        grad.addColorStop(1, "rgba(255, 130, 30, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      } else {
        const beams = [
          { x: 0.18, w: 0.24, speed: 0.45, phase: 0 },
          { x: 0.48, w: 0.2, speed: 0.38, phase: 1.7 },
          { x: 0.74, w: 0.16, speed: 0.52, phase: 3.1 },
        ];
        for (const beam of beams) {
          const pulse = 0.55 + 0.45 * Math.sin(t * beam.speed + beam.phase);
          const sway = Math.sin(t * 0.28 + beam.phase) * width * 0.03;
          const xTop = width * beam.x + sway;
          const xBottom = xTop + width * 0.24;
          const bW = width * beam.w;
          const grad = ctx.createLinearGradient(xTop, 0, xBottom, height);
          grad.addColorStop(0, `rgba(255, 224, 138, ${0.14 * pulse})`);
          grad.addColorStop(0.55, `rgba(246, 198, 92, ${0.07 * pulse})`);
          grad.addColorStop(1, "rgba(255, 224, 138, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(xTop - bW * 0.35, 0);
          ctx.lineTo(xTop + bW * 0.35, 0);
          ctx.lineTo(xBottom + bW * 0.65, height);
          ctx.lineTo(xBottom - bW * 0.55, height);
          ctx.closePath();
          ctx.fill();
        }
      }

      // 2. Scattered golden grain sparkles near ground
      for (const g of grains) {
        const glint = Math.max(0, Math.sin(t * g.speed + g.phase));
        const alpha = 0.12 + Math.pow(glint, 4) * 0.52;
        const gx = g.x * width;
        const gy = g.y * height;
        ctx.fillStyle = `rgba(255, 214, 102, ${alpha})`;
        ctx.beginPath();
        ctx.ellipse(gx, gy, g.r * 1.35, g.r * 0.85, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Floating golden dust motes
      for (const m of motes) {
        if (!reducedMotion) {
          m.x = (m.x + m.vx * dt + Math.sin(t * 0.9 + m.phase) * 0.004 * dt + 1) % 1;
          m.y = (m.y + m.vy * dt + 1) % 1;
        }
        const shimmer = 0.55 + 0.45 * Math.sin(t * 2.1 + m.phase);
        const mx = m.x * width;
        const my = m.y * height;
        const color =
          variant === "brooder"
            ? `rgba(255, 198, 96, ${m.alpha * shimmer})`
            : `rgba(255, 232, 156, ${m.alpha * shimmer})`;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Tiny floating down feathers
      for (const f of feathers) {
        if (!reducedMotion) {
          f.x = (f.x + f.vx * dt + Math.sin(t * 1.1 + f.swayPhase) * 0.01 * dt + 1) % 1;
          f.y = (f.y + f.vy * dt + 1) % 1;
          f.angle += f.spin * dt;
        }
        const fx = f.x * width;
        const fy = f.y * height;
        const wobble = Math.sin(t * 1.8 + f.swayPhase) * 0.25;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(f.angle + wobble);
        ctx.fillStyle = `rgba(255, 246, 224, ${f.alpha})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, f.len, f.len * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      if (!visible || reducedMotion) {
        rafId = null;
        return;
      }
      drawFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion) {
        drawFrame(performance.now());
        return;
      }
      if (rafId === null && visible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              visible = entry ? entry.isIntersecting : true;
              if (visible) start();
              else stop();
            },
            { threshold: 0.05 },
          )
        : null;

    io?.observe(container);
    start();

    return () => {
      stop();
      io?.disconnect();
      ro?.disconnect();
    };
  }, [variant]);

  const usePeckMotion = variant !== "eggs" && !videoSrc;
  const kenBurnsClass = videoSrc ? "" : variant === "hero" ? "living-kenburns-hero" : "living-kenburns";

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div className={`h-full w-full ${kenBurnsClass}`}>
        <div className={`h-full w-full ${usePeckMotion ? "living-organic-motion" : ""}`}>
          {videoSrc ? (
            <video
              ref={videoRef}
              src={videoSrc}
              poster={src}
              autoPlay
              loop
              muted
              playsInline
              preload={eager ? "auto" : "metadata"}
              aria-label={alt}
              className={imgClassName}
            />
          ) : (
            <img
              src={src}
              alt={alt}
              loading={eager ? "eager" : "lazy"}
              fetchPriority={eager ? "high" : undefined}
              decoding="async"
              className={imgClassName}
            />
          )}
        </div>
      </div>

      <div
        className={`absolute inset-0 ${variant === "brooder" ? "living-brooder-glow" : "living-sunlight-wash"}`}
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
