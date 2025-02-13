const express = require('express');
const router = express.Router();
const pool = require('../modules/pool');

//GET horses
router.get('/', (req, res) => {
    console.log('GET /api/horse');
    pool.query('SELECT * from "horse";').then((result) => {
        res.send(result.rows);
    }).catch((error) => {
        console.log('Error GET /api/horse', error)
        res.sendStatus(500);
    });
});

// ✅ POST (Placeholder response)
router.post('/', (req, res) => {
    res.send('meow');
  });
  
  // ✅ PUT (Placeholder response)
  router.put('/:id', (req, res) => {
    res.send('meow');
  });
  
  module.exports = router;
