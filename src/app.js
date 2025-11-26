const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/movies', movieRoutes)

// port
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});