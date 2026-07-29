const express = require('express');
const { randomUUID } = require('crypto');
const { getDb } = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get all categories for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const categories = await db.all(
      `SELECT c.*, COUNT(e.id) as expenseCount
       FROM categories c
       LEFT JOIN expenses e ON e.categoryId = c.id
       WHERE c.userId = ?
       GROUP BY c.id
       ORDER BY c.name ASC`,
      [req.userId]
    );

    const formatted = categories.map((cat) => ({
      ...cat,
      _count: { expenses: cat.expenseCount || 0 }
    }));

    res.json({ categories: formatted });
  } catch (error) {
    console.error('Fetch categories error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Create custom category
router.post('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { name, color } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Category name is required' });
    }

    const trimmedName = name.trim();
    const existing = await db.get(
      'SELECT * FROM categories WHERE userId = ? AND LOWER(name) = LOWER(?)',
      [req.userId, trimmedName]
    );

    if (existing) {
      return res.status(400).json({ error: 'Category with this name already exists' });
    }

    const catId = randomUUID();
    const catColor = color || '#0F5132';

    await db.run(
      'INSERT INTO categories (id, userId, name, color, createdAt) VALUES (?, ?, ?, ?, ?)',
      [catId, req.userId, trimmedName, catColor, new Date().toISOString()]
    );

    const category = await db.get('SELECT * FROM categories WHERE id = ?', [catId]);
    res.status(201).json({ category });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ error: 'Failed to create category' });
  }
});

// Update category
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { id } = req.params;
    const { name, color } = req.body;

    const existing = await db.get('SELECT * FROM categories WHERE id = ? AND userId = ?', [id, req.userId]);
    if (!existing) {
      return res.status(404).json({ error: 'Category not found' });
    }

    let newName = existing.name;
    if (name && name.trim()) {
      const trimmedName = name.trim();
      const duplicate = await db.get(
        'SELECT * FROM categories WHERE userId = ? AND LOWER(name) = LOWER(?) AND id != ?',
        [req.userId, trimmedName, id]
      );
      if (duplicate) {
        return res.status(400).json({ error: 'Another category with this name already exists' });
      }
      newName = trimmedName;
    }

    const newColor = color || existing.color;

    await db.run(
      'UPDATE categories SET name = ?, color = ? WHERE id = ?',
      [newName, newColor, id]
    );

    const updatedCategory = await db.get('SELECT * FROM categories WHERE id = ?', [id]);
    res.json({ category: updatedCategory });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ error: 'Failed to update category' });
  }
});

// Delete category
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { id } = req.params;

    const existing = await db.get('SELECT * FROM categories WHERE id = ? AND userId = ?', [id, req.userId]);
    if (!existing) {
      return res.status(404).json({ error: 'Category not found' });
    }

    await db.run('DELETE FROM categories WHERE id = ?', [id]);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

module.exports = router;
