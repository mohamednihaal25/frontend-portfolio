"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider
        attribute="class"
        forcedTheme="dark"
        storageKey="portfolio-theme"
      >
        {children}
      </ThemeProvider>
    </MotionConfig>
  );
}
