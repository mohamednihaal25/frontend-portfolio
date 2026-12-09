"use client";

import { useRef, useCallback, useEffect } from "react";
import "./BorderGlow.css";

// ── Helpers ───────────────────────────────────────────────────────
function parseHSL(hslStr: string): { h: number; s: number; l: number } {
  const m = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!m) return { h: 240, s: 70, l: 70 };
  return { h: parseFloat(m[1]), s: parseFloat(m[2]), l: parseFloat(m[3]) };
}

function buildGlowVars(glowColor: string, intensity: number): Record<string, string> {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const ops  = [100, 60, 50, 40, 30, 20, 10];
  const keys = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  const vars: Record<string, string> = {};
  for (let i = 0; i < ops.length; i++) {
    vars[`--glow-color${keys[i]}`] =
      `hsl(${base} / ${Math.min(ops[i] * intensity, 100)}%)`;
  }
  return vars;
}

const GRADIENT_POSITIONS = [
  "80% 55%","69% 34%","8% 6%","41% 38%","86% 85%","82% 18%","51% 4%",
];
const GRADIENT_KEYS = [
  "--gradient-one","--gradient-two","--gradient-three","--gradient-four",
  "--gradient-five","--gradient-six","--gradient-seven",
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildGradientVars(colors: string[]): Record<string, string> {
  const vars: Record<string, string> = {};
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    vars[GRADIENT_KEYS[i]] =
      `radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`;
  }
  vars["--gradient-base"] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}

// ── Component ─────────────────────────────────────────────────────
interface BorderGlowProps {
  children:        React.ReactNode;
  className?:      string;
  edgeSensitivity?: number;
  glowColor?:      string;
  backgroundColor?: string;
  borderRadius?:   number;
  glowRadius?:     number;
  glowIntensity?:  number;
  coneSpread?:     number;
  fillOpacity?:    number;
  colors?:         string[];
}

export function BorderGlow({
  children,
  className        = "",
  edgeSensitivity  = 30,
  glowColor        = "240 70 70",
  backgroundColor  = "#0d0f14",
  borderRadius     = 16,
  glowRadius       = 40,
  glowIntensity    = 1.0,
  coneSpread       = 25,
  fillOpacity      = 0.4,
  colors           = ["#6366f1", "#8b5cf6", "#3b82f6"],
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef<number | null>(null);

  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    pointer.current = { x: e.clientX, y: e.clientY };
    if (frame.current !== null) return;

    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const card = cardRef.current;
      const point = pointer.current;
      if (!card || !point) return;

      const rect = card.getBoundingClientRect();
      const x = point.x - rect.left;
      const y = point.y - rect.top;
      const dx = x - rect.width / 2;
      const dy = y - rect.height / 2;
      const edge = Math.min(
        Math.max(
          Math.abs(dx) / (rect.width / 2) || 0,
          Math.abs(dy) / (rect.height / 2) || 0
        ),
        1
      );
      let angle = dx === 0 && dy === 0
        ? 0
        : Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      if (angle < 0) angle += 360;

      card.style.setProperty("--edge-proximity", (edge * 100).toFixed(3));
      card.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
    });
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    el.addEventListener("pointermove", handlePointerMove);
    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [handlePointerMove]);

  const glowVars     = buildGlowVars(glowColor, glowIntensity);
  const gradientVars = buildGradientVars(colors);

  const cssVars = {
    "--card-bg":         backgroundColor,
    "--edge-sensitivity": edgeSensitivity,
    "--border-radius":   `${borderRadius}px`,
    "--glow-padding":    `${glowRadius}px`,
    "--cone-spread":      coneSpread,
    "--fill-opacity":     fillOpacity,
    ...glowVars,
    ...gradientVars,
  } as React.CSSProperties;

  return (
    <div
      ref={cardRef}
      className={`border-glow-card ${className}`}
      style={cssVars}
    >
      <span className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}
