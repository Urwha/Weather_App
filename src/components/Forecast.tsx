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

interface ForecastProps {
  forecast: ForecastData;
  unit: 'metric' | 'imperial';
  getWeatherIcon: (main: string) => string;
}

export default function Forecast({
  forecast,
  unit,
  getWeatherIcon,
}: ForecastProps) {

  const tempUnit = unit === 'metric' ? '°C' : '°F';

  // One forecast per day (12 PM)
  const dailyForecasts = forecast.list
    .filter((item) => {
      const date = new Date(item.dt * 1000);
      return date.getHours() === 12;
    })
    .slice(0, 5);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000);

    const today = new Date();

    const isToday =
      date.toDateString() === today.toDateString();

    if (isToday) return 'Today';

    return date.toLocaleDateString('en-US', {
      weekday: 'short',
    });
  };

  return (
    <div
      className="
        w-full
        max-w-5xl
        bg-white/25
        backdrop-blur-xl
        border border-white/30
        rounded-[32px]
        shadow-2xl
        p-8 md:p-10
      "
    >

      {/* Heading */}
      <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        5-Day Forecast
      </h3>

      {/* Forecast Cards */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-5
          gap-5
        "
      >

        {dailyForecasts.map((day, index) => (
          <div
            key={index}
            className="
              bg-white/40
              rounded-3xl
              p-5
              text-center
              shadow-lg
              hover:scale-105
              hover:bg-white/50
              transition-all
              duration-300
            "
          >

            {/* Day */}
            <p className="text-lg font-bold text-gray-800 mb-4">
              {formatDate(day.dt)}
            </p>

            {/* Icon */}
            <div className="text-6xl mb-4">
              {getWeatherIcon(day.weather[0]?.main)}
            </div>

            {/* Weather Type */}
            <p className="capitalize text-gray-700 font-medium mb-5">
              {day.weather[0]?.main}
            </p>

            {/* Temperature */}
            <div className="mb-5">

              <p className="text-4xl font-bold text-gray-900">
                {Math.round(day.main.temp)}
                {tempUnit}
              </p>

              <p className="text-sm text-gray-700 mt-2">
                {Math.round(day.main.temp_min)}
                {tempUnit}
                {' • '}
                {Math.round(day.main.temp_max)}
                {tempUnit}
              </p>

            </div>

            {/* Humidity */}
            <div className="flex justify-center items-center gap-2 text-gray-700">

              <span className="text-lg">💧</span>

              <span className="font-medium">
                {day.main.humidity}%
              </span>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}