"use client";

import { useState, useEffect, useRef } from "react";

type ScrollDirection = "up" | "down";

export function useScrollDirection(threshold = 10): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>("up");
  const lastScrollY = useRef(0);
  const directionRef = useRef<ScrollDirection>("up");
  const frame = useRef<number | null>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateDirection = () => {
      frame.current = null;
      const current = window.scrollY;
      const diff = current - lastScrollY.current;

      if (Math.abs(diff) < threshold) return;

      lastScrollY.current = current;
      const nextDirection = diff > 0 ? "down" : "up";
      if (nextDirection !== directionRef.current) {
        directionRef.current = nextDirection;
        setDirection(nextDirection);
      }
    };

    const handleScroll = () => {
      if (frame.current === null) {
        frame.current = requestAnimationFrame(updateDirection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [threshold]);

  return direction;
}
