import React from 'react';
import WeatherCard from './components/WeatherCard';
import './App.css';

function App() {
  const weatherData = [
    { city: 'London', temperature: 14, condition: 'Rainy', humidity: 78, windSpeed: 15 },
    { city: 'Tokyo', temperature: 22, condition: 'Sunny', humidity: 45, windSpeed: 8 },
    { city: 'New York', temperature: 8, condition: 'Cloudy', humidity: 62, windSpeed: 20 },
    { city: 'Reykjavik', temperature: -2, condition: 'Snowy', humidity: 85, windSpeed: 25 },
    { city: 'Mumbai', temperature: 32, condition: 'Stormy', humidity: 90, windSpeed: 35 },
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Global Weather</h1>
        <p>Dynamic Weather Cards Component Demonstration</p>
      </header>
      
      <main className="weather-grid">
        {weatherData.map((data, index) => (
          <WeatherCard
            key={index}
            cityName={data.city}
            temperature={data.temperature}
            condition={data.condition}
            humidity={data.humidity}
            windSpeed={data.windSpeed}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
