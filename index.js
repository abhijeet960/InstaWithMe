// server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const User = require('./model');

const app = express();
const PORT = 3000;

// MongoDB connection
mongoose.connect('mongodb+srv://abhijeet:abhijeet@cluster0.2wq8f.mongodb.net/', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('frontend'));

// Route to handle form POST
app.post('/submit', async (req, res) => {
  try {
    const { username, password  } = req.body;
    const user = new User({ username, password });
    await user.save();
    res.send('Form submitted successfully!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error saving to database.');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
