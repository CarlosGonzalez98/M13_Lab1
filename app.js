import express from 'express';

const app = express();

// Set the 'public' folder as a static folder
app.use(express.static('public'));

// GET route for '/' that loads index.html
app.get('/', (req, res) => {
  res.sendFile('index.html', { root: 'public' });
});

// Listen on port 5000
app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
