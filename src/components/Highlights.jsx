import React, { useMemo } from "react";

function roundTemp(v) {
  if (typeof v !== "number" || Number.isNaN(v)) return null;
  return Math.round(v);
}

function formatTime(unixSeconds, tzOffsetSeconds) {
  if (typeof unixSeconds !== "number") return null;
  const ms = (unixSeconds + (tzOffsetSeconds || 0)) * 1000;
  return new Date(ms).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

function maxPopNext24h(list) {
  const next = (list || []).slice(0, 8); // 24h
  const pops = next.map((x) => x?.pop).filter((p) => typeof p === "number");
  if (!pops.length) return null;
  return Math.round(Math.max(...pops) * 100);
}

function Stat({ label, value, hint }) {
  return (
    <div className="rounded-2xl bg-[color:var(--card-inner)] px-4 py-3 ring-1 ring-[color:var(--ring)]">
      <div className="text-xs text-slate-600/80 dark:text-white/60">{label}</div>
      <div className="mt-1 text-base font-semibold text-slate-900/90 dark:text-white/90">
        {value ?? "—"}
      </div>
      {hint ? (
        <div className="mt-1 text-xs text-slate-500/80 dark:text-white/45">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export default function Highlights({ current, forecast }) {
  const tz = current?.timezone;
  const sunrise = formatTime(current?.sys?.sunrise, tz);
  const sunset = formatTime(current?.sys?.sunset, tz);

  const feels = roundTemp(current?.main?.feels_like);
  const minNow = roundTemp(current?.main?.temp_min);
  const maxNow = roundTemp(current?.main?.temp_max);
  const humidity = current?.main?.humidity;

  const pop = useMemo(() => maxPopNext24h(forecast?.list), [forecast?.list]);
  const desc = current?.weather?.[0]?.description;

  return (
    <section className="glass glass-hover overflow-hidden rounded-3xl">
      <div className="relative px-5 py-5 md:px-7 md:py-6">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400/80 via-violet-400/70 to-emerald-400/70" />

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-slate-600/80 dark:text-white/60">
              Today
            </div>
            <div className="mt-1 text-2xl font-semibold tracking-tight">
              Highlights
            </div>
            <div className="mt-1 text-sm text-slate-700/80 dark:text-white/65 capitalize">
              {desc || "—"}
            </div>
          </div>

          <div className="text-sm font-semibold text-slate-700/80 dark:text-white/70">
            {typeof minNow === "number" && typeof maxNow === "number" ? (
              <span>
                High <span className="text-slate-900 dark:text-white">{maxNow}°</span>{" "}
                • Low{" "}
                <span className="text-slate-900 dark:text-white">{minNow}°</span>
              </span>
            ) : (
              <span>—</span>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Feels like" value={feels != null ? `${feels}°C` : null} />
          <Stat
            label="Precip chance"
            value={pop != null ? `${pop}%` : null}
            hint="Next 24h (3‑hour steps)"
          />
          <Stat label="Sunrise" value={sunrise} />
          <Stat label="Sunset" value={sunset} />
          <Stat label="Humidity" value={humidity != null ? `${humidity}%` : null} />
          <Stat
            label="Pressure"
            value={
              current?.main?.pressure != null ? `${current.main.pressure} hPa` : null
            }
          />
          <Stat
            label="Visibility"
            value={
              typeof current?.visibility === "number"
                ? `${(current.visibility / 1000).toFixed(1)} km`
                : null
            }
          />
          <Stat
            label="Cloud cover"
            value={current?.clouds?.all != null ? `${current.clouds.all}%` : null}
          />
        </div>
      </div>
    </section>
  );
}

