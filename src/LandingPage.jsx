import { useNavigate } from "react-router-dom";

import "./landingPage.css";
export default function LandingPage() {
  const navigate = useNavigate();
  const handleGo = () => {
    const city = document.querySelector("input").value.trim();
    if (city) {
      navigate(`/weather?city=${city}`);
    } else {
      alert("Please enter a city name!");
    }
  };
  return (
    <main className="landing">
      <div className="logo">WeatherWear</div>
      <section className="hero">
        <p className="lead">Not sure what to wear today</p>
        <p className="sub">
          Type your city. We will tell you the weather + outfit suggestion!
        </p>
        <div className="search">
          <input
            text=""
            placeholder="Enter City Name"
            aria-label="Enter city"
          ></input>
          <button aria-label="Go" className="go" onClick={handleGo}>
            &#10140;
          </button>
        </div>
      </section>
    </main>
  );
}
