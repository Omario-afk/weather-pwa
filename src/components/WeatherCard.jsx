const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const { location, current } = weatherData;
  const { temp_c, condition, humidity, wind_kph, feelslike_c, air_quality } = current;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2 className="location-name">{location.name}</h2>
        <p className="location-region">{location.region}, {location.country}</p>
        <p className="current-time">{location.localtime}</p>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="temperature">{temp_c}°C</div>
          <div className="feels-like">Feels like {feelslike_c}°C</div>
        </div>
        <div className="condition-section">
          <img 
            src={condition.icon} 
            alt={condition.text}
            className="weather-icon"
          />
          <p className="condition-text">{condition.text}</p>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{wind_kph} km/h</span>
        </div>
        {air_quality && (
          <div className="detail-item">
            <span className="detail-label">Air Quality</span>
            <span className="detail-value">
              {air_quality['us-epa-index'] === 1 ? 'Good' :
               air_quality['us-epa-index'] === 2 ? 'Moderate' :
               air_quality['us-epa-index'] === 3 ? 'Unhealthy for Sensitive' :
               air_quality['us-epa-index'] === 4 ? 'Unhealthy' :
               air_quality['us-epa-index'] === 5 ? 'Very Unhealthy' : 'Hazardous'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;

