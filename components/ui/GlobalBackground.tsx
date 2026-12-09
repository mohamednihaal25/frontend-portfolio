"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    let width = 0;
    let height = 0;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }
    resize();

    type P = { x:number; y:number; vx:number; vy:number; r:number; alpha:number; pulse:number; ps:number };
    const COUNT = window.matchMedia("(max-width: 640px)").matches ? 18 : 32;
    const particles: P[] = Array.from({ length: COUNT }, () => ({
      x:     Math.random() * width,
      y:     Math.random() * height,
      vx:    (Math.random() - 0.5) * 0.22,
      vy:    (Math.random() - 0.5) * 0.14,
      r:     Math.random() * 1.6 + 0.5,
      alpha: Math.random() * 0.5 + 0.15,
      pulse: Math.random() * Math.PI * 2,
      ps:    Math.random() * 0.01 + 0.005,
    }));

    function draw() {
      if (!ctx || !canvas) return;
      animId = 0;
      if (document.hidden) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgb(148, 163, 255)";

      particles.forEach((p) => {
        p.pulse += p.ps;
        ctx.globalAlpha = p.alpha * (0.5 + 0.5 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -4)       p.x = width + 4;
        if (p.x > width + 4) p.x = -4;
        if (p.y < -4)        p.y = height + 4;
        if (p.y > height + 4) p.y = -4;
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        cancelAnimationFrame(animId);
        animId = 0;
      } else if (!animId) {
        animId = requestAnimationFrame(draw);
      }
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function GlobalBackground() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Animated colour orbs */}
      {!reduce && (
        <>
          <motion.div
            animate={{ x: [0, 30, -10, 0], y: [0, -20, 14, 0] }}
            transition={{ duration: 22, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-[120px]"
            style={{ background: "rgba(99,102,241,0.14)" }}
          />
          <motion.div
            animate={{ x: [0, -24, 10, 0], y: [0, 28, -14, 0] }}
            transition={{ duration: 28, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 4 }}
            className="absolute top-[40%] -right-40 h-[500px] w-[500px] rounded-full blur-[120px]"
            style={{ background: "rgba(139,92,246,0.11)" }}
          />
          <motion.div
            animate={{ x: [0, 16, -8, 0], y: [0, -14, 20, 0] }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 8 }}
            className="absolute bottom-[10%] left-[20%] h-[400px] w-[400px] rounded-full blur-[120px]"
            style={{ background: "rgba(79,70,229,0.10)" }}
          />
        </>
      )}

      {/* Floating particles */}
      {!reduce && <ParticleCanvas />}
    </div>
  );
}
