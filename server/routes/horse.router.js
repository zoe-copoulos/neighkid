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
  const { horse_name, owner, clipped_status, pic } = req.body;
  if (!pic) {
    pic = '/images/headclipart.jpg'; // Path to default image
  }
  try {
    await pool.query(
      `INSERT INTO "horse"
       (horse_name, owner, clipped_status, pic)
      VALUES ($1, $2, $3, $4)`,
      [horse_name, owner, clipped_status, pic]
    );
    res.sendStatus(201);
  } catch (err) {
    console.error('Error adding horse:', err);
    res.sendStatus(500);
  }
});

// PUT update horse by id
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { horse_name, owner, clipped_status, pic } = req.body;

  console.log(`Updating horse with ID: ${id}`);
  console.log(
    `New values - Name: ${horse_name}, Owner: ${owner}, Clipped: ${clipped_status}, ${pic}`
  );

  // Ensure clipped_status is stored as 1 or 0
  const clippedStatusValue = clipped_status ? 1 : 0;

  const queryText = `
    UPDATE "horse"
    SET horse_name = $1, owner = $2, clipped_status = $3, pic=$4
    WHERE id = $5;
  `;

  try {
    const result = await pool.query(queryText, [
      horse_name,
      owner,
      clippedStatusValue,
      id,
      pic,
    ]);
    console.log(`Update result:`, result);
    res.sendStatus(200);
  } catch (error) {
    console.error('Error updating horse:', error);
    res.sendStatus(500);
  }
});

// DELETE horse by id
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  console.log(`Deleting horse with ID: ${id}`);

  const queryText = `DELETE FROM "horse" WHERE id = $1;`;

  try {
    const result = await pool.query(queryText, [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Horse not found' });
    }

    console.log(`Horse deleted successfully: ${id}`);
    res.sendStatus(200);
  } catch (error) {
    console.error('Error deleting horse:', error);
    res.sendStatus(500);
  }
});

module.exports = router;
