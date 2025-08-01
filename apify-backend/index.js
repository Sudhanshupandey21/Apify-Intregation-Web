const express = require('express');
const cors = require('cors');
const apifyRoutes = require('./route/apify'); 

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/apify', apifyRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
