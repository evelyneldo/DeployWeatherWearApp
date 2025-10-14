import React from "react";
import getOutfit from "../utils/getOutfit";

export default function CurrentWeatherCard({ data }) {
  const temp = Math.round(data.main.temp);
  const main = data.weather?.[0]?.main || "";
  const desc = data.weather?.[0]?.description || "";
  const icon = data.weather?.[0]?.icon || "01d";
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  const outfit = getOutfit(temp, main);

  return (
    <section className="now-card">
      <p className="now-sub">Now in {data.name}</p>
      <h1 className="now-temp">
        {temp}°C <img className="now-icon" src={iconUrl} alt={main} />
      </h1>
      <p className="now-cond">{desc || main}</p>
      <p className="now-wear">👕 Wear: {outfit}</p>
    </section>
  );
}
