export default function getOutfit(tempC, condition = "") {
  const c = (condition || "").toLowerCase();

  if (c.includes("snow")) return "Boots, thermal layers & heavy coat";
  if (c.includes("rain") || c.includes("drizzle"))
    return "Raincoat & waterproof shoes";
  if (c.includes("thunder")) return "Rain jacket & sturdy shoes";

  if (tempC <= 0) return "Heavy coat, gloves & hat";
  if (tempC <= 7) return "Puffer jacket & scarf";
  if (tempC <= 12) return "Coat or warm jacket";
  if (tempC <= 18) return "Light jacket or sweater";
  if (tempC <= 26) return "T-shirt & jeans";
  return "Shorts & tee / breathable fabrics";
}
