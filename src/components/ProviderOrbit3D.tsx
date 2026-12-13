import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { SiteCopy } from "../i18n";
import ProviderGlyph from "./ProviderGlyph";

interface ProviderOrbit3DProps {
  copy: SiteCopy["home"]["providers"];
}

interface OrbitCoords {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

function computeOrbitPosition(
  index: number,
  total: number,
  angle: number,
  rx: number,
  ry: number,
  rz: number,
): OrbitCoords {
  const theta = angle + (index / total) * Math.PI * 2;
  const x = Math.cos(theta) * rx;
  const z = Math.sin(theta) * rz;
  const y = Math.sin(theta) * ry;
  const depth = (z / rz + 1) / 2; // 0 (back) .. 1 (front)
  const scale = 0.72 + depth * 0.34;
  const opacity = 0.42 + depth * 0.58;
  const zIndex = Math.round(depth * 40);
  return { x, y, scale, opacity, zIndex };
}

export default function ProviderOrbit3D({ copy }: ProviderOrbit3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pausedRef = useRef(false);
  const hoverPausedRef = useRef(false);
  const angleRef = useRef(0.35);
  const targetAngleRef = useRef<number | null>(null);
  const tiltRef = useRef({ rx: 0, ry: 0, targetRx: 0, targetRy: 0 });
  const stageWidthRef = useRef(1040);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => setReducedMotion(mq.matches);
    syncReduced();
    mq.addEventListener("change", syncReduced);
    return () => mq.removeEventListener("change", syncReduced);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateWidth = () => {
      stageWidthRef.current = stage.clientWidth || 1040;
    };
    updateWidth();

    let ro: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(updateWidth);
      ro.observe(stage);
    }

    const total = copy.items.length;

    const applyPositions = (angle: number) => {
      const w = stageWidthRef.current;
      const rx = Math.min(430, Math.max(135, w * 0.4));
      const rz = Math.min(130, Math.max(70, w * 0.13));
      const ry = Math.min(54, Math.max(28, w * 0.052));

      for (let i = 0; i < total; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const pos = computeOrbitPosition(i, total, angle, rx, ry, rz);
        el.style.transform = `translate3d(calc(-50% + ${pos.x.toFixed(1)}px), calc(-50% + ${pos.y.toFixed(1)}px), 0) scale(${pos.scale.toFixed(3)})`;
        el.style.opacity = pos.opacity.toFixed(3);
        el.style.zIndex = String(pos.zIndex);
      }
    };

    applyPositions(angleRef.current);

    if (reducedMotion) {
      return () => {
        ro?.disconnect();
      };
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (targetAngleRef.current !== null) {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) < 0.002) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 6);
        }
      } else if (!pausedRef.current && !hoverPausedRef.current) {
        angleRef.current += dt * 0.24;
      }

      const tilt = tiltRef.current;
      tilt.rx += (tilt.targetRx - tilt.rx) * Math.min(1, dt * 8);
      tilt.ry += (tilt.targetRy - tilt.ry) * Math.min(1, dt * 8);
      if (planeRef.current) {
        planeRef.current.style.transform = `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`;
      }

      applyPositions(angleRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [copy.items.length, reducedMotion]);

  const handleStageMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    tiltRef.current.targetRy = nx * 7;
    tiltRef.current.targetRx = -ny * 5;
  };

  const handleStageMouseLeave = () => {
    hoverPausedRef.current = false;
    tiltRef.current.targetRx = 0;
    tiltRef.current.targetRy = 0;
  };

  const handleFocusProvider = (index: number) => {
    const total = copy.items.length;
    const desired = Math.PI / 2 - (index / total) * Math.PI * 2;
    const twoPi = Math.PI * 2;
    let delta = (((desired - angleRef.current) % twoPi) + twoPi) % twoPi;
    if (delta > Math.PI) delta -= twoPi;
    targetAngleRef.current = angleRef.current + delta;
  };

  return (
    <section className="border-y border-hairline bg-canvas py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-6 text-center">
        <div className="space-y-3">
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] leading-[1.15] text-ink">
            {copy.title}
          </h2>
          <p className="text-[16px] text-ink-secondary">{copy.subtitle}</p>
        </div>

        {/* 3D Perspective Orbital Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative mx-auto max-w-[1100px] h-[320px] sm:h-[360px] select-none"
          style={{ perspective: "1100px" }}
        >
          <div
            ref={planeRef}
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Tilted architectural orbit rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[78%] max-w-[860px] rounded-full border border-hairline"
              style={{ transform: "translate(-50%, -50%) rotateX(74deg)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[54%] max-w-[590px] rounded-full border border-hairline opacity-70"
              style={{ transform: "translate(-50%, -50%) rotateX(74deg)" }}
            />

            {/* Central Tuulik Core Hub (zIndex = 20 so front providers orbit in front and back behind) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ zIndex: 20 }}
            >
              <div
                className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-[20px] border border-strong bg-elevated"
                style={{ boxShadow: "var(--shadow-window)" }}
              >
                <img
                  src="/logo-128.png"
                  alt=""
                  width="44"
                  height="44"
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl"
                />
              </div>
              <div className="mt-3 h-2 w-12 rounded-full bg-ink/10 blur-[3px]" />
            </div>

            {/* 11 Real Full-Colour Provider Nodes */}
            {copy.items.map((item, idx) => {
              const initPos = computeOrbitPosition(idx, copy.items.length, 0.35, 430, 54, 130);
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => {
                    hoverPausedRef.current = true;
                  }}
                  onMouseLeave={() => {
                    hoverPausedRef.current = false;
                  }}
                  onFocus={() => {
                    hoverPausedRef.current = true;
                    handleFocusProvider(idx);
                  }}
                  onBlur={() => {
                    hoverPausedRef.current = false;
                  }}
                  onClick={() => handleFocusProvider(idx)}
                  className="absolute left-1/2 top-1/2 inline-flex items-center gap-2.5 rounded-2xl border border-hairline bg-elevated px-3.5 py-2 sm:px-4 sm:py-2.5 text-[13.5px] sm:text-[14.5px] font-medium text-ink whitespace-nowrap shadow-[var(--shadow-card)] hover:border-strong transition-[border-color,box-shadow] duration-150 cursor-pointer will-change-transform"
                  style={{
                    transform: `translate3d(calc(-50% + ${initPos.x.toFixed(1)}px), calc(-50% + ${initPos.y.toFixed(1)}px), 0) scale(${initPos.scale.toFixed(3)})`,
                    opacity: initPos.opacity,
                    zIndex: initPos.zIndex,
                  }}
                >
                  <ProviderGlyph id={item.id} size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Pause / Play control for continuous 3D orbit (motion.md rule) */}
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={paused ? copy.playLabel : copy.pauseLabel}
              aria-pressed={paused}
              className="absolute bottom-2 right-2 z-50 inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-elevated text-ink-secondary hover:border-strong hover:text-ink transition-colors cursor-pointer"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
