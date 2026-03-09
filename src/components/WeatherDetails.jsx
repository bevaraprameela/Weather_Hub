import React from "react";

function item(label, value) {
  return { label, value: value ?? "—" };
}

function msToKmh(ms) {
  if (typeof ms !== "number") return null;
  return `${Math.round(ms * 3.6)} km/h`;
}

function formatVisibility(meters) {
  if (typeof meters !== "number") return "—";
  const km = meters / 1000;
  return `${km.toFixed(km >= 10 ? 0 : 1)} km`;
}

function formatTime(unixSeconds, tzOffsetSeconds) {
  if (typeof unixSeconds !== "number") return null;
  const ms = (unixSeconds + (tzOffsetSeconds || 0)) * 1000;
  // Use UTC so offset is already applied.
  return new Date(ms).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

export default function WeatherDetails({ current }) {
  const main = current?.main;
  const wind = current?.wind;
  const clouds = current?.clouds;
  const sys = current?.sys;
  const tz = current?.timezone;

  const items = [
    item("Humidity", main?.humidity != null ? `${main.humidity}%` : null),
    item("Wind", msToKmh(wind?.speed)),
    item("Gust", msToKmh(wind?.gust)),
    item("Pressure", main?.pressure != null ? `${main.pressure} hPa` : null),
    item("Visibility", formatVisibility(current?.visibility)),
    item("Feels like", main?.feels_like != null ? `${Math.round(main.feels_like)}°C` : null),
    item("Min / Max", main?.temp_min != null && main?.temp_max != null ? `${Math.round(main.temp_min)}° / ${Math.round(main.temp_max)}°` : null),
    item("Clouds", clouds?.all != null ? `${clouds.all}%` : null),
    item("Sunrise", formatTime(sys?.sunrise, tz)),
    item("Sunset", formatTime(sys?.sunset, tz)),
  ];

  return (
    <section className="glass glass-hover rounded-3xl p-5 md:p-7">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold tracking-tight">Details</h3>
        <div className="text-xs text-slate-600/80 dark:text-white/60">Units: metric</div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((it) => (
          <div
            key={it.label}
            className="rounded-2xl bg-[color:var(--card-inner)] px-4 py-3 ring-1 ring-[color:var(--ring)]"
          >
            <div className="text-xs text-slate-600/80 dark:text-white/60">{it.label}</div>
            <div className="mt-1 text-base font-semibold text-slate-900/90 dark:text-white/90">
              {it.value ?? "—"}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

