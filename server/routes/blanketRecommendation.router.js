const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const { temp, clipped } = req.query; // access temperature and clipped status
  const temperature = parseInt(temp, 10); // parseInt so temp isnt a string for mathmatical comparison
  const isClipped = clipped === 'true';

  let recommendation = '';

  if (temperature < 10) {
    recommendation = isClipped
      ? 'Heavyweight + Stable Blanket'
      : 'Heavyweight + Layer';
  } else if (temperature < 20) {
    recommendation = isClipped ? 'Heavyweight' : 'Medium or Heavyweight';
  } else if (temperature < 30) {
    recommendation = isClipped ? 'Medium + Light Layer' : 'Medium Weight';
  } else if (temperature < 40) {
    recommendation = isClipped ? 'Medium Weight' : 'Light or Stable Sheet';
  } else if (temperature < 50) {
    recommendation = isClipped ? 'Light Blanket' : 'No Blanket or Light';
  } else {
    recommendation = 'No Blanket Needed';
  }

  res.json({ recommendation });
});

module.exports = router;
