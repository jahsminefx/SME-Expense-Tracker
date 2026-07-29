const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { crypto, randomUUID } = require('crypto');
const { getDb } = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

const DEFAULT_CATEGORIES = [
  { name: 'Transport', color: '#2563EB' },
  { name: 'Fuel', color: '#DC2626' },
  { name: 'Office Supplies', color: '#D97706' },
  { name: 'Utilities', color: '#7C3AED' },
  { name: 'Salaries', color: '#059669' },
  { name: 'Marketing', color: '#DB2777' },
  { name: 'Rent', color: '#4F46E5' },
  { name: 'Miscellaneous', color: '#6B7280' }
];

// Register User
router.post('/register', async (req, res) => {
  try {
    const db = await getDb();
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Please provide name, email, and password' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const existingUser = await db.get('SELECT * FROM users WHERE email = ?', [cleanEmail]);

    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = randomUUID();

    await db.run(
      'INSERT INTO users (id, name, email, password, createdAt) VALUES (?, ?, ?, ?, ?)',
      [userId, name.trim(), cleanEmail, hashedPassword, new Date().toISOString()]
    );

    // Seed default SME categories
    for (const cat of DEFAULT_CATEGORIES) {
      const catId = randomUUID();
      await db.run(
        'INSERT INTO categories (id, userId, name, color, createdAt) VALUES (?, ?, ?, ?, ?)',
        [catId, userId, cat.name, cat.color, new Date().toISOString()]
      );
    }

    const token = jwt.sign(
      { userId },
      process.env.JWT_SECRET || 'spendpilot_super_secret_jwt_key_nigerian_sme_2026',
      { expiresIn: '7d' }
    );

    const newUser = await db.get('SELECT id, name, email, createdAt FROM users WHERE id = ?', [userId]);

    res.status(201).json({
      message: 'Account registered successfully',
      token,
      user: newUser
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Failed to register account' });
  }
});

// Login User
router.post('/login', async (req, res) => {
  try {
    const db = await getDb();
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide email and password' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await db.get('SELECT * FROM users WHERE email = ?', [cleanEmail]);

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET || 'spendpilot_super_secret_jwt_key_nigerian_sme_2026',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Logged in successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to log in' });
  }
});

// Get Current User Profile
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const user = await db.get('SELECT id, name, email, createdAt FROM users WHERE id = ?', [req.userId]);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Fetch user error:', error);
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

module.exports = router;
