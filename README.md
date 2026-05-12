# 🌤️ Weather App

A fully functional, responsive weather application built with **React**, **TypeScript**, and **Tailwind CSS**. Get real-time weather information and a 5-day forecast for any city in the world.

## Features

✨ **Search weather by city name** - Easily search for weather information in any city  
🌡️ **Current weather display** - See temperature, humidity, wind speed, and weather conditions  
📅 **5-day forecast** - Plan ahead with a 5-day weather forecast  
🎨 **Dynamic backgrounds** - Background colors change based on current weather conditions  
🌈 **Dynamic weather icons** - Emoji icons that change based on weather type  
📱 **Responsive design** - Fully responsive for mobile, tablet, and desktop views  
🔄 **Unit toggle** - Switch between Celsius/Fahrenheit and metric/imperial wind speeds  

## Screenshots

The app features:
- Beautiful gradient backgrounds that adapt to weather conditions
- Clean, modern UI with glassmorphism effects
- Real-time weather data with detailed information cards
- 5-day forecast in an easy-to-read grid format
- Smooth animations and transitions
- Mobile-friendly responsive layout

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool
- **Axios** - HTTP client for API calls
- **OpenWeatherMap API** - Weather data provider

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd Weather_App
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Get an API key:**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key from the dashboard
   - It's 100% free with up to 1000 calls/day

4. **Add your API key:**
   - Open `src/App.tsx`
   - Find the line: `const API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace `'YOUR_API_KEY_HERE'` with your actual API key from OpenWeatherMap

### Running the App

**Development server:**
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

**Production build:**
```bash
npm run build
```

**Preview production build:**
```bash
npm npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── SearchBar.tsx        # Search component for city input
│   ├── CurrentWeather.tsx   # Current weather display
│   └── Forecast.tsx         # 5-day forecast component
├── utils/
│   └── weatherIcons.ts      # Weather emoji icon mapping
├── App.tsx                  # Main app component
├── App.css                  # Custom styles
├── index.css                # Tailwind directives
└── main.tsx                 # Entry point
```

## Component Details

### SearchBar
- Text input for city search
- Form submission handler
- Responsive button styling

### CurrentWeather
- Displays current temperature
- Shows "feels like" temperature
- High/low temperatures
- Weather condition description
- Four detail cards:
  - Wind speed
  - Humidity
  - Atmospheric pressure
  - Visibility

### Forecast
- Shows 5-day forecast
- Daily high/low temperatures
- Weather icons for each day
- Humidity percentage

## Features Explained

### Dynamic Backgrounds
The background color gradient changes based on current weather:
- ☀️ **Clear/Sunny** - Yellow/Orange gradient
- ☁️ **Cloudy** - Gray gradient
- 🌧️ **Rainy** - Dark slate gradient
- ❄️ **Snow** - Cyan/Blue gradient
- ⛈️ **Thunderstorm** - Purple/Indigo gradient
- 🌫️ **Mist/Fog** - Light gray gradient

### Weather Icons
All weather conditions are represented by appropriate emoji:
- Clear/Sunny → ☀️
- Cloudy → ☁️
- Rain → 🌧️
- Drizzle → 🌦️
- Thunderstorm → ⛈️
- Snow → ❄️
- Mist/Fog → 🌫️
- And many more...

### Responsive Design
- **Mobile** - Single column layout, optimized touch targets
- **Tablet** - Two-column grid for forecast
- **Desktop** - Full five-column forecast grid

## Customization

### Change Default City
Edit `src/App.tsx`:
```typescript
const [city, setCity] = useState<string>('London'); // Change to your city
```

### Modify Temperature Colors
Edit the `getBackgroundClass()` function in `src/App.tsx` to change the background gradients.

### Adjust Tailwind Config
Edit `tailwind.config.js` to customize colors, fonts, or add custom utilities.

## API Information

### OpenWeatherMap Endpoints Used
- **Current Weather**: `/data/2.5/weather`
- **5-Day Forecast**: `/data/2.5/forecast`

### Parameters
- `q` - City name
- `units` - metric (Celsius, m/s) or imperial (Fahrenheit, mph)
- `appid` - Your API key

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized for fast load times with Vite
- CSS is minimized during production build
- JavaScript is code-split and tree-shaken
- Images and assets are optimized
- Lazy loading ready

## Troubleshooting

### API Key Issues
- Make sure the API key is correctly copied from OpenWeatherMap
- Verify the API key is active (check your account dashboard)
- Wait a few minutes after creating the API key for it to activate

### City Not Found
- Check the city spelling
- Try the full city name with country (e.g., "London, UK")
- Some small cities may not be available in the API

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Clear `node_modules` and `package-lock.json`, then reinstall
- Check that you're using Node.js 18 or higher

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and create a pull request with improvements!

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Built with [React](https://react.dev/), [Vite](https://vite.dev/), and [Tailwind CSS](https://tailwindcss.com/)

      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
