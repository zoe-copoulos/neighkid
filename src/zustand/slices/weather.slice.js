import axios from 'axios';

const createWeatherSlice = (set) => ({
  // state for weather
  weatherData: null,
  loading: false,
  error: null,

  // fetch weather data from backend
  fetchWeather: async (zipCode) => {
    if (!zipCode) {
      console.error("Zip code missing");
      set({ error: "Zip code required", loading: false });
      return
    }
    set({ loading: true, error: null }); // Set loading state

    try {
      const response = await axios.get(`/api/weather?zip=${zipCode}`); 
      // const temperature = response.data.temperature;
      // Update state with temperature
      //commented out because I don't think I need these but am terrified to forget an earlier rabbit hole
      set({ weatherData: { temperature }, loading: false });
    } catch (error) {
      console.error('Error fetching weather data:', error);
      set({ error: 'Failed to fetch weather data. Please try again.', loading: false });
    }
  },

  // clear weather data
  clearWeatherData: () => {
    set({ weatherData: null, error: null });
  },
});

export default createWeatherSlice;