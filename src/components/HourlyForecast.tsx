interface HourlyForecastProps {
  forecast: any;

  unit: 'metric' | 'imperial';

  getWeatherIcon: (
    main: string
  ) => string;
}

export default function HourlyForecast({
  forecast,
  unit,
  getWeatherIcon,
}: HourlyForecastProps) {

  const tempUnit =
    unit === 'metric'
      ? '°C'
      : '°F';

  const hourlyData =
    forecast.list.slice(0, 8);

  return (
    <div className="forecast-card">

      <h3 className="forecast-title">
        Hourly Forecast
      </h3>

      <div className="hourly-container">

        {hourlyData.map(
          (hour: any, index: number) => {

            const time = new Date(
              hour.dt * 1000
            ).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={index}
                className="hour-card"
              >
                <p>{time}</p>

                <div className="text-4xl">
                  {getWeatherIcon(
                    hour.weather[0]?.main
                  )}
                </div>

                <p className="temp">
                  {Math.round(
                    hour.main.temp
                  )}
                  {tempUnit}
                </p>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}