import React, { useEffect, useRef, useState } from "react";

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SearchBar({
  value,
  onChange,
  onSearch,
  error,
  history = [],
  onPickHistory,
  loading,
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (!wrapperRef.current) return;
      if (wrapperRef.current.contains(e.target)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className="glass rounded-3xl p-4 md:p-5" ref={wrapperRef}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-600/70 dark:text-white/50">
            <SearchIcon />
          </div>
          <input
            className="w-full rounded-2xl bg-white/60 px-10 py-3 text-sm text-slate-900 placeholder:text-slate-500/80 outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-sky-400/50 dark:bg-white/10 dark:text-white dark:placeholder:text-white/45 dark:ring-white/10"
            placeholder="Search city (e.g. Berlin, Hyderabad, San Francisco)…"
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSearch();
              if (e.key === "Escape") setOpen(false);
            }}
            spellCheck={false}
            aria-label="Search city"
          />

          {value ? (
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-black/5 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-black/10 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15"
              aria-label="Clear search"
            >
              Clear
            </button>
          ) : null}

          {open && history.length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-10 overflow-hidden rounded-2xl border border-black/10 bg-white/80 backdrop-blur-xl dark:border-white/15 dark:bg-black/40">
              <div className="px-3 py-2 text-xs text-slate-600/80 dark:text-white/60">
                Recent searches
              </div>
              <div className="max-h-56 overflow-auto">
                {history.map((city) => (
                  <button
                    key={city}
                    type="button"
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-slate-800/90 hover:bg-black/5 dark:text-white/85 dark:hover:bg-white/10"
                    onClick={() => {
                      onPickHistory(city);
                      setOpen(false);
                    }}
                  >
                    <span>{city}</span>
                    <span className="text-xs text-slate-500/70 dark:text-white/45">
                      ↵
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={onSearch}
            className="glass glass-hover rounded-2xl px-4 py-3 text-sm font-semibold text-slate-900/90 disabled:opacity-50 dark:text-white/90"
          >
            {loading ? "Searching…" : "Search"}
          </button>
        </div>
      </div>

      {error ? (
        <div className="mt-3 rounded-2xl bg-rose-500/12 px-3 py-2 text-sm text-rose-700 ring-1 ring-rose-400/25 dark:bg-rose-500/15 dark:text-rose-200">
          {error}
        </div>
      ) : null}
    </div>
  );
}

