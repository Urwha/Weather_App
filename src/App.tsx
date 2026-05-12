import { useState, useEffect } from 'react';
import axios from 'axios';

import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import HourlyForecast from './components/HourlyForecast';

import './App.css';

interface WeatherData {
  coord: { lon: number; lat: number };

  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;

  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };

  visibility: number;

  wind: {
    speed: number;
    deg: number;
  };

  clouds: {
    all: number;
  };

  dt: number;

  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };

  timezone: number;
  id: number;
  name: string;
  cod: number;
}

interface ForecastData {
  list: Array<{
    dt: number;

    main: {
      temp: number;
      temp_min: number;
      temp_max: number;
      humidity: number;
    };

    weather: Array<{
      main: string;
      icon: string;
    }>;

    wind: {
      speed: number;
    };
  }>;

  city: {
    name: string;
    country: string;
  };
}

const API_KEY = import.meta.env.VITE_API_KEY;

const getWeatherIcon = (weatherMain: string): string => {
  const main = weatherMain?.toLowerCase() || '';

  if (main.includes('clear')) return '☀️';
  if (main.includes('cloud')) return '☁️';
  if (main.includes('rain')) return '🌧️';
  if (main.includes('drizzle')) return '🌦️';
  if (main.includes('thunder')) return '⛈️';
  if (main.includes('snow')) return '❄️';
  if (main.includes('mist') || main.includes('fog')) return '🌫️';

  return '🌡️';
};

function App() {
  const [city, setCity] = useState('Istanbul');

  const [weather, setWeather] =
    useState<WeatherData | null>(null);

  const [forecast, setForecast] =
    useState<ForecastData | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  const [darkMode, setDarkMode] =
    useState(false);

  const unit: 'metric' | 'imperial' =
    'metric';

  const fetchWeather = async (
    cityName: string
  ) => {
    setLoading(true);
    setError('');

    try {
      const weatherResponse =
        await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=${unit}&appid=${API_KEY}`
        );

      setWeather(weatherResponse.data);

      const forecastResponse =
        await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=${unit}&appid=${API_KEY}`
        );

      setForecast(forecastResponse.data);

    } catch (err) {
      setError(
        'City not found. Please try another city.'
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (
    lat: number,
    lon: number
  ) => {
    setLoading(true);

    try {
      const weatherResponse =
        await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
        );

      setWeather(weatherResponse.data);

      const forecastResponse =
        await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
        );

      setForecast(forecastResponse.data);

    } catch (err) {
      setError(
        'Unable to fetch location weather.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (
    searchCity: string
  ) => {
    if (searchCity.trim()) {
      setCity(searchCity);
      fetchWeather(searchCity);
    }
  };

  return (
    <div
      className={`app-container ${
        darkMode ? 'dark-mode' : ''
      }`}
    >
      <div className="cloud-background">
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
        <div className="cloud cloud3"></div>
      </div>

      <div className="main-content">

        {/* Dark Mode */}
        <div className="w-full flex justify-end">
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="toggle-btn"
          >
            {darkMode
              ? '☀️ Light'
              : '🌙 Dark'}
          </button>
        </div>

        {/* Search */}
        <SearchBar
          onSearch={handleSearch}
        />

        {/* Location Button */}
        <button
          onClick={() => {
            navigator.geolocation.getCurrentPosition(
              (position) => {
                fetchWeatherByCoords(
                  position.coords.latitude,
                  position.coords.longitude
                );
              }
            );
          }}
          className="location-btn"
        >
          📍 Use Current Location
        </button>

        {/* Loading */}
        {loading && (
          <div className="loading-container">
            <div className="loading-icon">
              ☁️
            </div>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* Weather */}
        {!loading &&
          weather &&
          forecast && (
            <div className="weather-section">

              <CurrentWeather
                weather={weather}
                unit={unit}
                getWeatherIcon={
                  getWeatherIcon
                }
              />

              <HourlyForecast
                forecast={forecast}
                unit={unit}
                getWeatherIcon={
                  getWeatherIcon
                }
              />

              <Forecast
                forecast={forecast}
                unit={unit}
                getWeatherIcon={
                  getWeatherIcon
                }
              />

            </div>
          )}
      </div>
    </div>
  );
}

export default App;