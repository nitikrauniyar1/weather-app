"use client";

import { useState, useEffect } from "react";

export default function WeatherPage() {
  const API_KEY = "33f57a614ebf4b42912103717252712";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // 🔹 Fetch weather by city name
  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setErr("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (error) {
      setErr("City not found or API error");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch weather by current location
  const fetchWeatherByLocation = async (lat: number, lon: number) => {
    setLoading(true);
    setErr("");

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${lat},${lon}`
      );
      if (!res.ok) throw new Error("Location error");
      const data = await res.json();
      setWeather(data);
    } catch (error) {
      setErr("Unable to fetch location weather");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Detect location on first load
  useEffect(() => {
    if (!navigator.geolocation) {
      setErr("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByLocation(latitude, longitude);
      },
      () => {
        setErr("Location permission denied");
      }
    );
  }, []);

  // 🔹 Enter key handler
  const handleEnter = (e: any) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl p-4 sm:p-6 md:p-8">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
            Weather App
          </h1>
          <p className="text-gray-600 mt-1">
            Real-time weather updates
          </p>
        </div>

        {/* Input + Search */}
        <div className="mb-6 relative">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleEnter}
            className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 pr-28"
          />
          <button
            onClick={fetchWeather}
            className="absolute right-1 top-1 bottom-1 bg-blue-500 text-white px-6 rounded-full hover:bg-blue-600 transition"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-700">Loading...</p>
        )}

        {/* Error */}
        {err && (
          <p className="text-center text-red-500">{err}</p>
        )}

        {/* Weather Info */}
        {weather && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                {weather.location.name}, {weather.location.country}
              </h2>
              <p className="text-gray-500">
                {weather.current.condition.text}
              </p>
              <img
                src={`https:${weather.current.condition.icon}`}
                alt="weather icon"
                className="mx-auto"
              />
              <p className="text-4xl font-bold text-gray-800">
                {weather.current.temp_c}°C
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="bg-white rounded-xl p-4 shadow">
                <p className="text-gray-500">Humidity</p>
                <p className="font-bold text-xl">
                  {weather.current.humidity}%
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow">
                <p className="text-gray-500">Wind</p>
                <p className="font-bold text-xl">
                  {weather.current.wind_kph} km/h
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow">
                <p className="text-gray-500">Feels Like</p>
                <p className="font-bold text-xl">
                  {weather.current.feelslike_c}°C
                </p>
              </div>
            </div>
          </>
        )}

        {/* Footer */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          Developed with ❤️ by Nitik
        </div>
      </div>
    </div>
  );
}
