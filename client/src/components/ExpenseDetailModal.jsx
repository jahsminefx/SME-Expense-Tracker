import React from 'react';
import { X, Calendar, Tag, CreditCard, FileText, Edit2, Trash2 } from 'lucide-react';
import { formatNaira } from '../api';

export default function ExpenseDetailModal({ isOpen, onClose, expense, onEdit, onDelete }) {
  if (!isOpen || !expense) return null;

  const formattedDate = new Date(expense.expenseDate).toLocaleDateString('en-NG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Expense Details</h3>
          <button onClick={onClose} className="btn btn-secondary btn-icon" style={{ borderRadius: '50%' }}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{
            textAlign: 'center',
            padding: '1.5rem 1rem',
            backgroundColor: 'var(--primary-50)',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            border: '1px solid var(--primary-100)'
          }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
              Amount Paid
            </span>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2.4rem',
              fontWeight: 800,
              color: 'var(--primary-900)',
              marginTop: '0.2rem'
            }}>
              {formatNaira(expense.amount)}
            </div>
            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginTop: '0.4rem' }}>
              {expense.title}
            </h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Tag size={18} color="var(--text-muted)" />
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Category</span>
                <span
                  className="badge badge-category"
                  style={{ backgroundColor: expense.category?.color || '#0F5132', marginTop: '2px' }}
                >
                  {expense.category?.name || 'Uncategorized'}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CreditCard size={18} color="var(--text-muted)" />
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Payment Method</span>
                <span style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {expense.paymentMethod || 'Bank Transfer'}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Calendar size={18} color="var(--text-muted)" />
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Expense Date</span>
                <span style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {formattedDate}
                </span>
              </div>
            </div>

            {expense.description && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem' }}>
                <FileText size={18} color="var(--text-muted)" style={{ marginTop: '2px' }} />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Notes / Description</span>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: '0.2rem', whiteSpace: 'pre-wrap' }}>
                    {expense.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <button
            onClick={() => {
              onClose();
              onDelete(expense);
            }}
            className="btn btn-danger btn-sm"
          >
            <Trash2 size={16} /> Delete
          </button>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={onClose} className="btn btn-secondary">
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onEdit(expense);
              }}
              className="btn btn-primary"
            >
              <Edit2 size={16} /> Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
