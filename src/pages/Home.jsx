import React, { lazy, useMemo } from "react";
import SearchBar from "../components/SearchBar.jsx";
import Highlights from "../components/Highlights.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import WeatherDetails from "../components/WeatherDetails.jsx";
import Loader from "../components/Loader.jsx";
import { useWeather } from "../hooks/useWeather.js";

const Forecast = lazy(() => import("../components/Forecast.jsx"));

function RecentPills({ items, onPick }) {
  if (!items?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {items.slice(0, 6).map((city) => (
        <button
          key={city}
          type="button"
          onClick={() => onPick(city)}
          className="glass glass-hover rounded-2xl px-3 py-2 text-xs font-semibold text-slate-900/90 dark:text-white/85"
          aria-label={`Search ${city}`}
        >
          {city}
        </button>
      ))}
    </div>
  );
}

export default function Home() {
  const {
    query,
    setQuery,
    current,
    forecast,
    loading,
    error,
    history,
    searchCity,
    refresh,
    derived,
  } = useWeather();

  const locationLabel = useMemo(
    () => derived.locationLabel || (current?.name ?? "—"),
    [derived.locationLabel, current?.name],
  );

  return (
    <div className="grid gap-4 md:gap-6">
      <SearchBar
        value={query}
        onChange={setQuery}
        onSearch={() => searchCity()}
        error={error}
        history={history}
        onPickHistory={(city) => {
          setQuery(city);
          searchCity(city);
        }}
        loading={loading}
      />

      <RecentPills
        items={history}
        onPick={(city) => {
          setQuery(city);
          searchCity(city);
        }}
      />

      {loading && !current ? <Loader label="Fetching weather…" /> : null}

      {current ? (
        <div className="grid gap-4 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-12">
            <Highlights current={current} forecast={forecast} />
          </div>

          <div className="md:col-span-7">
            <WeatherCard
              current={current}
              locationLabel={locationLabel}
              onRefresh={refresh}
            />
          </div>

          <div className="md:col-span-5">
            <WeatherDetails current={current} />
          </div>

          <div className="md:col-span-12">
            {forecast ? (
              <React.Suspense fallback={<Loader label="Loading forecast…" />}>
                <Forecast forecast={forecast} />
              </React.Suspense>
            ) : (
              <div className="glass rounded-3xl p-6 text-sm text-slate-700/80 dark:text-white/70">
                Forecast unavailable for this location.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="glass rounded-3xl p-6 text-sm text-slate-700/80 dark:text-white/75">
          Search for a city to get started, or allow geolocation to auto-load your
          current weather.
        </div>
      )}
    </div>
  );
}

