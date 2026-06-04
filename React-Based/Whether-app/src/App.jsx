import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Wind,
  Droplets,
  Thermometer,
  Cloud,
  Sun,
  CloudRain,
  CloudLightning,
  Loader2,
  Moon,
  SunMedium,
  X,
  MapPin,
} from "lucide-react";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [suggestions, setSuggestions] = useState([
    "Patna",
    "Delhi",
    "Mumbai",
    "Bangalore",
    "Kolkata",
  ]);

  const getWeatherDescription = (code) => {
    const descriptions = {
      0: "Clear Sky",
      1: "Mainly Clear",
      2: "Partly Cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Rime Fog",
      51: "Light Drizzle",
      53: "Moderate Drizzle",
      55: "Dense Drizzle",
      61: "Slight Rain",
      63: "Moderate Rain",
      65: "Heavy Rain",
      80: "Rain Showers",
      81: "Heavy Showers",
      82: "Violent Showers",
      95: "Thunderstorm",
      96: "Hail Storm",
      99: "Heavy Hail Storm",
    };
    return descriptions[code] || "Conditions Unknown";
  };

  // Default city on mount
  useEffect(() => {
    handleSearch("Patna");
  }, []);

  const getGeolocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        await fetchWeatherByCoords(latitude, longitude, "Your Location");
      },
      () => {
        setLoading(false);
        setError("Unable to retrieve your location. Please search manually.");
      },
    );
  };

  const fetchWeatherByCoords = async (lat, lon, locationName) => {
    try {
      setLoading(true);
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`,
      );
      const weatherData = await weatherResponse.json();

      const themeMap = {
        sunny: { color: "#fbbf24", blob: "rgba(251, 191, 36, 0.4)" },
        cloudy: { color: "#94a3b8", blob: "rgba(148, 163, 184, 0.4)" },
        rainy: { color: "#60a5fa", blob: "rgba(96, 165, 250, 0.4)" },
        stormy: { color: "#facc15", blob: "rgba(250, 204, 21, 0.4)" },
        default: { color: "#6366f1", blob: "rgba(99, 102, 241, 0.4)" },
      };

      const getTheme = (code) => {
        if (code === 0) return themeMap.sunny;
        if (code >= 1 && code <= 3) return themeMap.cloudy;
        if (code >= 51 && code <= 82) return themeMap.rainy;
        if (code >= 95) return themeMap.stormy;
        return themeMap.default;
      };

      const currentTheme = getTheme(weatherData.current_weather.weathercode);

      setWeatherData({
        city: locationName,
        country: locationName === "Your Location" ? "" : "India",
        temp: Math.round(weatherData.current_weather.temperature),
        feelsLike: Math.round(weatherData.current_weather.temperature - 2),
        wind: weatherData.current_weather.windspeed,
        humidity: weatherData.hourly.relative_humidity_2m[0],
        condition: weatherData.current_weather.weathercode,
        description: getWeatherDescription(
          weatherData.current_weather.weathercode,
        ),
        high: Math.round(weatherData.daily.temperature_2m_max[0]),
        low: Math.round(weatherData.daily.temperature_2m_min[0]),
        theme: currentTheme,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        date: new Date().toLocaleDateString([], {
          weekday: "long",
          day: "numeric",
          month: "long",
        }),
      });

      if (locationName !== "Your Location") {
        setSuggestions((prev) =>
          [locationName, ...prev.filter((s) => s !== locationName)].slice(0, 6),
        );
      }
    } catch (err) {
      setError("Failed to fetch weather data.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (targetCity) => {
    let searchCity = (targetCity || city).trim();
    if (!searchCity) return;

    setLoading(true);
    setError(null);

    try {
      let lat, lon, name, country;

      const isPincode = /^\d{6}$/.test(searchCity);

      if (isPincode) {
        // Try Zippopotam for Indian Pincodes
        try {
          const zipResponse = await fetch(
            `https://api.zippopotam.us/in/${searchCity}`,
          );
          if (zipResponse.ok) {
            const zipData = await zipResponse.json();
            lat = zipData.places[0].latitude;
            lon = zipData.places[0].longitude;
            name = zipData.places[0]["place name"];
            country = "India";
          }
        } catch (e) {
          console.error("Zippopotam failed, trying fallback...");
        }

        // Fallback: Try searching the pincode directly on Open-Meteo Geocoding
        if (!lat) {
          const fallbackGeoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${searchCity}&count=1&language=en&format=json`,
          );
          const fallbackGeoData = await fallbackGeoResponse.json();
          if (fallbackGeoData.results && fallbackGeoData.results.length > 0) {
            lat = fallbackGeoData.results[0].latitude;
            lon = fallbackGeoData.results[0].longitude;
            name = fallbackGeoData.results[0].name;
            country = fallbackGeoData.results[0].country;
          }
        }
      }

      if (!lat) {
        // Advanced Parsing: Try multiple segments of a complex string like "sadikur, dehri, obra"
        const segments = searchCity
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s.length > 0);

        // Try searching from the most specific to least specific segment
        for (const segment of segments) {
          const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${segment}&count=1&language=en&format=json`,
          );
          const geoData = await geoResponse.json();

          if (geoData.results && geoData.results.length > 0) {
            lat = geoData.results[0].latitude;
            lon = geoData.results[0].longitude;
            name = geoData.results[0].name;
            country = geoData.results[0].country;
            break; // Found a match!
          }
        }

        // Final fallback to the whole string if segments failed
        if (!lat) {
          const fallbackResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${searchCity}&count=1&language=en&format=json`,
          );
          const fallbackData = await fallbackResponse.json();

          if (!fallbackData.results || fallbackData.results.length === 0) {
            throw new Error(
              "Location not found. Try searching with just the City or Village name.",
            );
          }

          lat = fallbackData.results[0].latitude;
          lon = fallbackData.results[0].longitude;
          name = fallbackData.results[0].name;
          country = fallbackData.results[0].country;
        }
      }

      // Use the full search string for display if it's not a pincode
      const displayName = isPincode ? name : searchCity;
      await fetchWeatherByCoords(lat, lon, displayName);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const getWeatherIcon = (code) => {
    // WMO Weather interpretation codes (WW)
    if (code === 0) return <Sun size={64} color="#fbbf24" />;
    if (code >= 1 && code <= 3) return <Cloud size={64} color="#94a3b8" />;
    if (code >= 45 && code <= 48)
      return <Cloud size={64} className="opacity-50" />;
    if (code >= 51 && code <= 67)
      return <CloudRain size={64} color="#60a5fa" />;
    if (code >= 71 && code <= 77) return <Cloud size={64} color="white" />;
    if (code >= 80 && code <= 82)
      return <CloudRain size={64} color="#3b82f6" />;
    if (code >= 95) return <CloudLightning size={64} color="#facc15" />;
    return <Sun size={64} color="#fbbf24" />;
  };

  const rotateX = 0;
  const rotateY = 0;

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>
      {/* Background Blobs */}
      <div className="background-blobs">
        <div
          className="blob blob-1"
          style={{ backgroundColor: weatherData?.theme?.blob || "#6366f1" }}
        ></div>
        <div
          className="blob blob-2"
          style={{ backgroundColor: weatherData?.theme?.blob || "#ec4899" }}
        ></div>
        <div
          className="blob blob-3"
          style={{ backgroundColor: weatherData?.theme?.blob || "#0ea5e9" }}
        ></div>
      </div>

      {/* Theme Toggle */}
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle Theme"
      >
        {darkMode ? <SunMedium size={24} /> : <Moon size={24} />}
      </button>

      {/* Search Section */}
      <div className="search-container">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="search-box"
        >
          <button
            type="button"
            className="location-btn"
            onClick={getGeolocation}
          >
            <MapPin size={20} />
          </button>
          <input
            type="text"
            className="search-input"
            placeholder="Villages, Cities, Pincodes..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          {city && (
            <button
              type="button"
              className="clear-button"
              onClick={() => setCity("")}
            >
              <X size={18} />
            </button>
          )}
          <button type="submit" className="search-button">
            <Search size={20} />
            <span>Search</span>
          </button>
        </form>

        <div className="suggestions">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => handleSearch(s)}
              className="suggestion-tag"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="loading-spinner"
          />
        ) : error ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="error-message"
          >
            {error}
          </motion.div>
        ) : (
          weatherData && (
            <motion.div
              key="weather"
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              className="weather-card-container"
              whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="weather-card">
                <div className="weather-header">
                  <div className="city-info">
                    <motion.h2
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      title={`${weatherData.city}, ${weatherData.country}`}
                    >
                      {weatherData.city}
                    </motion.h2>
                    <p className="country-label">{weatherData.country || "India"}</p>
                    <p className="date-time">
                      {weatherData.date} • {weatherData.time}
                    </p>
                  </div>
                  <motion.div
                    initial={{ rotate: -180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", duration: 1.5 }}
                    className="weather-status-wrapper"
                  >
                    {getWeatherIcon(weatherData.condition)}
                    <p className="condition-text">{weatherData.description}</p>
                  </motion.div>
                </div>

                <div className="temp-container">
                  <span className="temperature">{weatherData.temp}</span>
                  <span className="degree-symbol">°C</span>
                </div>

                <div className="weather-details">
                  <div className="detail-item">
                    <Thermometer size={20} color={weatherData.theme.color} />
                    <span className="detail-value">
                      {weatherData.feelsLike}°C
                    </span>
                    <span className="detail-label">Feels Like</span>
                  </div>
                  <div className="detail-item">
                    <Droplets size={20} color={weatherData.theme.color} />
                    <span className="detail-value">
                      {weatherData.humidity}%
                    </span>
                    <span className="detail-label">Humidity</span>
                  </div>
                  <div className="detail-item">
                    <Wind size={20} color={weatherData.theme.color} />
                    <span className="detail-value">
                      {weatherData.wind} km/h
                    </span>
                    <span className="detail-label">Wind</span>
                  </div>
                </div>

                <div className="extra-details">
                  <div className="range-item">
                    <span className="range-label">
                      High: {weatherData.high}°C
                    </span>
                  </div>
                  <div className="range-item">
                    <span className="range-label">
                      Low: {weatherData.low}°C
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
