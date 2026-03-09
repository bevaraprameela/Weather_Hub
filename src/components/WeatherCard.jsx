import React, { useMemo } from "react";

function fmtTemp(v) {
  if (typeof v !== "number" || Number.isNaN(v)) return "—";
  return `${Math.round(v)}°`;
}

function formatLocalTime(unixSeconds, tzOffsetSeconds) {
  if (typeof unixSeconds !== "number") return null;
  const ms = (unixSeconds + (tzOffsetSeconds || 0)) * 1000;
  return new Date(ms).toLocaleString(undefined, {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

function iconKind(main) {
  const m = (main || "").toLowerCase();
  if (m.includes("clear")) return "sun";
  if (m.includes("cloud")) return "cloud";
  if (m.includes("rain") || m.includes("drizzle")) return "rain";
  if (m.includes("snow")) return "snow";
  if (m.includes("mist") || m.includes("fog") || m.includes("haze")) return "mist";
  if (m.includes("thunder")) return "storm";
  return "cloud";
}

function AnimatedIcon({ kind }) {
  // Minimal animated SVGs (portfolio-friendly, no external assets)
  if (kind === "sun") {
    return (
      <svg
        className="animate-floaty"
        width="110"
        height="110"
        viewBox="0 0 110 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="gSun" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(55 55) rotate(90) scale(40)">
            <stop stopColor="#FDE047" />
            <stop offset="1" stopColor="#FB923C" />
          </radialGradient>
        </defs>
        <g>
          <circle cx="55" cy="55" r="24" fill="url(#gSun)" />
          <g opacity="0.95">
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x="54"
                y="10"
                width="2"
                height="12"
                rx="1"
                fill="#FDE68A"
                transform={`rotate(${i * 45} 55 55)`}
              />
            ))}
          </g>
        </g>
      </svg>
    );
  }

  if (kind === "rain") {
    return (
      <svg
        className="animate-floaty"
        width="120"
        height="110"
        viewBox="0 0 120 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="gCloud" x1="20" y1="20" x2="100" y2="90">
            <stop stopColor="#E5E7EB" stopOpacity="0.95" />
            <stop offset="1" stopColor="#94A3B8" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M42 78c-12 0-22-9-22-21 0-11 8-20 19-21 3-13 15-22 29-22 16 0 29 12 30 27 13 1 22 11 22 24 0 13-11 23-24 23H42z"
          fill="url(#gCloud)"
        />
        {Array.from({ length: 5 }).map((_, i) => (
          <path
            key={i}
            d={`M${38 + i * 14} 86c2 8-2 14-6 18`}
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.9"
          />
        ))}
      </svg>
    );
  }

  if (kind === "snow") {
    return (
      <svg
        className="animate-floaty"
        width="120"
        height="110"
        viewBox="0 0 120 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="gCloud2" x1="20" y1="20" x2="100" y2="90">
            <stop stopColor="#E5E7EB" stopOpacity="0.95" />
            <stop offset="1" stopColor="#94A3B8" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M42 78c-12 0-22-9-22-21 0-11 8-20 19-21 3-13 15-22 29-22 16 0 29 12 30 27 13 1 22 11 22 24 0 13-11 23-24 23H42z"
          fill="url(#gCloud2)"
        />
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i} opacity="0.9">
            <path
              d={`M${38 + i * 14} 88v14`}
              stroke="#E0F2FE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d={`M${32 + i * 14} 95h12`}
              stroke="#E0F2FE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (kind === "storm") {
    return (
      <svg
        className="animate-floaty"
        width="120"
        height="110"
        viewBox="0 0 120 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="gCloud3" x1="20" y1="20" x2="100" y2="90">
            <stop stopColor="#CBD5E1" stopOpacity="0.95" />
            <stop offset="1" stopColor="#64748B" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path
          d="M42 78c-12 0-22-9-22-21 0-11 8-20 19-21 3-13 15-22 29-22 16 0 29 12 30 27 13 1 22 11 22 24 0 13-11 23-24 23H42z"
          fill="url(#gCloud3)"
        />
        <path
          d="M64 82l-10 16h10l-8 12"
          stroke="#FDE047"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // cloud / mist fallback
  return (
    <svg
      className="animate-floaty"
      width="120"
      height="110"
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gCloud4" x1="20" y1="20" x2="100" y2="90">
          <stop stopColor="#E5E7EB" stopOpacity="0.95" />
          <stop offset="1" stopColor="#94A3B8" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d="M42 78c-12 0-22-9-22-21 0-11 8-20 19-21 3-13 15-22 29-22 16 0 29 12 30 27 13 1 22 11 22 24 0 13-11 23-24 23H42z"
        fill="url(#gCloud4)"
      />
      <g opacity="0.55">
        <path d="M30 90h60" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
        <path d="M38 100h44" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function WeatherCard({ current, locationLabel, onRefresh }) {
  const main = current?.weather?.[0]?.main ?? "";
  const desc = current?.weather?.[0]?.description ?? "";
  const kind = useMemo(() => iconKind(main), [main]);

  const temp = current?.main?.temp;
  const feels = current?.main?.feels_like;
  const tz = current?.timezone;
  const updated = formatLocalTime(current?.dt, tz);
  const humidity = current?.main?.humidity;
  const windMs = current?.wind?.speed;
  const windKmh = typeof windMs === "number" ? Math.round(windMs * 3.6) : null;

  return (
    <section className="glass glass-hover rounded-3xl p-5 md:p-7">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <AnimatedIcon kind={kind} />
          <div className="pt-1">
            <div className="text-sm text-slate-700/80 dark:text-white/65">
              Current weather
              {updated ? (
                <span className="ml-2 text-xs text-slate-500/80 dark:text-white/45">
                  • {updated}
                </span>
              ) : null}
            </div>
            <div className="text-2xl font-semibold tracking-tight">
              {locationLabel || "—"}
            </div>
            <div className="mt-1 text-sm text-slate-700/80 dark:text-white/70 capitalize">
              {desc || main || "—"}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <div className="rounded-2xl bg-[color:var(--card-inner)] px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-[color:var(--ring)] dark:text-white/80">
                Humidity: {humidity != null ? `${humidity}%` : "—"}
              </div>
              <div className="rounded-2xl bg-[color:var(--card-inner)] px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-[color:var(--ring)] dark:text-white/80">
                Wind: {windKmh != null ? `${windKmh} km/h` : "—"}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 md:justify-end">
          <div className="text-right">
            <div className="text-5xl font-semibold leading-none">
              {fmtTemp(temp)}
            </div>
            <div className="mt-1 text-sm text-slate-700/80 dark:text-white/65">
              Feels like {fmtTemp(feels)}
            </div>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            className="glass glass-hover rounded-2xl px-4 py-3 text-sm font-semibold text-slate-900/90 dark:text-white/90"
          >
            Refresh
          </button>
        </div>
      </div>
    </section>
  );
}

