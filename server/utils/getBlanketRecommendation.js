const getBlanketRecommendation = (temperature, isClipped) => {
  console.log(`Received Temperature: ${temperature}`);
  console.log(`Converted Clipped Status (boolean): ${isClipped}`);

  let recommendation = '';

  if (temperature < 0) {
    recommendation = isClipped
      ? 'Horses stay inside, Stable sheet'
      : 'Horses stay inside, No blanket necessary';
  } else if (temperature < 10) {
    recommendation = isClipped
      ? 'Heavyweight + Light Weight + Neck Cover'
      : 'Heavyweight + Stable Blanket';
  } else if (temperature < 20) {
    recommendation = isClipped
      ? 'Heavyweight + Stable Sheet + Neck Cover'
      : 'Heavyweight';
  } else if (temperature < 30) {
    recommendation = isClipped
      ? 'Medium Weight + Stable Sheet + Neck Cover'
      : 'Medium Weight';
  } else if (temperature < 40) {
    recommendation = isClipped ? 'Medium Weight + Neck Cover' : 'Lightweight';
  } else if (temperature < 50) {
    recommendation = isClipped
      ? 'Lightweight + Neck Cover or Stable Sheet'
      : 'Stable Sheet';
  } else {
    recommendation = 'No Blanket Needed';
  }
  return recommendation;
};

module.exports = getBlanketRecommendation;