export async function fetchWeather(city) {
  const apiKey = "67f4a448c1dd49dcba9175417252310";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&aqi=no&q=${city}`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.error) {
    throw new Error(data.error.message || "City not found");
  }

  return {
    temp: data.current.temp_c,
    humidity: data.current.humidity,
    wind: data.current.wind_kph,
    city: data.location.name,
    country: data.location.country,
    icon: data.current.condition.icon,
    description: data.current.condition.text,
  };
}
