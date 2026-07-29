import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ExpenseModal from './components/ExpenseModal';
import Toast from './components/Toast';
import { apiRequest } from './api';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Categories from './pages/Categories';
import Reports from './pages/Reports';
import Profile from './pages/Profile';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8FAFC' }}>
        <div style={{ textAlign: 'center', color: '#64748B' }}>
          <div style={{
            width: '44px',
            height: '44px',
            border: '4px solid #E2E8F0',
            borderTopColor: '#0F5132',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }} />
          Authenticating SpendPilot...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalExpenseModalOpen, setGlobalExpenseModalOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const location = useLocation();

  const getPageTitle = (path) => {
    switch (path) {
      case '/dashboard': return 'Dashboard Overview';
      case '/expenses': return 'Expense Records';
      case '/categories': return 'Expense Categories';
      case '/reports': return 'Analytics & Reports';
      case '/profile': return 'User Profile';
      default: return 'SpendPilot';
    }
  };

  const handleOpenGlobalModal = async () => {
    try {
      const res = await apiRequest('/categories');
      setCategories(res.categories || []);
      setGlobalExpenseModalOpen(true);
    } catch (err) {
      setToast({ message: 'Failed to fetch categories', type: 'error' });
    }
  };

  const handleSaveGlobalExpense = async (expenseData) => {
    try {
      await apiRequest('/expenses', 'POST', expenseData);
      setToast({ message: 'Expense recorded successfully', type: 'success' });
      setGlobalExpenseModalOpen(false);
      window.dispatchEvent(new Event('expenseUpdated'));
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="main-content">
        <Navbar
          setMobileOpen={setMobileOpen}
          onQuickAddExpense={handleOpenGlobalModal}
          title={getPageTitle(location.pathname)}
        />

        <main className="page-container">
          <Routes>
            <Route
              path="/dashboard"
              element={<Dashboard onTriggerAddExpense={handleOpenGlobalModal} />}
            />
            <Route
              path="/expenses"
              element={
                <Expenses
                  isModalOpen={globalExpenseModalOpen}
                  setIsModalOpen={setGlobalExpenseModalOpen}
                />
              }
            />
            <Route path="/categories" element={<Categories />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      <ExpenseModal
        isOpen={globalExpenseModalOpen && location.pathname !== '/expenses'}
        onClose={() => setGlobalExpenseModalOpen(false)}
        onSave={handleSaveGlobalExpense}
        expenseToEdit={null}
        categories={categories}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
