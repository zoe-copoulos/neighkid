const router = require('express').Router();
const pool = require('../modules/pool');

//GET horses
router.get('/', (req, res) => {
  console.log('GET /api/horse');
  const queryText = `SELECT * FROM "horse";`;
  pool
    .query(queryText)
    .then((result) => {
      res.send(result.rows);
    })
    .catch((error) => {
      console.log('Error GET /api/horse', error);
      res.sendStatus(500);
    });
});

router.get('/:id', (req, res) => {
  const { id } = req.params;
  const queryText = `SELECT * FROM "horse" WHERE id = $1;`;
  pool
    .query(queryText, [id])
    .then((result) => {
      res.send(result.rows[0]);
    })
    .catch((error) => {
      console.log('Error GET /api/horse/id', error);
      res.sendStatus(500);
    });
});

// POST horse
router.post('/', async (req, res) => {
  const { horse_name, owner, clipped_status } = req.body;
  try {
    await pool.query(
      `INSERT INTO "horse" (horse_name, owner, clipped_status) VALUES ($1, $2, $3)`,
      [horse_name, owner, clipped_status]
    );
    res.sendStatus(201);
  } catch (err) {
    console.error('Error adding horse:', err);
    res.sendStatus(500);
  }
});

// PUT (Placeholder response)
router.put('/:id', (req, res) => {
  res.send('meow');
});

module.exports = router;
