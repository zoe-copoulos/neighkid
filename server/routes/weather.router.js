const express = require('express');
const axios = require('axios');
const router = express.Router();

// fetch weather data from OpenWeatherMap API by zip code
router.get('/', async (req, res) => {
  const { zip } = req.query; // Get zip code from query parameters

  if (!zip) {
    return res.status(400).json({ error: 'Zip code is required' });
  }

  try {
    const apiKey = process.env.OPENWEATHER_API_KEY; // Get API key from environment variables
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?zip=${zip},us&appid=${apiKey}&units=imperial`
    );

    // extract weather data
    // const weatherData = {
    //   temperature: response.data.main.temp
    // };

    res.json({ temperature: response.data.main.temp }); // Send weather data as JSON response
  } catch (error) {
    console.error('Error fetching weather data:', error);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

module.exports = router;