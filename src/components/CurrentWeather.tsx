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

interface CurrentWeatherProps {
  weather: WeatherData;
  unit: 'metric' | 'imperial';
  getWeatherIcon: (main: string) => string;
}

export default function CurrentWeather({
  weather,
  unit,
  getWeatherIcon,
}: CurrentWeatherProps) {

  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const speedUnit = unit === 'metric' ? 'm/s' : 'mph';

  return (
    <div
      className="
        w-full
        max-w-3xl
        bg-white/25
        backdrop-blur-xl
        border border-white/30
        rounded-[32px]
        shadow-2xl
        p-8 md:p-12
      "
    >

      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Left */}
        <div className="text-center md:text-left">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            {weather.name}
          </h2>

          <p className="text-lg text-gray-700 capitalize mt-2">
            {weather.weather[0]?.description}
          </p>

          <div className="mt-6 flex items-end justify-center md:justify-start gap-2">

            <span className="text-7xl md:text-8xl font-bold text-gray-900 leading-none">
              {Math.round(weather.main.temp)}
            </span>

            <span className="text-3xl text-gray-700 mb-2">
              {tempUnit}
            </span>

          </div>

          <p className="mt-4 text-lg text-gray-700">
            Feels like{' '}
            <span className="font-semibold">
              {Math.round(weather.main.feels_like)}
              {tempUnit}
            </span>
          </p>
        </div>

        {/* Weather Icon */}
        <div className="text-8xl md:text-9xl">
          {getWeatherIcon(weather.weather[0]?.main)}
        </div>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">

        {/* High / Low */}
        <div className="bg-white/40 rounded-2xl p-5 text-center shadow-md">
          <p className="text-sm font-semibold text-gray-600 mb-2">
            HIGH / LOW
          </p>

          <p className="text-xl font-bold text-gray-800">
            {Math.round(weather.main.temp_max)}
            {tempUnit}
          </p>

          <p className="text-lg text-gray-700 mt-1">
            {Math.round(weather.main.temp_min)}
            {tempUnit}
          </p>
        </div>

        {/* Wind */}
        <div className="bg-white/40 rounded-2xl p-5 text-center shadow-md">
          <p className="text-sm font-semibold text-gray-600 mb-2">
            WIND
          </p>

          <p className="text-2xl font-bold text-gray-800">
            {weather.wind.speed.toFixed(1)}
          </p>

          <p className="text-gray-700 mt-1">
            {speedUnit}
          </p>
        </div>

        {/* Humidity */}
        <div className="bg-white/40 rounded-2xl p-5 text-center shadow-md">
          <p className="text-sm font-semibold text-gray-600 mb-2">
            HUMIDITY
          </p>

          <p className="text-2xl font-bold text-gray-800">
            {weather.main.humidity}%
          </p>
        </div>

        {/* Pressure */}
        <div className="bg-white/40 rounded-2xl p-5 text-center shadow-md">
          <p className="text-sm font-semibold text-gray-600 mb-2">
            PRESSURE
          </p>

          <p className="text-2xl font-bold text-gray-800">
            {weather.main.pressure}
          </p>

          <p className="text-gray-700 mt-1">
            mb
          </p>
        </div>

      </div>
    </div>
  );
}