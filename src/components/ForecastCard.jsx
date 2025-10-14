import React from "react";
import getOutfit from "../utils/getOutfit";

function pickDailySlices(list) {
  const byDate = list.reduce((m, item) => {
    const d = item.dt_txt.split(" ")[0];
    (m[d] ||= []).push(item);
    return m;
  }, {});
  const days = Object.keys(byDate).slice(0, 5);
  return days.map((d) => {
    const slots = byDate[d];
    const noon = slots.find((s) => s.dt_txt.includes("12:00:00"));
    return noon || slots[Math.floor(slots.length / 2)];
  });
}

export default function ForecastCard({ list }) {
  const days = pickDailySlices(list);

  return (
    <section className="forecast-wrap">
      <div className="section-title">5 Day Forecast</div>
      <div className="forecast-row">
        {days.map((it, i) => {
          const date = new Date(it.dt_txt);
          const weekday = date.toLocaleDateString(undefined, {
            weekday: "short",
          });
          const hi = Math.round(it.main.temp_max);
          const lo = Math.round(it.main.temp_min);
          const main = it.weather?.[0]?.main || "";
          const desc = it.weather?.[0]?.description || "";
          const icon = it.weather?.[0]?.icon || "01d";

          return (
            <div key={i} className="forecast-col">
              <p className="f-day">{weekday} ☀️</p>
              <div className="f-card">
                <img
                  className="f-icon"
                  src={`https://openweathermap.org/img/wn/${icon}.png`}
                  alt={desc}
                />
                <p className="f-hi-lo">
                  {hi}° / {lo}°
                </p>
                <p className="f-desc">{desc}</p>
                <p className="f-wear">{getOutfit((hi + lo) / 2, main)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
