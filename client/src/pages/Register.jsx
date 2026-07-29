import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, UserPlus, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#052C17',
      backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(16, 185, 129, 0.15) 0%, transparent 40%)',
      display: 'flex',
      alignItems: 'center',
      justify: 'center',
      padding: '2rem 1rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '480px',
        margin: 'auto',
        background: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden'
      }}>
        {/* Top Back Link */}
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
            Register SME Account
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.8)', marginTop: '0.2rem' }}>
            Setup your business expense tracker in seconds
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
              <label className="form-label">Business / Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Dangote Logistics Ltd or John Enterprise"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="owner@business.ng"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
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
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{
              backgroundColor: 'var(--primary-50)',
              border: '1px dashed var(--primary-500)',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 1rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.8rem',
              color: 'var(--primary-900)'
            }}>
              <CheckCircle2 size={18} color="var(--primary-800)" />
              <span>Auto-seeds 8 Nigerian SME default categories upon registration (Fuel, Salaries, Transport, Rent, etc.)</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}
            >
              <UserPlus size={18} />
              {loading ? 'Creating Account...' : 'Create SME Account'}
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
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--primary-800)', fontWeight: 700 }}>
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
