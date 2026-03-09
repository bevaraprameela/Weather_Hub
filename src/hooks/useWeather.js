import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  fetchCurrentByCity,
  fetchCurrentByCoords,
  fetchForecastByCoords,
} from "../services/weatherApi.js";

const HISTORY_KEY = "weather.history.v1";
const HISTORY_MAX = 8;

function readHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeHistory(items) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
}

function normalizeCity(city) {
  return city.trim().replace(/\s+/g, " ");
}

export function useWeather() {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState(() => readHistory());
  const lastCoordsRef = useRef(null);

  const pushHistory = useCallback((city) => {
    const normalized = normalizeCity(city);
    if (!normalized) return;
    setHistory((prev) => {
      const next = [normalized, ...prev.filter((c) => c.toLowerCase() !== normalized.toLowerCase())].slice(
        0,
        HISTORY_MAX,
      );
      writeHistory(next);
      return next;
    });
  }, []);

  const loadByCoords = useCallback(async (lat, lon, opts = { silent: false }) => {
    setError("");
    if (!opts.silent) setLoading(true);
    try {
      lastCoordsRef.current = { lat, lon };
      const [c, f] = await Promise.all([
        fetchCurrentByCoords(lat, lon),
        fetchForecastByCoords(lat, lon),
      ]);
      setCurrent(c);
      setForecast(f);
      if (c?.name) pushHistory(c.name);
    } catch (e) {
      setError(e?.message || "Failed to load weather.");
    } finally {
      if (!opts.silent) setLoading(false);
    }
  }, [pushHistory]);

  const searchCity = useCallback(
    async (cityRaw) => {
      const city = normalizeCity(cityRaw ?? query);
      if (!city) return;
      setError("");
      setLoading(true);
      try {
        const c = await fetchCurrentByCity(city);
        setCurrent(c);
        pushHistory(c.name || city);

        // Forecast endpoint works best with coords
        const lat = c?.coord?.lat;
        const lon = c?.coord?.lon;
        if (typeof lat === "number" && typeof lon === "number") {
          lastCoordsRef.current = { lat, lon };
          const f = await fetchForecastByCoords(lat, lon);
          setForecast(f);
        } else {
          setForecast(null);
        }
      } catch (e) {
        const message =
          e?.response?.status === 404
            ? "City not found. Check spelling and try again."
            : e?.message || "Failed to load weather.";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [pushHistory, query],
  );

  const refresh = useCallback(async () => {
    const coords = lastCoordsRef.current;
    if (!coords) return;
    await loadByCoords(coords.lat, coords.lon, { silent: false });
  }, [loadByCoords]);

  useEffect(() => {
    let cancelled = false;

    if (!navigator.geolocation) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (cancelled) return;
        const { latitude, longitude } = pos.coords;
        loadByCoords(latitude, longitude, { silent: false });
      },
      () => {
        // Ignore; user can search manually.
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 120000 },
    );

    return () => {
      cancelled = true;
    };
  }, [loadByCoords]);

  const derived = useMemo(() => {
    const city = current?.name ?? "";
    const country = current?.sys?.country ?? "";
    const locationLabel = country ? `${city}, ${country}` : city;
    return { locationLabel };
  }, [current]);

  return {
    query,
    setQuery,
    current,
    forecast,
    loading,
    error,
    history,
    searchCity,
    loadByCoords,
    refresh,
    derived,
  };
}

