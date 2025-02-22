import axios from 'axios';

const createWeatherSlice = (set, get) => ({
  // state for weather
  weatherData: null,
  loading: false,
  error: null,

  // fetch weather data from OpenWeatherMap API
  fetchWeather: async (location) => {
    set({ loading: true, error: null }); // Set loading state

    try {
      const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY; // API key in .env file
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=imperial` // in fahrenheit
      );

      // extract weather data
      const weatherData = {
        temperature: response.data.main.temp, // temp
      };

      set({ weatherData, loading: false }); // update state with weather data
    } catch (error) {
      console.error('Error fetching weather data:', error);
      set({ error: 'Failed to fetch weather data. Please try again.', loading: false });
    }
  },
  clearWeatherData: () => {
    set({ weatherData: null, error: null });
  },
});

export default createWeatherSlice;