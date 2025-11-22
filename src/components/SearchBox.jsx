import { useEffect, useState } from "react";

export default function SearchBox({ onSelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const searchCities = async (text) => {
    if (text.length < 2) return setSuggestions([]);
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${text}&count=5`);
    const data = await res.json();
    setSuggestions(data.results || []);
  };

  useEffect(() => {
    const timeout = setTimeout(() => searchCities(query), 300);
    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="search-box">
      <input
        placeholder="Search for a city…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((city, i) => (
            <div
              key={i}
              className="suggestion-item"
              onClick={() => { onSelect(city); setQuery(city.name); setSuggestions([]); }}
            >
              {city.name}, {city.region || city.country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
