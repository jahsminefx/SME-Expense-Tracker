const express = require('express');
const bcrypt = require('bcryptjs');
const { getDb } = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Update Profile (Name & Email)
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { name, email } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name cannot be empty' });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({ error: 'Email cannot be empty' });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Check duplicate email
    const duplicate = await db.get(
      'SELECT * FROM users WHERE email = ? AND id != ?',
      [cleanEmail, req.userId]
    );

    if (duplicate) {
      return res.status(400).json({ error: 'This email is already in use by another account' });
    }

    await db.run(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name.trim(), cleanEmail, req.userId]
    );

    const updatedUser = await db.get('SELECT id, name, email, createdAt FROM users WHERE id = ?', [req.userId]);

    res.json({
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Change Password
router.put('/change-password', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Please provide current and new password' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters long' });
    }

    const user = await db.get('SELECT * FROM users WHERE id = ?', [req.userId]);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    await db.run('UPDATE users SET password = ? WHERE id = ?', [hashedNewPassword, req.userId]);

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ error: 'Failed to change password' });
  }
});

module.exports = router;
