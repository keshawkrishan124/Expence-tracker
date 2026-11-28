const express = require('express');
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

// Category breakdown → Pie chart
router.get('/category-summary', async (req, res) => {
  try {
    const data = await Expense.aggregate([
      { $match: { user: new (require('mongoose').Types.ObjectId)(req.userId) } },
      { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
      { $sort: { total: -1 } }
    ]);
    res.json(data.map(d => ({ category: d._id, total: d.total, count: d.count })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Monthly trend → Bar/Line chart
router.get('/monthly-trend', async (req, res) => {
  try {
    const data = await Expense.aggregate([
      { $match: { user: new (require('mongoose').Types.ObjectId)(req.userId) } },
      {
        $group: {
          _id: { year: { $year: '$date' }, month: { $month: '$date' } },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);
    res.json(data.map(d => ({
      month: `${d._id.year}-${String(d._id.month).padStart(2, '0')}`,
      total: d.total
    })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Grand total
router.get('/total', async (req, res) => {
  try {
    const result = await Expense.aggregate([
      { $match: { user: new (require('mongoose').Types.ObjectId)(req.userId) } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    res.json({ total: result[0]?.total || 0 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;