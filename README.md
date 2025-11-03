# Weather PWA

A Progressive Web App for checking weather, built with React and Vite. This app demonstrates key PWA features including offline functionality, installability, and service worker caching.

## Features

- 🌤️ **Real-time Weather Data** - Get current weather information for any city
- 📱 **Installable** - Install as a native app on your device
- 🔌 **Offline Support** - View cached weather data when offline
- ⚡ **Fast Loading** - Service worker caching for improved performance
- 🎨 **Modern UI** - Responsive, mobile-first design

## PWA Features Demonstrated

1. **Service Worker** - Caches weather API responses and static assets
2. **Web App Manifest** - Enables app installation and home screen icon
3. **Offline Caching** - Network-first strategy for API calls with offline fallback
4. **Install Prompt** - Custom install button appears when app is installable
5. **Offline Indicator** - Visual feedback when device is offline

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - Edit `.env` and add your WeatherAPI.com API key:
   ```
   VITE_API_KEY=your_api_key_here
   VITE_BASE_URL=https://api.weatherapi.com/v1
   ```
   - Get your API key from [WeatherAPI.com](https://www.weatherapi.com/)
   - **Note:** Variables must be prefixed with `VITE_` to be exposed to the client

3. Generate app icons (required for PWA):
   - Open `icon-generator.html` in your browser
   - Click "Generate Icons" button
   - Download the generated icons to the `public` folder

4. Start development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

6. Preview production build:
```bash
npm run preview
```

## Testing PWA Features

### Install the App
- On desktop: Look for the install icon in your browser's address bar
- On mobile: Use the "Install App" button or browser's install prompt

### Test Offline Mode
1. Open the app and search for a city
2. Open Chrome DevTools (F12)
3. Go to Network tab → Check "Offline"
4. Search for another city - it should show cached data

### Service Worker
- Check `Application` tab in DevTools → `Service Workers` to see registered worker
- Check `Cache Storage` to see cached API responses

## API

This app uses [WeatherAPI.com](https://www.weatherapi.com/) for weather data. You'll need to create a free account and get an API key to use this app. The API key is stored in the `.env` file and is never committed to version control.

## Technologies

- React 18
- Vite 5
- Vite PWA Plugin (Workbox)
- Axios
- WeatherAPI.com

