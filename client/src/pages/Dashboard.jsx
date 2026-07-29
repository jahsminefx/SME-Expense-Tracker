import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Calendar, TrendingUp, Receipt, Plus, ArrowRight, Tag, CreditCard, Eye } from 'lucide-react';
import { apiRequest, formatNaira } from '../api';
import ExpenseDetailModal from '../components/ExpenseDetailModal';
import ExpenseModal from '../components/ExpenseModal';
import Toast from '../components/Toast';

export default function Dashboard({ onTriggerAddExpense }) {
  const [data, setData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const navigate = useNavigate();

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const [dashRes, catRes] = await Promise.all([
        apiRequest('/reports/dashboard'),
        apiRequest('/categories')
      ]);
      setData(dashRes);
      setCategories(catRes.categories || []);
    } catch (error) {
      console.error('Error fetching dashboard metrics:', error);
      setToast({ message: error.message || 'Failed to load dashboard', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleDeleteExpense = async (expense) => {
    if (!window.confirm(`Are you sure you want to delete "${expense.title}"?`)) return;
    try {
      await apiRequest(`/expenses/${expense.id}`, 'DELETE');
      setToast({ message: 'Expense deleted successfully', type: 'success' });
      fetchDashboard();
    } catch (error) {
      setToast({ message: error.message || 'Failed to delete expense', type: 'error' });
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid var(--border-color)',
          borderTopColor: 'var(--primary-800)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 1rem'
        }} />
        Loading SME Financial Overview...
      </div>
    );
  }

  return (
    <div>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      {/* Header & Quick Action */}
      <div className="page-header">
        <div>
          <h1 className="page-title">SME Dashboard</h1>
          <p className="page-subtitle">Quick overview of business expenses, top spending, and recent activity.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={onTriggerAddExpense} className="btn btn-primary">
            <Plus size={18} /> Record Expense
          </button>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="metrics-grid">
        {/* Metric 1: Total Expenses */}
        <div className="metric-card">
          <div>
            <span className="metric-label">Total Expenses</span>
            <div className="metric-value">{formatNaira(data?.totalExpenses || 0)}</div>
            <span className="metric-sub">{data?.totalCount || 0} total recorded transactions</span>
          </div>
          <div className="metric-icon">
            <DollarSign size={24} />
          </div>
        </div>

        {/* Metric 2: Expenses This Month */}
        <div className="metric-card accent-amber">
          <div>
            <span className="metric-label">Expenses This Month</span>
            <div className="metric-value" style={{ color: 'var(--accent-amber)' }}>
              {formatNaira(data?.expensesThisMonth || 0)}
            </div>
            <span className="metric-sub">Current calendar month spending</span>
          </div>
          <div className="metric-icon" style={{ backgroundColor: 'var(--accent-amber-light)', color: 'var(--accent-amber)' }}>
            <Calendar size={24} />
          </div>
        </div>

        {/* Metric 3: Top Spending Category */}
        <div className="metric-card accent-blue">
          <div>
            <span className="metric-label">Top Category</span>
            <div className="metric-value" style={{ fontSize: '1.4rem', marginTop: '0.6rem' }}>
              {data?.topCategory?.name ? (
                <span className="badge badge-category" style={{ backgroundColor: data.topCategory.color || '#2563EB', fontSize: '0.9rem', padding: '0.35rem 0.75rem' }}>
                  {data.topCategory.name}
                </span>
              ) : (
                'N/A'
              )}
            </div>
            <span className="metric-sub" style={{ marginTop: '0.5rem', display: 'block' }}>
              {data?.topCategory ? `${formatNaira(data.topCategory.totalAmount)} spent` : 'No category data yet'}
            </span>
          </div>
          <div className="metric-icon" style={{ backgroundColor: 'var(--accent-blue-light)', color: 'var(--accent-blue)' }}>
            <TrendingUp size={24} />
          </div>
        </div>

        {/* Metric 4: Recent Activity Count */}
        <div className="metric-card accent-purple">
          <div>
            <span className="metric-label">Transactions Recorded</span>
            <div className="metric-value" style={{ color: '#7C3AED' }}>
              {data?.totalCount || 0}
            </div>
            <span className="metric-sub">All active expense records</span>
          </div>
          <div className="metric-icon" style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
            <Receipt size={24} />
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {/* Recent Transactions Table */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Recent Transactions</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Latest recorded business expenses</p>
            </div>
            <button
              onClick={() => navigate('/expenses')}
              className="btn btn-secondary btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              View All <ArrowRight size={14} />
            </button>
          </div>

          {data?.recentTransactions && data.recentTransactions.length > 0 ? (
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Title & Description</th>
                    <th>Category</th>
                    <th>Payment Method</th>
                    <th>Date</th>
                    <th>Amount (₦)</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentTransactions.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--primary-900)' }}>{item.title}</div>
                        {item.description && (
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '240px' }}>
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
                        <button
                          onClick={() => setSelectedExpense(item)}
                          className="btn btn-secondary btn-sm btn-icon"
                          title="View Details"
                        >
                          <Eye size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Receipt size={32} />
              </div>
              <h4>No expenses recorded yet</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: '0.5rem 0 1.25rem' }}>
                Start tracking your business spend by adding your first expense.
              </p>
              <button onClick={onTriggerAddExpense} className="btn btn-primary btn-sm">
                <Plus size={16} /> Record First Expense
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Expense Details Modal */}
      {selectedExpense && (
        <ExpenseDetailModal
          isOpen={Boolean(selectedExpense)}
          onClose={() => setSelectedExpense(null)}
          expense={selectedExpense}
          onEdit={() => {
            navigate('/expenses');
          }}
          onDelete={handleDeleteExpense}
        />
      )}
    </div>
  );
}
