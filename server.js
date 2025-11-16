const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config(); // <-- REQUIRED to load .env

const app = express();
const PORT = process.env.PORT || 3000;

// Serve everything inside /public
app.use(express.static(path.join(__dirname, 'public')));

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
