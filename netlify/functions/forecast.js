// Netlify (Node) function for 5-day forecast
export async function handler(event) {
  try {
    const city = event.queryStringParameters?.city;
    if (!city) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "City is required" }),
      };
    }

    // 1) Amadeus token
    const tokenRes = await fetch(
      "https://test.api.amadeus.com/v1/security/oauth2/token",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `grant_type=client_credentials&client_id=${process.env.AMADEUS_API_KEY}&client_secret=${process.env.AMADEUS_API_SECRET}`,
      }
    );
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Failed to fetch Amadeus token" }),
      };
    }

    // 2) Geo coords
    const geoRes = await fetch(
      `https://test.api.amadeus.com/v1/reference-data/locations/cities?keyword=${encodeURIComponent(
        city
      )}&max=1`,
      { headers: { Authorization: `Bearer ${tokenData.access_token}` } }
    );
    const geoData = await geoRes.json();
    const geo = geoData?.data?.[0]?.geoCode;
    if (!geo)
      return {
        statusCode: 404,
        body: JSON.stringify({ error: "City not found" }),
      };

    // 3) OpenWeather (forecast)
    const ow = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${geo.latitude}&lon=${geo.longitude}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
    );
    const data = await ow.json();
    if (!ow.ok) {
      return {
        statusCode: ow.status,
        body: JSON.stringify({ error: data.message || "Forecast API error" }),
      };
    }

    return {
      statusCode: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (e) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: e.message || "Server error" }),
    };
  }
}
