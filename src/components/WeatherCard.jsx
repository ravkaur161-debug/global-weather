import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ cityName, temperature, condition, humidity, windSpeed }) => {
  // Determine an icon based on the condition
  const getIcon = () => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return '☀️';
      case 'cloudy':
        return '☁️';
      case 'rainy':
        return '🌧️';
      case 'snowy':
        return '❄️';
      case 'stormy':
        return '⛈️';
      default:
        return '🌤️';
    }
  };

  // Determine a subtle gradient based on the condition
  const getBackgroundGradient = () => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return 'linear-gradient(135deg, #FFD194 0%, #70E1F5 100%)';
      case 'cloudy':
        return 'linear-gradient(135deg, #8e9eab 0%, #eef2f3 100%)';
      case 'rainy':
        return 'linear-gradient(135deg, #4b6cb7 0%, #182848 100%)';
      case 'snowy':
        return 'linear-gradient(135deg, #E0EAFC 0%, #CFDEF3 100%)';
      case 'stormy':
        return 'linear-gradient(135deg, #232526 0%, #414345 100%)';
      default:
        return 'linear-gradient(135deg, #A1FFCE 0%, #FAFFD1 100%)';
    }
  };

  // Determine text color based on background darkness
  const getTextColor = () => {
    const darkBackgrounds = ['rainy', 'stormy'];
    return darkBackgrounds.includes(condition.toLowerCase()) ? '#fff' : '#333';
  };

  return (
    <div 
      className="weather-card" 
      style={{ 
        background: getBackgroundGradient(),
        color: getTextColor()
      }}
    >
      <div className="weather-card-header">
        <h2 className="city-name">{cityName}</h2>
        <span className="weather-icon">{getIcon()}</span>
      </div>
      <div className="weather-card-body">
        <div className="temperature">{temperature}°C</div>
        <div className="condition">{condition}</div>
      </div>
      <div className="weather-card-footer">
        <div className="detail">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{windSpeed} km/h</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
