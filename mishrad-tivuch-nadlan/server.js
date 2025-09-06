const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// API Routes - Add your portfolio API endpoints here if needed
app.get('/api/test', (req, res) => {
  res.json({ message: 'Portfolio API is working!' });
});

// Contact form submission endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  // Here you would typically:
  // 1. Validate the input
  // 2. Send an email or save to a database
  // 3. Return a success/error response
  
  console.log('Contact form submission:', { name, email, message });
  
  // Simulate processing time
  setTimeout(() => {
    res.status(200).json({ 
      success: true, 
      message: 'Thank you for your message! I will get back to you soon.' 
    });
  }, 1000);
});

// Handle SPA routing - serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// Start server
app.listen(port, () => {
  console.log(`Portfolio server is running on port ${port}`);
  console.log(`Visit http://localhost:${port} to view your portfolio`);
});
