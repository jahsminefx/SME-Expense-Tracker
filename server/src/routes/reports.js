const express = require('express');
const { getDb } = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Dashboard summary data
router.get('/dashboard', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const userId = req.userId;

    // 1. All-time total expenses
    const totalRow = await db.get(
      'SELECT SUM(amount) as totalExpenses, COUNT(id) as totalCount FROM expenses WHERE userId = ?',
      [userId]
    );
    const totalExpenses = totalRow?.totalExpenses || 0;
    const totalCount = totalRow?.totalCount || 0;

    // 2. Expenses this month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999).toISOString();

    const monthRow = await db.get(
      'SELECT SUM(amount) as expensesThisMonth FROM expenses WHERE userId = ? AND expenseDate >= ? AND expenseDate <= ?',
      [userId, startOfMonth, endOfMonth]
    );
    const expensesThisMonth = monthRow?.expensesThisMonth || 0;

    // 3. Top spending category
    const topCatRow = await db.get(
      `SELECT e.categoryId, SUM(e.amount) as totalAmount, c.name, c.color
       FROM expenses e
       LEFT JOIN categories c ON c.id = e.categoryId
       WHERE e.userId = ?
       GROUP BY e.categoryId
       ORDER BY totalAmount DESC
       LIMIT 1`,
      [userId]
    );

    let topCategory = null;
    if (topCatRow) {
      topCategory = {
        id: topCatRow.categoryId,
        name: topCatRow.name,
        color: topCatRow.color,
        totalAmount: topCatRow.totalAmount || 0
      };
    }

    // 4. Recent 5 Transactions
    const recentRows = await db.all(
      `SELECT e.*, c.name as categoryName, c.color as categoryColor
       FROM expenses e
       LEFT JOIN categories c ON c.id = e.categoryId
       WHERE e.userId = ?
       ORDER BY e.expenseDate DESC
       LIMIT 5`,
      [userId]
    );

    const recentTransactions = recentRows.map((row) => ({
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

    res.json({
      totalExpenses,
      totalCount,
      expensesThisMonth,
      topCategory,
      recentTransactions
    });
  } catch (error) {
    console.error('Dashboard metrics error:', error);
    res.status(500).json({ error: 'Failed to compute dashboard metrics' });
  }
});

// Full Analytics & Reports data
router.get('/analytics', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const userId = req.userId;
    const { startDate, endDate } = req.query;

    let query = `
      SELECT e.*, c.name as categoryName, c.color as categoryColor
      FROM expenses e
      LEFT JOIN categories c ON c.id = e.categoryId
      WHERE e.userId = ?
    `;
    const params = [userId];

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

    query += ` ORDER BY e.expenseDate DESC`;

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

    const totalSpending = expenses.reduce((sum, item) => sum + item.amount, 0);

    // Spending by Category (Pie Chart Data)
    const categoryMap = {};
    expenses.forEach((item) => {
      const catId = item.categoryId;
      const catName = item.category ? item.category.name : 'Uncategorized';
      const catColor = item.category ? item.category.color : '#6B7280';

      if (!categoryMap[catId]) {
        categoryMap[catId] = {
          id: catId,
          name: catName,
          color: catColor,
          value: 0,
          count: 0
        };
      }
      categoryMap[catId].value += item.amount;
      categoryMap[catId].count += 1;
    });

    const categoryBreakdown = Object.values(categoryMap).map((cat) => ({
      ...cat,
      percentage: totalSpending > 0 ? ((cat.value / totalSpending) * 100).toFixed(1) : '0'
    })).sort((a, b) => b.value - a.value);

    // Monthly Spending Trends (Bar Chart Data - Last 6 Months)
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyTrends = [];
    const today = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const year = d.getFullYear();
      const month = d.getMonth();
      const monthLabel = `${monthNames[month]} ${year}`;

      const start = new Date(year, month, 1).toISOString();
      const end = new Date(year, month + 1, 0, 23, 59, 59, 999).toISOString();

      const monthRow = await db.get(
        'SELECT SUM(amount) as monthTotal FROM expenses WHERE userId = ? AND expenseDate >= ? AND expenseDate <= ?',
        [userId, start, end]
      );

      monthlyTrends.push({
        month: monthLabel,
        amount: monthRow?.monthTotal || 0
      });
    }

    res.json({
      totalSpending,
      categoryBreakdown,
      monthlyTrends,
      recentExpenses: expenses.slice(0, 10)
    });
  } catch (error) {
    console.error('Reports analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch report analytics' });
  }
});

module.exports = router;
