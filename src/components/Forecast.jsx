import React, { useMemo } from "react";
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

function groupDaily(list) {
  // list is 3-hour steps. Pick the point closest to 12:00 for each day.
  const byDate = new Map();
  for (const it of list || []) {
    const dt = new Date(it.dt * 1000);
    const key = dt.toISOString().slice(0, 10);
    if (!byDate.has(key)) byDate.set(key, []);
    byDate.get(key).push(it);
  }

  const days = [];
  for (const [key, items] of byDate.entries()) {
    const target = items.reduce((best, cur) => {
      const bestHour = new Date(best.dt * 1000).getHours();
      const curHour = new Date(cur.dt * 1000).getHours();
      return Math.abs(curHour - 12) < Math.abs(bestHour - 12) ? cur : best;
    }, items[0]);
    const temps = items.map((x) => x?.main?.temp).filter((t) => typeof t === "number");
    const min = temps.length ? Math.min(...temps) : null;
    const max = temps.length ? Math.max(...temps) : null;
    days.push({ key, item: target, min, max });
  }
  return days.slice(0, 5);
}

function dayLabel(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  return d.toLocaleDateString(undefined, { weekday: "short" });
}

export default function Forecast({ forecast }) {
  const list = forecast?.list ?? [];

  const daily = useMemo(() => groupDaily(list), [list]);
  const next24h = useMemo(() => list.slice(0, 8), [list]); // 8 * 3h = 24h

  const chartData = useMemo(() => {
    const labels = next24h.map((p) =>
      new Date(p.dt * 1000).toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
      }),
    );
    const temps = next24h.map((p) => p?.main?.temp);
    return {
      labels,
      datasets: [
        {
          label: "Temp (°C)",
          data: temps,
          tension: 0.35,
          borderColor: "rgba(56, 189, 248, 0.95)",
          backgroundColor: (ctx) => {
            const { chart } = ctx;
            const { ctx: canvas, chartArea } = chart;
            if (!chartArea) return "rgba(56, 189, 248, 0.20)";
            const g = canvas.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            g.addColorStop(0, "rgba(56, 189, 248, 0.35)");
            g.addColorStop(1, "rgba(56, 189, 248, 0.04)");
            return g;
          },
          fill: true,
          pointRadius: 2.5,
        },
      ],
    };
  }, [next24h]);

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          displayColors: false,
          callbacks: {
            label: (ctx) => `${Math.round(ctx.parsed.y)}°C`,
          },
        },
        legend: { display: false },
      },
      scales: {
        x: {
          grid: { color: "rgba(148, 163, 184, 0.18)" },
          ticks: { color: "rgba(100, 116, 139, 0.9)" },
        },
        y: {
          grid: { color: "rgba(148, 163, 184, 0.18)" },
          ticks: {
            color: "rgba(100, 116, 139, 0.9)",
            callback: (v) => `${v}°`,
          },
        },
      },
    }),
    [],
  );

  return (
    <section className="glass glass-hover rounded-3xl p-5 md:p-7">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Forecast</h3>
          <div className="text-xs text-slate-600/80 dark:text-white/60">
            Next 5 days + temperature trend (next 24h in 3‑hour steps)
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
        {daily.map(({ key, item, min, max }) => (
          <div
            key={key}
            className="rounded-2xl bg-[color:var(--card-inner)] px-4 py-4 ring-1 ring-[color:var(--ring)]"
          >
            <div className="text-sm font-semibold">{dayLabel(key)}</div>
            <div className="mt-1 text-xs text-slate-600/80 dark:text-white/65 capitalize">
              {item?.weather?.[0]?.description ?? "—"}
            </div>
            <div className="mt-3 text-2xl font-semibold">
              {typeof item?.main?.temp === "number"
                ? `${Math.round(item.main.temp)}°`
                : "—"}
            </div>
            <div className="mt-2 text-xs text-slate-600/80 dark:text-white/60">
              {typeof min === "number" && typeof max === "number"
                ? `Min ${Math.round(min)}° • Max ${Math.round(max)}°`
                : "—"}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 h-56 rounded-2xl bg-[color:var(--card-inner)] p-3 ring-1 ring-[color:var(--ring)] md:h-64">
        <Line data={chartData} options={chartOptions} />
      </div>
    </section>
  );
}

