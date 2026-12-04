const express = require('express');
const mongoose = require('mongoose');
const app = express();

const notesRouter = require('./routes/notes');
const authRoutes = require('./routes/auth');
const auth = require('./middleware/auth');

app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mobile-lab')
  .then(() => {
    console.log('MongoDB connected successfully');

    // Login and registration routes
    app.use('/api/auth', authRoutes);

    // Protect notes routes with authentication
    app.use('/api/notes', auth, notesRouter);

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log('MongoDB connection failed:', error.message);
  });