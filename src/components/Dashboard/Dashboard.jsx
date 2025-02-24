import { useEffect, useState } from 'react'; // Add useState for zipCode
import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';

const Dashboard = () => {
  const navigate = useNavigate();

  // Zustand store functions and state
  const fetchHorses = useStore((store) => store.fetchHorses);
  const horses = useStore((store) => store.horses);
  const selectedHorseId = useStore((store) => store.selectedHorseId);
  const setTemperature = useStore((store) => store.setTemperature);
  const setSelectedHorseId = useStore((store) => store.setSelectedHorseId);
  const fetchWeather = useStore((store) => store.fetchWeather);
  const weatherData = useStore((store) => store.weatherData);
  const loading = useStore((store) => store.loading); // Add loading state
  const error = useStore((store) => store.error); // Add error state

  // Local state for zip code
  const [zipCode, setZipCode] = useState('');

  // Fetch horses on component mount
  useEffect(() => {
    fetchHorses();
  }, [fetchHorses]);

  // Handle fetching weather data
  const handleFetchWeather = () => {
    if (zipCode) {
      fetchWeather(zipCode); // Fetch weather data by zip code
    } else {
      alert('Please enter a zip code');
    }
  };

  // Handle form submission
  const handleSubmit = () => {
    if (!selectedHorseId) {
      alert('Please select a horse');
      return;
    }

    if (!weatherData || !weatherData.temperature) {
      alert('Please fetch weather data');
      return;
    }

    // set temperature from the fetched weather data
    // setTemperature(weatherData.temperature);

    // Navigate to the recommendation page
    navigate('/recommendation');
  };

  return (
    <div className="p-6">
      <h1>Dashboard</h1>

      {/* select horse */}
      <div>
        <label>Select a Horse:</label>
        <select
          onChange={(e) => setSelectedHorseId(e.target.value)}
          value={selectedHorseId}
        >
          <option value="">Select a horse</option>
          {horses.map((horse) => (
            <option key={horse.id} value={horse.id}>
              {horse.horse_name}
            </option>
          ))}
        </select>
      </div>

      {/* enter zip code */}
      <div>
        <label>Enter Zip Code:</label>
        <input
          type="text"
          value={zipCode}
          onChange={(e) => setZipCode(e.target.value)}
          placeholder="e.g. 55406"
        />
        <button onClick={handleFetchWeather}>Get Weather</button>
      </div>

      {/* show weather data */}
      {loading && <p>Loading weather data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {weatherData && weatherData.temperature(
        <div>
          <p>Temperature: {weatherData.temperature}°F</p>
        </div>
      )}

      <button onClick={handleSubmit} disabled={!weatherData || !selectedHorseId}>
        Get Recommendation
      </button>
    </div>
  );
};

export default Dashboard;