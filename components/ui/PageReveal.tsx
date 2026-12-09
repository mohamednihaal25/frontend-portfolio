"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function PageReveal() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide curtain after brief mount delay
    const t = setTimeout(() => setIsVisible(false), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Top panel — slides up */}
          <motion.div
            key="curtain-top"
            initial={{ scaleY: 1 }}
            exit={{
              scaleY: 0,
              transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] as [number, number, number, number], delay: 0 },
            }}
            style={{ originY: "top" }}
            aria-hidden="true"
            className={cn(
              "fixed inset-x-0 top-0 z-[9999] h-[50vh]",
              "bg-brand-500"
            )}
          />

          {/* Bottom panel — slides down */}
          <motion.div
            key="curtain-bottom"
            initial={{ scaleY: 1 }}
            exit={{
              scaleY: 0,
              transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] as [number, number, number, number], delay: 0.05 },
            }}
            style={{ originY: "bottom" }}
            aria-hidden="true"
            className={cn(
              "fixed inset-x-0 bottom-0 z-[9999] h-[50vh]",
              "bg-brand-500"
            )}
          />

          {/* Logo shown during curtain */}
          <motion.div
            key="curtain-logo"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
            aria-hidden="true"
            className="fixed inset-0 z-[9999] flex items-center justify-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-2xl font-bold text-white backdrop-blur-sm">
              MN
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
