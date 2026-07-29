import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Filter, RefreshCw, Edit2, Trash2, Eye, Calendar, Tag, CreditCard } from 'lucide-react';
import { apiRequest, formatNaira } from '../api';
import ExpenseModal from '../components/ExpenseModal';
import ExpenseDetailModal from '../components/ExpenseDetailModal';
import Toast from '../components/Toast';

const PAYMENT_METHODS = ['all', 'Bank Transfer', 'POS', 'Cash', 'Mobile Money', 'Debit Card'];

export default function Expenses({ isModalOpen, setIsModalOpen }) {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('all');
  const [paymentMethod, setPaymentMethod] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Modals state
  const [expenseToEdit, setExpenseToEdit] = useState(null);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (search) queryParams.append('search', search);
      if (categoryId && categoryId !== 'all') queryParams.append('categoryId', categoryId);
      if (paymentMethod && paymentMethod !== 'all') queryParams.append('paymentMethod', paymentMethod);
      if (startDate) queryParams.append('startDate', startDate);
      if (endDate) queryParams.append('endDate', endDate);

      const [expRes, catRes] = await Promise.all([
        apiRequest(`/expenses?${queryParams.toString()}`),
        apiRequest('/categories')
      ]);

      setExpenses(expRes.expenses || []);
      setCategories(catRes.categories || []);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      setToast({ message: error.message || 'Failed to load expenses', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [search, categoryId, paymentMethod, startDate, endDate]);

  const filteredTotal = useMemo(() => {
    return expenses.reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  const handleSaveExpense = async (expenseData) => {
    try {
      if (expenseData.id) {
        await apiRequest(`/expenses/${expenseData.id}`, 'PUT', expenseData);
        setToast({ message: 'Expense updated successfully', type: 'success' });
      } else {
        await apiRequest('/expenses', 'POST', expenseData);
        setToast({ message: 'New expense added successfully', type: 'success' });
      }
      fetchExpenses();
      setIsModalOpen(false);
      setExpenseToEdit(null);
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteExpense = async (expense) => {
    if (!window.confirm(`Are you sure you want to delete "${expense.title}"?`)) return;
    try {
      await apiRequest(`/expenses/${expense.id}`, 'DELETE');
      setToast({ message: 'Expense deleted successfully', type: 'success' });
      fetchExpenses();
    } catch (error) {
      setToast({ message: error.message || 'Failed to delete expense', type: 'error' });
    }
  };

  const resetFilters = () => {
    setSearch('');
    setCategoryId('all');
    setPaymentMethod('all');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Expense Management</h1>
          <p className="page-subtitle">Record, search, filter, and review all SME operational expenditures.</p>
        </div>
        <button
          onClick={() => {
            setExpenseToEdit(null);
            setIsModalOpen(true);
          }}
          className="btn btn-primary"
        >
          <Plus size={18} /> Add New Expense
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="filter-bar">
        {/* Search */}
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search by title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div style={{ minWidth: '160px' }}>
          <select
            className="form-select"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Method Filter */}
        <div style={{ minWidth: '150px' }}>
          <select
            className="form-select"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="all">All Payment Methods</option>
            {PAYMENT_METHODS.filter((pm) => pm !== 'all').map((pm) => (
              <option key={pm} value={pm}>{pm}</option>
            ))}
          </select>
        </div>

        {/* Date Range Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <input
            type="date"
            className="form-input"
            title="Start Date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{ width: '140px' }}
          />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>to</span>
          <input
            type="date"
            className="form-input"
            title="End Date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={{ width: '140px' }}
          />
        </div>

        {/* Reset Button */}
        {(search || categoryId !== 'all' || paymentMethod !== 'all' || startDate || endDate) && (
          <button onClick={resetFilters} className="btn btn-secondary btn-sm" title="Clear Filters">
            <RefreshCw size={14} /> Clear
          </button>
        )}
      </div>

      {/* Filter Summary & Total */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justify: 'space-between',
        marginBottom: '1rem',
        padding: '0.75rem 1rem',
        backgroundColor: 'var(--bg-surface)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          Showing <strong>{expenses.length}</strong> recorded expense{expenses.length === 1 ? '' : 's'}
        </div>
        <div style={{ fontSize: '1rem', color: 'var(--primary-900)' }}>
          Filtered Total: <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--primary-800)' }}>{formatNaira(filteredTotal)}</strong>
        </div>
      </div>

      {/* Table List */}
      <div className="card">
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            Loading expense data...
          </div>
        ) : expenses.length > 0 ? (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Title & Notes</th>
                  <th>Category</th>
                  <th>Payment Method</th>
                  <th>Expense Date</th>
                  <th>Amount (₦)</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--primary-900)' }}>{item.title}</div>
                      {item.description && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '280px' }}>
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="badge badge-category" style={{ backgroundColor: item.category?.color || '#0F5132' }}>
                        {item.category?.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-payment">
                        {item.paymentMethod}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {new Date(item.expenseDate).toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--primary-900)', fontFamily: 'var(--font-heading)' }}>
                      {formatNaira(item.amount)}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
                        <button
                          onClick={() => setSelectedExpense(item)}
                          className="btn btn-secondary btn-sm btn-icon"
                          title="View Details"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          onClick={() => {
                            setExpenseToEdit(item);
                            setIsModalOpen(true);
                          }}
                          className="btn btn-secondary btn-sm btn-icon"
                          title="Edit Expense"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => handleDeleteExpense(item)}
                          className="btn btn-danger btn-sm btn-icon"
                          title="Delete Expense"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <h4>No matching expenses found</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: '0.5rem 0 1.25rem' }}>
              Try adjusting your search criteria or add a new expense.
            </p>
            <button
              onClick={() => {
                setExpenseToEdit(null);
                setIsModalOpen(true);
              }}
              className="btn btn-primary btn-sm"
            >
              <Plus size={16} /> Add Expense
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setExpenseToEdit(null);
        }}
        onSave={handleSaveExpense}
        expenseToEdit={expenseToEdit}
        categories={categories}
      />

      {/* Details View Modal */}
      {selectedExpense && (
        <ExpenseDetailModal
          isOpen={Boolean(selectedExpense)}
          onClose={() => setSelectedExpense(null)}
          expense={selectedExpense}
          onEdit={(exp) => {
            setExpenseToEdit(exp);
            setIsModalOpen(true);
          }}
          onDelete={handleDeleteExpense}
        />
      )}
    </div>
  );
}
