const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true, min: 0 },
  category: {
    type: String,
    required: true,
    enum: ['Food', 'Transport', 'Utilities', 'Entertainment', 'Health', 'Shopping', 'Other']
  },
  description: { type: String, default: '' },
  date: { type: Date, default: Date.now },
  type: { type: String, enum: ['expense', 'income'], default: 'expense' }
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);