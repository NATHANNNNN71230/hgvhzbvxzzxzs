"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

/**
 * ThemeToggle permet de basculer entre les modes sombre et clair.
 * Il lit la préférence en localStorage ou la détecte via le média
 * `prefers-color-scheme` lors du montage, puis applique ou retire la
 * classe `light` sur l’élément <html>.  Un simple filtre CSS est
 * utilisé dans globals.css pour inverser les couleurs.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Initialiser le thème selon la préférence stockée ou système.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("theme") as "dark" | "light" | null;
    const systemPrefersLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
    const initial: "dark" | "light" = stored || (systemPrefersLight ? "light" : "dark");
    setTheme(initial);
    document.documentElement.classList.toggle("light", initial === "light");
  }, []);

  function toggle() {
    const next: "dark" | "light" = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    localStorage.setItem("theme", next);
    // Trigger a Plausible analytics event whenever the theme is toggled.
    // Include the new mode as a property for analysis.
    (window as any).plausible?.("Theme_Toggled", { props: { mode: next } });
  }
  return (
    <button
      onClick={toggle}
      className="flex items-center justify-center rounded-full p-1.5 transition-transform duration-200 hover:scale-110 active:scale-95 bg-white/10 text-white hover:bg-white/20"
      aria-label="Basculer le thème"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}