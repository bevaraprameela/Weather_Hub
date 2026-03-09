import React, { Suspense, useEffect, useMemo, useState } from "react";
import Home from "./pages/Home.jsx";

const THEME_KEY = "weather.theme";

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : "dark";
  });

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const themeLabel = useMemo(() => (theme === "dark" ? "Dark" : "Light"), [theme]);

  return (
    <div className="app-bg text-slate-900 dark:text-white">
      <div className="app-content">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 pb-4 pt-6">
          <div className="flex items-center gap-3">
            <div className="glass grid h-10 w-10 place-items-center rounded-2xl">
              <span className="text-lg font-semibold">W</span>
            </div>
            <div>
              <div className="text-sm text-slate-700/80 dark:text-white/70">
                WeatherHub
              </div>
              <div className="text-lg font-semibold tracking-tight">
                Interactive Forecast Dashboard
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            className="glass glass-hover rounded-2xl px-4 py-2 text-sm font-semibold text-slate-900/90 dark:text-white/90"
            aria-label="Toggle theme"
            aria-pressed={theme === "dark"}
          >
            <span className="inline-flex items-center gap-2">
              <span
                className="grid h-6 w-6 place-items-center rounded-xl bg-black/5 text-slate-700 dark:bg-white/10 dark:text-white/80"
                aria-hidden="true"
              >
                {theme === "dark" ? "☾" : "☀"}
              </span>
              {themeLabel} mode
            </span>
          </button>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-10">
          <Suspense
            fallback={
              <div className="glass rounded-3xl p-8 text-slate-700 dark:text-white/80">
                Loading…
              </div>
            }
          >
            <Home />
          </Suspense>
        </main>

        <footer className="mx-auto w-full max-w-6xl px-4 pb-10 pt-2 text-xs text-slate-600/80 dark:text-white/60">
          Powered by OpenWeather. Built with React + Vite.
        </footer>
      </div>
    </div>
  );
}

