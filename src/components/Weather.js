import React, { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Enter your OpenWeatherMap API key here
  const API_KEY = "e0076f9726e618f00205aee974b2755f";

  const getWeather = async () => {
    if (city.trim() === "") {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

      const response = await axios.get(url);

      setWeather(response.data);
    } catch (error) {
  console.log("API Error:", error.response?.data);

  if (error.response?.status === 401) {
    setError("Invalid API Key! Please check your API key.");
  }
  else if (error.response?.status === 404) {
    setError("City not found! Please enter a valid city name.");
  }
  else {
    setError("Something went wrong. Please try again.");
  }
}

    setLoading(false);
  };

  return (
    <div className="weather-container">

      <h1>Weather Report</h1>
      <p className="subtitle">Check the weather of any city</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") getWeather();
          }}
        />

        <button onClick={getWeather}>
          Search
        </button>
      </div>

      {loading && <p className="message">Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">

          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="Weather icon"
          />

          <h1>{Math.round(weather.main.temp)}°C</h1>

          <h3>{weather.weather[0].description}</h3>

          <div className="weather-details">

            <div className="detail">
              <h3>💧</h3>
              <p>Humidity</p>
              <h3>{weather.main.humidity}%</h3>
            </div>

            <div className="detail">
              <h3>🌬️</h3>
              <p>Wind Speed</p>
              <h3>{weather.wind.speed} m/s</h3>
            </div>

            <div className="detail">
              <h3>🌡️</h3>
              <p>Feels Like</p>
              <h3>{Math.round(weather.main.feels_like)}°C</h3>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Weather;