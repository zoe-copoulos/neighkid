import React, { useState } from 'react';
import useStore from '../store/useStore';

const WeatherComponent = () => {
  const { weatherData, loading, error, fetchWeather, clearWeatherData } = useStore();
  const [zipCode, setZipCode] = useState('');

  const handleFetchWeather = () => {
    if (zipCode) {
      fetchWeather(zipCode);
    } else {
      alert('Please enter a zip code');
    } 
  };

  return (
    <div>
      <h1>Weather Information</h1>
      <div>
        <label>Enter Location:</label>
        <input
          type="text"
          placeholder="e.g., 55406"
          value={zipCode}
          onChange={(e) => setZipCode(e.target.value)}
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