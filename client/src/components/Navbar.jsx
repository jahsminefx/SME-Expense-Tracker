import React from 'react';
import { Menu, Plus, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ setMobileOpen, onQuickAddExpense, title }) {
  const { user } = useAuth();
  
  const todayFormatted = new Date().toLocaleDateString('en-NG', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header style={{
      height: '70px',
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justify: 'space-between',
      padding: '0 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 30
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="btn btn-secondary btn-icon"
          style={{ display: window.innerWidth <= 768 ? 'inline-flex' : 'none' }}
          aria-label="Toggle Navigation Menu"
        >
          <Menu size={20} />
        </button>

        <div>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-900)' }}>
            {title || 'Dashboard'}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <Calendar size={13} />
            <span>{todayFormatted}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {onQuickAddExpense && (
          <button
            onClick={onQuickAddExpense}
            className="btn btn-primary"
            style={{ boxShadow: '0 4px 12px rgba(15, 81, 50, 0.2)' }}
          >
            <Plus size={18} />
            <span style={{ display: window.innerWidth <= 540 ? 'none' : 'inline' }}>Add Expense</span>
          </button>
        )}
      </div>
    </header>
  );
}
