const express = require('express');
const pool = require('../modules/pool');
const router = express.Router();
const getBlanketRecommendation = require('../utils/getBlanketRecommendation');

router.get('/', (req, res) => {
  const { temp, horseId } = req.query; // access temperature and clipped status
  const temperature = Number(temp);
  const horseIdAsNumber = Number(horseId);
  const queryText = `SELECT "clipped_status" FROM "horse" WHERE id =$1;`;
  pool
    .query(queryText, [horseIdAsNumber])
    .then((result) => {
      const isClipped = Boolean(result.rows[0].clipped_status);
      const recommendation = getBlanketRecommendation(temperature, isClipped);
      res.json({ recommendation });
    })
    .catch((error) => {
      console.log('Error', error);
      res.sendStatus(500);
    });
});

module.exports = router;
