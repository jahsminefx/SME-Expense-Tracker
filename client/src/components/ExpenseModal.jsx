import React, { useState, useEffect } from 'react';
import { X, Save, DollarSign } from 'lucide-react';

const PAYMENT_METHODS = ['Bank Transfer', 'POS', 'Cash', 'Mobile Money', 'Debit Card'];

export default function ExpenseModal({ isOpen, onClose, onSave, expenseToEdit, categories }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer');
  const [expenseDate, setExpenseDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (expenseToEdit) {
      setTitle(expenseToEdit.title || '');
      setDescription(expenseToEdit.description || '');
      setAmount(expenseToEdit.amount !== undefined ? expenseToEdit.amount.toString() : '');
      setCategoryId(expenseToEdit.categoryId || (categories[0]?.id || ''));
      setPaymentMethod(expenseToEdit.paymentMethod || 'Bank Transfer');
      setExpenseDate(
        expenseToEdit.expenseDate
          ? new Date(expenseToEdit.expenseDate).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0]
      );
    } else {
      setTitle('');
      setDescription('');
      setAmount('');
      setCategoryId(categories.length > 0 ? categories[0].id : '');
      setPaymentMethod('Bank Transfer');
      setExpenseDate(new Date().toISOString().split('T')[0]);
    }
    setError('');
  }, [expenseToEdit, categories, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Expense title is required');
      return;
    }
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      setError('Please enter a valid positive amount (₦)');
      return;
    }
    if (!categoryId) {
      setError('Please select a category');
      return;
    }

    try {
      setSaving(true);
      setError('');
      await onSave({
        id: expenseToEdit?.id,
        title: title.trim(),
        description: description.trim(),
        amount: parseFloat(amount),
        categoryId,
        paymentMethod,
        expenseDate
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save expense');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            {expenseToEdit ? 'Edit Expense' : 'Record New Expense'}
          </h3>
          <button
            onClick={onClose}
            className="btn btn-secondary btn-icon"
            style={{ borderRadius: '50%' }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div style={{
                backgroundColor: 'var(--accent-red-light)',
                color: 'var(--accent-red)',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                marginBottom: '1rem'
              }}>
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Expense Title *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Generator Fuel, Office Rent, Staff Lunch"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Amount (₦) *</label>
                <div style={{ position: 'relative' }}>
                  <span style={{
                    position: 'absolute',
                    left: '0.85rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontWeight: 700,
                    color: 'var(--primary-800)'
                  }}>
                    ₦
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    placeholder="0.00"
                    style={{ paddingLeft: '2.2rem' }}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className="form-select"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <select
                  className="form-select"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <option key={pm} value={pm}>{pm}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Expense Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={expenseDate}
                  onChange={(e) => setExpenseDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Description / Notes (Optional)</label>
              <textarea
                className="form-textarea"
                rows="3"
                placeholder="Add supplier details, invoice number, or extra notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              <Save size={16} />
              {saving ? 'Saving...' : expenseToEdit ? 'Update Expense' : 'Save Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
