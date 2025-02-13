// const express = require('express');
// const encryptLib = require('../modules/encryption');
// const pool = require('../modules/pool');
// const userStrategy = require('../strategies/user.strategy');


// const router = express.Router();

// // If the request came from an authenticated user, this route
// // sends back an object containing that user's information.
// // Otherwise, it sends back an empty object to indicate there
// // is not an active session.
// router.get('/', (req, res) => {
//   if (req.isAuthenticated()) {
//     res.send(req.user);
//   } else {
//     res.send({});
//   }
// });

// // Handles the logic for creating a new user. The one extra wrinkle here is
// // that we hash the password before inserting it into the database.
// router.post('/register', (req, res, next) => {
//   const username = req.body.username;
//   const hashedPassword = encryptLib.encryptPassword(req.body.password);

//   const sqlText = `
//     INSERT INTO "user"
//       ("username", "password")
//       VALUES
//       ($1, $2);
//   `;
//   const sqlValues = [username, hashedPassword];

// //POST placeholder
// // router.post('/', (req, res) => {
// //   res.send('meow');
// // });

//   pool.query(sqlText, sqlValues)
//     .then(() => {
//       res.sendStatus(201)
//     })
//     .catch((dbErr) => {
//       console.log('POST /api/user/register error: ', dbErr);
//       res.sendStatus(500);
//     });
//   });  

// // Handles the logic for logging in a user. When this route receives
// // a request, it runs a middleware function that leverages the Passport
// // library to instantiate a session if the request body's username and
// // password are correct.
//   // You can find this middleware function in /server/strategies/user.strategy.js.
// router.post('/login', userStrategy.authenticate('local'), (req, res) => {
//   res.sendStatus(200);
// });

// // Clear all server session information about this user:
// router.post('/logout', (req, res, next) => {
//   // Use passport's built-in method to log out the user.
//   req.logout((err) => {
//     if (err) { 
//       return next(err); 
//     }
//     res.sendStatus(200);
//   });
// });


// module.exports = router;


const express = require('express');
const router = express.Router();
const pool = require('../modules/pool');

//GET users
router.get('/', (req, res) => {
    console.log('GET /api/user');
    pool.query('SELECT * from "user";').then((result) => {
        res.send(result.rows);
    }).catch((error) => {
        console.log('Error GET /api/user', error)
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