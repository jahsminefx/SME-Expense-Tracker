import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, LogIn, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter your email and password');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmail('demo@sme.ng');
    setPassword('password123');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#052C17',
      backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.15) 0%, transparent 40%)',
      display: 'flex',
      alignItems: 'center',
      justify: 'center',
      padding: '2rem 1rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        margin: 'auto',
        background: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden'
      }}>
        {/* Top Navigation Back Link */}
        <div style={{
          padding: '0.75rem 1.25rem',
          backgroundColor: '#031E10',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between'
        }}>
          <Link to="/" style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.8)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 700 }}>SpendPilot</span>
        </div>

        {/* Header Banner */}
        <div style={{
          backgroundColor: 'var(--primary-800)',
          color: '#FFFFFF',
          padding: '2rem 1.75rem',
          textAlign: 'center'
        }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #10B981, #052C17)',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            margin: '0 auto 0.85rem',
            color: '#FFFFFF',
            boxShadow: '0 4px 16px rgba(16, 185, 129, 0.4)'
          }}>
            <Wallet size={28} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.65rem', color: '#FFFFFF' }}>
            Welcome Back
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.8)', marginTop: '0.2rem' }}>
            Log in to manage your business expenses & reports
          </p>
        </div>

        {/* Form Body */}
        <div style={{ padding: '1.75rem 1.75rem 2rem' }}>
          {error && (
            <div style={{
              backgroundColor: 'var(--accent-red-light)',
              color: 'var(--accent-red)',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              marginBottom: '1.25rem',
              fontWeight: 500
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="name@business.ng"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', marginBottom: '1rem' }}
            >
              <LogIn size={18} />
              {loading ? 'Logging in...' : 'Sign In'}
            </button>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', color: 'var(--text-muted)' }}
            >
              Fill Demo Credentials
            </button>
          </form>

          <div style={{
            borderTop: '1px solid var(--border-color)',
            marginTop: '1.5rem',
            paddingTop: '1.25rem',
            textAlign: 'center',
            fontSize: '0.9rem',
            color: 'var(--text-muted)'
          }}>
            Don't have an SME account yet?{' '}
            <Link to="/register" style={{ color: 'var(--primary-800)', fontWeight: 700 }}>
              Register Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
