export const getWeatherIcon = (weatherMain: string): string => {
  const main = weatherMain?.toLowerCase() || '';

  if (main.includes('clear') || main.includes('sunny')) {
    return '☀️';
  } else if (main.includes('cloud')) {
    return '☁️';
  } else if (main.includes('rain')) {
    return '🌧️';
  } else if (main.includes('drizzle')) {
    return '🌦️';
  } else if (main.includes('thunderstorm')) {
    return '⛈️';
  } else if (main.includes('snow')) {
    return '❄️';
  } else if (main.includes('mist') || main.includes('fog')) {
    return '🌫️';
  } else if (main.includes('smoke') || main.includes('haze')) {
    return '💨';
  } else if (main.includes('dust') || main.includes('sand')) {
    return '🌪️';
  } else if (main.includes('ash')) {
    return '🌋';
  } else if (main.includes('squall') || main.includes('tornado')) {
    return '🌪️';
  }

  return '🌡️';
};
