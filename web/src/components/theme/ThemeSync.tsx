"use client";

import { useEffect } from "react";
import { useDashboardStore } from "@/store/useDashboardStore";

export function ThemeSync() {
  const theme = useDashboardStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    const isDark =
      theme === "dark" ||
      (theme === "system" &&
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    root.classList.remove("light", "dark");
    root.classList.add(isDark ? "dark" : "light");
  }, [theme]);

  return null;
}
