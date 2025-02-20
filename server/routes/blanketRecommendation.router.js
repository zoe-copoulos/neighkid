const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const { temp, clipped } = req.query; // access temperature and clipped status
  const temperature = parseInt(temp, 10); // parseInt so temp isnt a string for mathmatical comparison
  const isClipped = clipped === 'true';

  let recommendation = '';

  if (temperature < 0){
    recommendation = isClipped ? 'Horses stay inside, No blanket necessary' : 'Horses stay inside, Stable sheet';
  } else if (temperature < 10) {
    recommendation = isClipped
      ? 'Heavyweight + Stable Blanket'
      : 'Heavyweight + Light Weight';
  } else if (temperature < 20) {
    recommendation = isClipped ? 'Heavyweight' : 'Heavyweight + Stable Sheet';
  } else if (temperature < 30) {
    recommendation = isClipped ? 'Medium Weight' : 'Medium Weight + Stable Sheet';
  } else if (temperature < 40) {
    recommendation = isClipped ? 'Lightweight or Stable Sheet' : 'Medium Weight';
  } else if (temperature < 50) {
    recommendation = isClipped ? 'Stable Sheet' : 'Lightweight or Stable Sheet';
  } else {
    recommendation = 'No Blanket Needed';
  }

  res.json({ recommendation });
});

module.exports = router;
