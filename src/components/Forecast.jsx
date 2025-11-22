export default function Forecast({ list }) {
  return (
    <div className="forecast-container">
      <h2 className="section-title">5-Day Forecast</h2>
      <div className="forecast">
        {list.map((day, i) => (
          <div key={i} className="forecast-day">
            <div className="forecast-date">{day.date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</div>
            <img className="forecast-icon" src={day.icon} alt="forecast icon" />
            <div className="forecast-temp">{day.min}° | {day.max}°</div>
          </div>
        ))}
      </div>
    </div>
  );
}
