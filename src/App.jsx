import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import OfflineIndicator from './components/OfflineIndicator';
import InstallPrompt from './components/InstallPrompt';
import { fetchCurrentWeather } from './services/weatherApi';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastLocation, setLastLocation] = useState('');

  // Load weather on mount with default location
  useEffect(() => {
    loadWeather('London');
  }, []);

  const loadWeather = async (location) => {
    setLoading(true);
    setError(null);
    setLastLocation(location);

    try {
      const data = await fetchCurrentWeather(location);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather PWA</h1>
        <InstallPrompt />
      </header>

      <OfflineIndicator />

      <main className="app-main">
        <SearchBar onSearch={loadWeather} loading={loading} />

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>❌ {error}</p>
            {lastLocation && (
              <button onClick={() => loadWeather(lastLocation)} className="retry-button">
                Retry
              </button>
            )}
          </div>
        )}

        {!loading && !error && <WeatherCard weatherData={weatherData} />}
      </main>

      <footer className="app-footer">
        <p>Powered by WeatherAPI.com</p>
        <p className="pwa-badge">✨ PWA Ready</p>
      </footer>
    </div>
  );
}

export default App;

