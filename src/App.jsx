import React, { useState, useEffect } from "react";
import Wrapper from "./components/Wrapper";
import Title from "./components/Title";
import SearchBox from "./components/SearchBox";
import InvalidMessage from "./components/InvalidMessage";
import WeatherInfo from "./components/WeatherInfo";
import Details from "./components/WeatherDetails";
import History from "./components/History";

import { fetchWeather } from "./services/WeatherService";
import { getSearchHistory, pushSearchHistory } from "./services/SessionService";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  // load history from sessionStorage on mount
  useEffect(() => {
    const saved = getSearchHistory();
    setHistory(saved);
  }, []);

  // handle search (called from SearchBox or History click)
  const handleSearch = async (city) => {
  console.log("searching for:", city);
  if (!city || !city.trim()) return;
  setLoading(true);
  setError(false);

  try {
    const data = await fetchWeather(city.trim());
    console.log("weather data:", data);
    setWeather(data);
console.log(weather);
    pushSearchHistory(city.trim());
    setHistory((prev) => {
      const newArr = [city.trim(), ...prev.filter((c) => c !== city.trim())];
      return newArr.slice(0, 3);
    });
  } catch (err) {
    console.error(err);
    setError(true);
    setWeather(null);
  } finally {
    setLoading(false);
  }
};

  return (
    <Wrapper>
      <Title />
      <SearchBox onSearch={handleSearch} />
      {loading && <p className="loader">Loading...</p>}
      {error && <InvalidMessage />}
      {weather && <WeatherInfo data={weather} />}
      {weather && <Details humidity={weather.humidity} wind={weather.wind} />}
      <History list={history} onSelect={handleSearch} />
    </Wrapper>
  );
}
