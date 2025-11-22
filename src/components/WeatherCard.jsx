export default function WeatherCard({ data, location, currentDate }) {
  const day = currentDate.toLocaleDateString("en-US", { weekday: "long" });
  const date = currentDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const time = currentDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="weather-card">
      <div className="location">{location.name}</div>

      <div className="weather-main">
        <img className="weather-icon" src={data.icon} alt="weather icon" />
        <div className="temperature">{data.temp}°C</div>
      </div>

      <div className="stats-row">
        <div className="stat-block">Min | Max<br/><strong>{data.minTemp}° | {data.maxTemp}°</strong></div>
        <div className="stat-block">Wind<br/><strong>{data.wind} km/h</strong></div>
        <div className="stat-block">Humidity<br/><strong>{data.humidity}%</strong></div>
      </div>

      <div className="datetime">
        {day}, {date} | {time}
      </div>
    </div>
  );
}
