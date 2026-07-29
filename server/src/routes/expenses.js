const express = require('express');
const { randomUUID } = require('crypto');
const { getDb } = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get expenses with filtering and searching
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { categoryId, paymentMethod, startDate, endDate, search, limit } = req.query;

    let query = `
      SELECT e.*, c.name as categoryName, c.color as categoryColor
      FROM expenses e
      LEFT JOIN categories c ON c.id = e.categoryId
      WHERE e.userId = ?
    `;
    const params = [req.userId];

    if (categoryId && categoryId !== 'all') {
      query += ` AND e.categoryId = ?`;
      params.push(categoryId);
    }

    if (paymentMethod && paymentMethod !== 'all') {
      query += ` AND e.paymentMethod = ?`;
      params.push(paymentMethod);
    }

    if (startDate) {
      query += ` AND e.expenseDate >= ?`;
      params.push(new Date(startDate).toISOString());
    }

    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query += ` AND e.expenseDate <= ?`;
      params.push(end.toISOString());
    }

    if (search && search.trim()) {
      const q = `%${search.trim()}%`;
      query += ` AND (e.title LIKE ? OR e.description LIKE ?)`;
      params.push(q, q);
    }

    query += ` ORDER BY e.expenseDate DESC`;

    if (limit) {
      query += ` LIMIT ?`;
      params.push(parseInt(limit, 10));
    }

    const rows = await db.all(query, params);

    const expenses = rows.map((row) => ({
      id: row.id,
      userId: row.userId,
      categoryId: row.categoryId,
      title: row.title,
      description: row.description,
      amount: row.amount,
      paymentMethod: row.paymentMethod,
      expenseDate: row.expenseDate,
      createdAt: row.createdAt,
      category: {
        id: row.categoryId,
        name: row.categoryName,
        color: row.categoryColor
      }
    }));

    res.json({ expenses });
  } catch (error) {
    console.error('Fetch expenses error:', error);
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
});

// Get expense by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { id } = req.params;

    const row = await db.get(
      `SELECT e.*, c.name as categoryName, c.color as categoryColor
       FROM expenses e
       LEFT JOIN categories c ON c.id = e.categoryId
       WHERE e.id = ? AND e.userId = ?`,
      [id, req.userId]
    );

    if (!row) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    const expense = {
      id: row.id,
      userId: row.userId,
      categoryId: row.categoryId,
      title: row.title,
      description: row.description,
      amount: row.amount,
      paymentMethod: row.paymentMethod,
      expenseDate: row.expenseDate,
      createdAt: row.createdAt,
      category: {
        id: row.categoryId,
        name: row.categoryName,
        color: row.categoryColor
      }
    };

    res.json({ expense });
  } catch (error) {
    console.error('Fetch expense error:', error);
    res.status(500).json({ error: 'Failed to fetch expense details' });
  }
});

// Create new expense
router.post('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { title, description, amount, categoryId, paymentMethod, expenseDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Expense title is required' });
    }

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return res.status(400).json({ error: 'Please enter a valid positive amount' });
    }

    if (!categoryId) {
      return res.status(400).json({ error: 'Expense category is required' });
    }

    const category = await db.get('SELECT * FROM categories WHERE id = ? AND userId = ?', [categoryId, req.userId]);
    if (!category) {
      return res.status(400).json({ error: 'Invalid category selected' });
    }

    const id = randomUUID();
    const expDate = expenseDate ? new Date(expenseDate).toISOString() : new Date().toISOString();
    const createdAt = new Date().toISOString();

    await db.run(
      `INSERT INTO expenses (id, userId, categoryId, title, description, amount, paymentMethod, expenseDate, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        req.userId,
        categoryId,
        title.trim(),
        description ? description.trim() : null,
        parseFloat(amount),
        paymentMethod || 'Bank Transfer',
        expDate,
        createdAt
      ]
    );

    const newExpense = {
      id,
      userId: req.userId,
      categoryId,
      title: title.trim(),
      description: description ? description.trim() : null,
      amount: parseFloat(amount),
      paymentMethod: paymentMethod || 'Bank Transfer',
      expenseDate: expDate,
      createdAt,
      category: {
        id: category.id,
        name: category.name,
        color: category.color
      }
    };

    res.status(201).json({ expense: newExpense });
  } catch (error) {
    console.error('Create expense error:', error);
    res.status(500).json({ error: 'Failed to create expense' });
  }
});

// Update expense
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { id } = req.params;
    const { title, description, amount, categoryId, paymentMethod, expenseDate } = req.body;

    const existing = await db.get('SELECT * FROM expenses WHERE id = ? AND userId = ?', [id, req.userId]);
    if (!existing) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    let targetCatId = existing.categoryId;
    if (categoryId && categoryId !== existing.categoryId) {
      const category = await db.get('SELECT * FROM categories WHERE id = ? AND userId = ?', [categoryId, req.userId]);
      if (!category) {
        return res.status(400).json({ error: 'Invalid category selected' });
      }
      targetCatId = categoryId;
    }

    const newTitle = title ? title.trim() : existing.title;
    const newDesc = description !== undefined ? (description ? description.trim() : null) : existing.description;
    const newAmount = amount !== undefined ? parseFloat(amount) : existing.amount;
    const newPaymentMethod = paymentMethod || existing.paymentMethod;
    const newExpenseDate = expenseDate ? new Date(expenseDate).toISOString() : existing.expenseDate;

    await db.run(
      `UPDATE expenses
       SET title = ?, description = ?, amount = ?, categoryId = ?, paymentMethod = ?, expenseDate = ?
       WHERE id = ?`,
      [newTitle, newDesc, newAmount, targetCatId, newPaymentMethod, newExpenseDate, id]
    );

    const cat = await db.get('SELECT name, color FROM categories WHERE id = ?', [targetCatId]);

    const updatedExpense = {
      id,
      userId: req.userId,
      categoryId: targetCatId,
      title: newTitle,
      description: newDesc,
      amount: newAmount,
      paymentMethod: newPaymentMethod,
      expenseDate: newExpenseDate,
      createdAt: existing.createdAt,
      category: {
        id: targetCatId,
        name: cat?.name || 'Uncategorized',
        color: cat?.color || '#0F5132'
      }
    };

    res.json({ expense: updatedExpense });
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({ error: 'Failed to update expense' });
  }
});

// Delete expense
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { id } = req.params;

    const existing = await db.get('SELECT * FROM expenses WHERE id = ? AND userId = ?', [id, req.userId]);
    if (!existing) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    await db.run('DELETE FROM expenses WHERE id = ?', [id]);
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ error: 'Failed to delete expense' });
  }
});

module.exports = router;
