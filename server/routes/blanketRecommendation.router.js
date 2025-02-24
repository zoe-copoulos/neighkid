const express = require('express');
const pool = require('../modules/pool');
const router = express.Router();
const getBlanketRecommendation = require('../utils/getBlanketRecommendation');
const axios = require('axios');

async function getWeatherData(zip) {
  const apiKey = process.env.OPENWEATHER_API_KEY; // Get API key from environment variables
  const geocodingResponse = await axios.get(
    `http://api.openweathermap.org/geo/1.0/zip?zip=${zip},US&appid=${apiKey}`
  );

  const lat = geocodingResponse.data.lat;
  const lon = geocodingResponse.data.lon;

  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial&lang=en`
  );
  return response;
}

router.get('/', (req, res) => {
  const { zip, horseId } = req.query; // access temperature and clipped status
  const horseIdAsNumber = Number(horseId);
  const queryText = `SELECT "clipped_status" FROM "horse" WHERE id =$1;`;
  pool
    .query(queryText, [horseIdAsNumber])
    .then(async (result) => {
      const weatherResponse = await getWeatherData(zip);
      const temperature = weatherResponse.data.main.temp;
      const isClipped = Boolean(result.rows[0].clipped_status);
      const recommendation = getBlanketRecommendation(temperature, isClipped);
      res.json({ recommendation, temperature });
    })
    .catch((error) => {
      console.log('Error', error);
      res.sendStatus(500);
    });
});

module.exports = router;
