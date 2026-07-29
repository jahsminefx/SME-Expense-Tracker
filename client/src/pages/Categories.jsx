import React, { useState, useEffect } from 'react';
import { Tags, Plus, Edit2, Trash2, ShieldCheck, Folder } from 'lucide-react';
import { apiRequest, formatNaira } from '../api';
import CategoryModal from '../components/CategoryModal';
import Toast from '../components/Toast';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [categoryTotals, setCategoryTotals] = useState({});
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const [catRes, expRes] = await Promise.all([
        apiRequest('/categories'),
        apiRequest('/expenses')
      ]);

      const cats = catRes.categories || [];
      setCategories(cats);

      // Compute total spent per category
      const totals = {};
      (expRes.expenses || []).forEach((exp) => {
        const catId = exp.categoryId;
        totals[catId] = (totals[catId] || 0) + exp.amount;
      });
      setCategoryTotals(totals);
    } catch (error) {
      console.error('Error loading categories:', error);
      setToast({ message: error.message || 'Failed to load categories', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSaveCategory = async (catData) => {
    try {
      if (catData.id) {
        await apiRequest(`/categories/${catData.id}`, 'PUT', catData);
        setToast({ message: 'Category updated successfully', type: 'success' });
      } else {
        await apiRequest('/categories', 'POST', catData);
        setToast({ message: 'New custom category created', type: 'success' });
      }
      fetchCategories();
      setIsModalOpen(false);
      setCategoryToEdit(null);
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteCategory = async (cat) => {
    if (!window.confirm(`Are you sure you want to delete category "${cat.name}"? All associated expenses will also be deleted!`)) return;

    try {
      await apiRequest(`/categories/${cat.id}`, 'DELETE');
      setToast({ message: 'Category deleted successfully', type: 'success' });
      fetchCategories();
    } catch (error) {
      setToast({ message: error.message || 'Failed to delete category', type: 'error' });
    }
  };

  return (
    <div>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Expense Categories</h1>
          <p className="page-subtitle">Organize expenses by default SME tags or create custom business categories.</p>
        </div>
        <button
          onClick={() => {
            setCategoryToEdit(null);
            setIsModalOpen(true);
          }}
          className="btn btn-primary"
        >
          <Plus size={18} /> Create Custom Category
        </button>
      </div>

      {/* Grid of Categories */}
      {loading ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading categories...
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem'
        }}>
          {categories.map((cat) => {
            const count = cat._count?.expenses || 0;
            const total = categoryTotals[cat.id] || 0;

            return (
              <div
                key={cat.id}
                className="card card-hover"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  borderTop: `4px solid ${cat.color || '#0F5132'}`
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div
                        style={{
                          width: '14px',
                          height: '14px',
                          borderRadius: '50%',
                          backgroundColor: cat.color || '#0F5132'
                        }}
                      />
                      <h3 style={{ fontSize: '1.1rem', color: 'var(--primary-900)' }}>{cat.name}</h3>
                    </div>

                    <div style={{ display: 'flex', gap: '0.2rem' }}>
                      <button
                        onClick={() => {
                          setCategoryToEdit(cat);
                          setIsModalOpen(true);
                        }}
                        className="btn btn-secondary btn-sm btn-icon"
                        title="Rename / Change Color"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat)}
                        className="btn btn-danger btn-sm btn-icon"
                        title="Delete Category"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    {count} recorded expense transaction{count === 1 ? '' : 's'}
                  </div>
                </div>

                <div style={{
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'space-between'
                }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    Total Spent
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: 'var(--primary-900)'
                  }}>
                    {formatNaira(total)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Category Modal */}
      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setCategoryToEdit(null);
        }}
        onSave={handleSaveCategory}
        categoryToEdit={categoryToEdit}
      />
    </div>
  );
}
