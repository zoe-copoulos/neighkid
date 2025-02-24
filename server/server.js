require('dotenv').config();
const express = require('express');

// Instantiate an express server:
const app = express();

// Use process.env.PORT if it exists, otherwise use 5001:
const PORT = process.env.PORT || 5001;

// Require auth-related middleware:
const sessionMiddleware = require('./modules/session-middleware');
const passport = require('./strategies/user.strategy');

// Require router files:
const userRouter = require('./routes/user.router');
const horseRouter = require('./routes/horse.router');
const blanketRecommendationRouter = require('./routes/blanketRecommendation.router')
const weatherRouter = require('./routes/weather.router')

// NOW COMMENTED THIS OUT commented out userRouter to try and import all routes from index file
// const routes = require('./routes'); // Import all routes

// Apply middleware:
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('build'));
app.use(sessionMiddleware);
app.use(passport.initialize());
app.use(passport.session());

// Apply router files:
app.use('/api/user', userRouter);
app.use('/api/horse', horseRouter);
app.use('/api/blanket-recommendation', blanketRecommendationRouter);
app.use('/api/weather', weatherRouter);

app.get('/', (req, res) => res.send('Neighkid API Running'));

// Start the server:
app.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`);
});
