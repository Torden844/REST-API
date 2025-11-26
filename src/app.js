const express = require('express');
const cors = require('cors');
const moviesRoutes = require('./v1/Routes/moviesRoutes');
 
const app = express();
 
// Middleware
app.use(express.json());
app.use(cors());
 
// Routesa
app.use('/api/v1/movies', moviesRoutes);
 
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});