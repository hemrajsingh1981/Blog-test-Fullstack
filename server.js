const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/api/posts', (req, res) => {
  const posts = [
    { id: 1, title: 'First Blog Post', content: 'This is the content of the first post.' },
    { id: 2, title: 'Dockerizing Apps', content: 'Learning how to use Docker with Node.js.' },
    { id: 3, title: 'Fullstack Development', content: 'Building and connecting frontend to backend.' }
  ];
  res.json(posts);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
