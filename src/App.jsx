// src/App.jsx
import { useState, useEffect } from "react";
import "./styles.css";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";

/* Import assets */
import sunny from "./assets/sunny.png";
import cloudy from "./assets/cloudy.png";
import rainy from "./assets/rainy.png";
import mist from "./assets/mist.png";
import snow from "./assets/snow.png";
import storm from "./assets/storm.png";

const weatherImages = {
  0: sunny,
  1: cloudy,
  2: cloudy,
  3: cloudy,
  45: mist,
  48: mist,
  51: rainy,
  53: rainy,
  55: rainy,
  56: rainy,
  57: rainy,
  61: rainy,
  63: rainy,
  65: rainy,
  66: rainy,
  67: rainy,
  71: snow,
  73: snow,
  75: snow,
  77: snow,
  95: storm,
  96: storm,
  99: storm,
};

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [theme, setTheme] = useState("light");
  const [currentDate, setCurrentDate] = useState(new Date());

  // Update current time every minute
  useEffect(() => {
    const interval = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const getWeather = async (lat, lon, city) => {
    let locationName = "";
    if (city) {
      // from search or reverse geocode
      locationName = city.region
        ? `${city.name}, ${city.region}`
        : city.country
        ? `${city.name}, ${city.country}`
        : city.name;
    }

    setSelectedLocation({ name: locationName });

    // Weather API
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();

    const code = data.current_weather.weathercode;

    setWeather({
      temp: data.current_weather.temperature,
      wind: data.current_weather.windspeed,
      humidity: data.hourly.relativehumidity_2m[0],
      icon: weatherImages[code] || sunny,
      minTemp: data.daily.temperature_2m_min[0],
      maxTemp: data.daily.temperature_2m_max[0],
    });

    const list = data.daily.temperature_2m_max.slice(1, 6).map((t, i) => {
      const c = data.daily.weathercode[i + 1];
      return {
        temp: t,
        date: new Date(data.daily.time[i + 1]),
        icon: weatherImages[c] || sunny,
        min: data.daily.temperature_2m_min[i + 1],
        max: data.daily.temperature_2m_max[i + 1],
      };
    });

    setForecast(list);
  };

  const fetchLocationAndWeather = async (lat, lon) => {
    try {
      // Reverse Geocoding API
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1`
      );
      const data = await res.json();
      const city = data.results?.[0] || { name: "Unknown", country: "" };

      getWeather(lat, lon, {
        name: city.name,
        region: city.admin1 || "",
        country: city.country || "",
      });
    } catch (err) {
      console.error("Failed to fetch location:", err);
      // fallback: still fetch weather without city info
      getWeather(lat, lon, { name: "Unknown" });
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchLocationAndWeather(pos.coords.latitude, pos.coords.longitude),
        (err) => {
          console.error("Geolocation error:", err);
          // fallback coordinates (e.g., Manila)
          fetchLocationAndWeather(14.5995, 120.9842);
        }
      );
    }
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <div className={`app-container ${theme}`}>
      <header>
        <h1 className="brand-title">Weather Web</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </header>

      <div className="main-wrapper">
        <div className="search-wrapper">
          <SearchBox onSelect={(city) => getWeather(city.latitude, city.longitude, city)} />
        </div>

        {weather && (
          <>
            <WeatherCard data={weather} location={selectedLocation} currentDate={currentDate} />
            <Forecast list={forecast} />
          </>
        )}
      </div>
    </div>
  );
}
