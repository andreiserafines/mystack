const express = require('express');
const cors = require('cors');
const PORT = 3000;

const app = express();

// Middleware
app.use(cors()); // Allows cross-origin requests
app.use(express.json()); // Parses incoming JSON requests

// Mock data
const mockData = [
  {
    description:
      'A minimal Vite+React with an Express JS backend boilerplate for modern developers. Clean, responsive, and theme-ready out of the box.'
  }
];

// Route to get mock data
app.get('/api/mock-data', (req, res) => {
  res.json(mockData);
});

// Default route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
