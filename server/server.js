const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error('Missing MONGODB_URI. Create a .env file based on .env.example.');
  process.exit(1);
}

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/users', async (_req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    return res.json(
      users.map((user) => ({
        id: user._id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt
      }))
    );
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'username, email and password are required.' });
    }

    const trimmedUsername = String(username).trim();
    if (/^\d+$/.test(trimmedUsername)) {
      return res.status(400).json({ message: 'username cannot be numeric only.' });
    }

    const user = await User.create({ username: trimmedUsername, email, password });
    return res.status(201).json({
      id: user._id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt
    });
  } catch (error) {
    if (error && error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({ message: 'Internal server error.' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    if (!username || !email) {
      return res.status(400).json({ message: 'username and email are required.' });
    }

    const trimmedUsername = String(username).trim();
    if (/^\d+$/.test(trimmedUsername)) {
      return res.status(400).json({ message: 'username cannot be numeric only.' });
    }

    const updateData = {
      username: trimmedUsername,
      email
    };

    if (password && String(password).trim()) {
      updateData.password = password;
    }

    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt
    });
  } catch (error) {
    if (error && error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }

    if (error && error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid user id.' });
    }

    return res.status(500).json({ message: 'Internal server error.' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(204).send();
  } catch (error) {
    if (error && error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid user id.' });
    }

    return res.status(500).json({ message: 'Internal server error.' });
  }
});

mongoose
  .connect(mongoUri)
  .then(() => {
    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  });
