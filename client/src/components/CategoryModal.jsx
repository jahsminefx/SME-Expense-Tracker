import React, { useState, useEffect } from 'react';
import { X, Save, Palette } from 'lucide-react';

const PRESET_COLORS = [
  '#0F5132', '#10B981', '#2563EB', '#3B82F6',
  '#7C3AED', '#8B5CF6', '#DB2777', '#EC4899',
  '#DC2626', '#EF4444', '#D97706', '#F59E0B',
  '#059669', '#4F46E5', '#475569', '#1E293B'
];

export default function CategoryModal({ isOpen, onClose, onSave, categoryToEdit }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#0F5132');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (categoryToEdit) {
      setName(categoryToEdit.name || '');
      setColor(categoryToEdit.color || '#0F5132');
    } else {
      setName('');
      setColor('#0F5132');
    }
    setError('');
  }, [categoryToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Category name is required');
      return;
    }

    try {
      setSaving(true);
      setError('');
      await onSave({
        id: categoryToEdit?.id,
        name: name.trim(),
        color
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            {categoryToEdit ? 'Rename Category' : 'Create Custom Category'}
          </h3>
          <button onClick={onClose} className="btn btn-secondary btn-icon" style={{ borderRadius: '50%' }}>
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
              <label className="form-label">Category Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Software Subscriptions, Logistics, Taxes"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Palette size={16} /> Select Tag Color
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '0.5rem', marginTop: '0.5rem' }}>
                {PRESET_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setColor(hex)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: hex,
                      border: color === hex ? '3px solid #000' : '2px solid #FFF',
                      boxShadow: color === hex ? '0 0 0 2px #10B981' : 'var(--shadow-sm)',
                      cursor: 'pointer',
                      transition: 'transform 0.15s ease',
                      transform: color === hex ? 'scale(1.15)' : 'scale(1)'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              <Save size={16} />
              {saving ? 'Saving...' : categoryToEdit ? 'Save Changes' : 'Create Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
