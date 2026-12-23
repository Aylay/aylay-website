"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { usePathname } from "next/navigation";

type Theme = "light" | "dark";
// theme vaut null au rendu serveur et pendant l'hydratation.
type ThemeContext = { theme: Theme | null; toggle: () => void; setTheme: (t: Theme) => void };

const Ctx = createContext<ThemeContext | null>(null);

const FOUC_SCRIPT = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t||'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => { listeners.delete(onChange); };
}

function readTheme(): Theme {
  try {
    return (localStorage.getItem("theme") as Theme) || "dark";
  } catch {
    return (document.documentElement.dataset.theme as Theme) || "dark";
  }
}

function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch {}
  listeners.forEach((l) => l());
}

function toggle() {
  setTheme(readTheme() === "dark" ? "light" : "dark");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => null);
  const pathname = usePathname();

  useServerInsertedHTML(() => (
    <script dangerouslySetInnerHTML={{ __html: FOUC_SCRIPT }} />
  ));

  // À chaque navigation (y compris changement de langue), on réapplique le
  // thème stocké sur <html>.
  useEffect(() => {
    document.documentElement.dataset.theme = readTheme();
  }, [pathname]);

  return <Ctx.Provider value={{ theme, toggle, setTheme }}>{children}</Ctx.Provider>;
}

export function useTheme() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}