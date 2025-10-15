import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import CurrentWeatherCard from "./components/CurrentWeatherCard.jsx";
import ForecastCard from "./components/ForecastCard.jsx";
import "./weatherPage.css";

export default function WeatherPage() {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const city = new URLSearchParams(useLocation().search).get("city");

  const API_BASE = import.meta.env.PROD
    ? ""
    : import.meta.env?.VITE_API_BASE || "";

  useEffect(() => {
    if (!city) return;

    (async () => {
      try {
        setLoading(true);
        setErr("");

        const curRes = await fetch(
          `${API_BASE}/api/current?city=${encodeURIComponent(city)}`
        );
        const foreRes = await fetch(
          `${API_BASE}/api/forecast?city=${encodeURIComponent(city)}`
        );

        const cur = await curRes.json();
        const fore = await foreRes.json();

        if (!curRes.ok) throw new Error(cur.error || "Current weather failed");
        if (!foreRes.ok) throw new Error(fore.error || "Forecast failed");

        setCurrent(cur);
        setForecast(fore);
      } catch (e) {
        setErr(e.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    })();
  }, [city]);

  return (
    <main className="weather-page">
      <div className="logo">WEATHERWEAR</div>
      <Link to="/" className="back-button">
        Explore another city ⭢
      </Link>

      {!city && (
        <p className="center">
          No city provided. <Link to="/">Go back</Link>
        </p>
      )}
      {loading && !err && <p className="center">Loading…</p>}
      {err && (
        <p className="center error">
          {err} — <Link to="/">Try another city</Link>
        </p>
      )}

      {!loading && !err && current && (
        <>
          <CurrentWeatherCard data={current} />
          {forecast?.list && <ForecastCard list={forecast.list} />}
        </>
      )}
    </main>
  );
}
