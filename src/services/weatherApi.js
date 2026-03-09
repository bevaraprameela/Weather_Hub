import axios from "axios";

const API_BASE = "https://api.openweathermap.org/data/2.5";

function getApiKey() {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!key) {
    throw new Error(
      "Missing VITE_OPENWEATHER_API_KEY. Create a .env file (see .env.example).",
    );
  }
  return key;
}

const http = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

export async function fetchCurrentByCity(city) {
  const { data } = await http.get("/weather", {
    params: { q: city, units: "metric", appid: getApiKey() },
  });
  return data;
}

export async function fetchCurrentByCoords(lat, lon) {
  const { data } = await http.get("/weather", {
    params: { lat, lon, units: "metric", appid: getApiKey() },
  });
  return data;
}

// 5-day forecast in 3-hour steps (free tier)
export async function fetchForecastByCoords(lat, lon) {
  const { data } = await http.get("/forecast", {
    params: { lat, lon, units: "metric", appid: getApiKey() },
  });
  return data;
}

