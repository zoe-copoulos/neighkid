import React, { useEffect, useState } from 'react';
import useStore from '../store/useStore';

const WeatherComponent = () => {
  const { weatherData, loading, error, fetchWeather, clearWeatherData } = useStore();
  const [location, setLocation] = useState('');

  const handleFetchWeather = () => {
    if (location) {
      fetchWeather(location);
    } else {
      alert('Please enter a location.');
    }
  };

  return (
    <div>
      <h1>Weather Information</h1>
      <div>
        <label>Enter Location:</label>
        <input
          type="text"
          placeholder="e.g., New York"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button onClick={handleFetchWeather}>Get Weather</button>
        <button onClick={clearWeatherData}>Clear Weather Data</button>
      </div>

      {loading && <p>Loading weather data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weatherData && (
        <div>
          <h2>Current Weather</h2>
          <p>Temperature: {weatherData.temperature}°F</p>
        </div>
      )}
    </div>
  );
};

export default WeatherComponent;