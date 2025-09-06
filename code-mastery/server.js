const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

// Serve static files from the client build directory
app.use(express.static(path.join(__dirname, 'client', 'build')));

// Serve the launch.html file at the root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'launch.html'));
});

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Launcher server is running on http://localhost:${PORT}`);
  console.log(`Frontend will be available at http://localhost:${PORT}/app`);
  console.log(`Backend API is available at http://localhost:5000`);
});
