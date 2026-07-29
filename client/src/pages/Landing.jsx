import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Wallet,
  Receipt,
  Tags,
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Star,
  Mail,
  Phone,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#0F172A', fontFamily: 'var(--font-body)', minHeight: '100vh' }}>
      
      {/* Top Header / Navigation Bar */}
      <header style={{
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #E2E8F0',
        zIndex: 100
      }}>
        <div style={{
          maxWdith: '1200px',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '1rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => navigate('/')}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #0F5132, #10B981)',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              color: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(15, 81, 50, 0.25)'
            }}>
              <Wallet size={22} />
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: '#052C17', letterSpacing: '-0.02em' }}>
              SpendPilot
            </span>
          </div>

          {/* Quick Nav Links */}
          <nav style={{ display: 'none', mdDisplay: 'flex', gap: '2rem', fontSize: '0.95rem', fontWeight: 600, color: '#475569' }} className="landing-nav-links">
            <button onClick={() => scrollToSection('features')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontWeight: 600 }}>
              Features
            </button>
            <button onClick={() => scrollToSection('how-it-works')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontWeight: 600 }}>
              How It Works
            </button>
            <button onClick={() => scrollToSection('benefits')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontWeight: 600 }}>
              Benefits
            </button>
            <button onClick={() => scrollToSection('testimonials')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontWeight: 600 }}>
              Testimonials
            </button>
          </nav>

          {/* CTA Header Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {user ? (
              <Link to="/dashboard" className="btn btn-primary" style={{ backgroundColor: '#0F5132', borderRadius: '8px' }}>
                Go to Dashboard <ChevronRight size={16} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary" style={{ borderRadius: '8px', fontSize: '0.9rem' }}>
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary" style={{ backgroundColor: '#0F5132', borderRadius: '8px', fontSize: '0.9rem' }}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section style={{
        padding: '4rem 1.5rem 5rem',
        backgroundColor: '#F8FAFC',
        backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.08) 0%, transparent 60%)',
        borderBottom: '1px solid #E2E8F0'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          {/* Left Text */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#D1E7DD',
              color: '#0F5132',
              padding: '0.35rem 0.85rem',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 700,
              marginBottom: '1.25rem'
            }}>
              <ShieldCheck size={16} /> Built for Small & Medium Enterprises in Nigeria
            </div>

            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              color: '#052C17',
              marginBottom: '1.25rem'
            }}>
              Take Control of Your Business Expenses
            </h1>

            <p style={{
              fontSize: '1.1rem',
              color: '#475569',
              lineHeight: 1.6,
              marginBottom: '2rem',
              maxWidth: '540px'
            }}>
              SpendPilot helps Nigerian SMEs record, organize, and monitor operational business expenses in Naira (₦) with simple categories, automated reporting, and real-time insights.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link
                to="/register"
                className="btn btn-primary"
                style={{
                  backgroundColor: '#0F5132',
                  padding: '0.85rem 1.75rem',
                  fontSize: '1rem',
                  borderRadius: '10px',
                  boxShadow: '0 4px 14px rgba(15, 81, 50, 0.25)'
                }}
              >
                Get Started Free <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => scrollToSection('features')}
                className="btn btn-secondary"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '1rem',
                  borderRadius: '10px',
                  borderColor: '#CBD5E1',
                  color: '#334155'
                }}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right SVG Illustration: Laptop showing expense dashboard */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: '540px',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.15)',
              border: '1px solid #E2E8F0',
              overflow: 'hidden',
              padding: '1rem'
            }}>
              {/* Fake Laptop Screen Preview Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.85rem', paddingBottom: '0.5rem', borderBottom: '1px solid #F1F5F9' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                <span style={{ fontSize: '0.75rem', color: '#94A3B8', marginLeft: '0.5rem', fontWeight: 600 }}>spendpilot.ng/dashboard</span>
              </div>

              {/* Graphic UI Content */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {/* Metric Strip */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div style={{ backgroundColor: '#F0FDF4', padding: '0.75rem', borderRadius: '10px', border: '1px solid #D1E7DD' }}>
                    <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Total Expenses (This Month)</span>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: '#0F5132', marginTop: '2px' }}>
                      ₦485,500.00
                    </div>
                  </div>
                  <div style={{ backgroundColor: '#FEF3C7', padding: '0.75rem', borderRadius: '10px', border: '1px solid #FDE68A' }}>
                    <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>Top Category</span>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 800, color: '#B45309', marginTop: '2px' }}>
                      Fuel & Generator ⛽
                    </div>
                  </div>
                </div>

                {/* SVG Mini Chart & List Preview */}
                <div style={{ backgroundColor: '#F8FAFC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.5rem' }}>Monthly Spending Trend</div>
                  {/* SVG Bar Chart */}
                  <svg viewBox="0 0 300 80" style={{ width: '100%', height: '70px' }}>
                    <rect x="15" y="40" width="28" height="35" rx="4" fill="#CBD5E1" />
                    <rect x="65" y="25" width="28" height="50" rx="4" fill="#CBD5E1" />
                    <rect x="115" y="35" width="28" height="40" rx="4" fill="#CBD5E1" />
                    <rect x="165" y="15" width="28" height="60" rx="4" fill="#0F5132" />
                    <rect x="215" y="10" width="28" height="65" rx="4" fill="#10B981" />
                    <rect x="265" y="20" width="28" height="55" rx="4" fill="#0F5132" />
                  </svg>
                </div>

                {/* Sample Expense Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>Generator Fuel Purchase</div>
                      <span style={{ fontSize: '0.75rem', color: '#64748B' }}>Bank Transfer • Today</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#0F5132', fontSize: '0.9rem' }}>₦45,000.00</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>Office Internet Subscription</div>
                      <span style={{ fontSize: '0.75rem', color: '#64748B' }}>POS • Yesterday</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#0F5132', fontSize: '0.9rem' }}>₦28,000.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" style={{ padding: '5rem 1.5rem', backgroundColor: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Core Features
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.25rem', fontWeight: 800, color: '#052C17', marginTop: '0.4rem' }}>
              Everything Your Business Needs to Track Spending
            </h2>
            <p style={{ fontSize: '1rem', color: '#64748B', marginTop: '0.5rem' }}>
              Designed to be minimal, straightforward, and efficient without complicated setups.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.75rem' }}>
            {/* Feature 1 */}
            <div style={{
              backgroundColor: '#F8FAFC',
              padding: '2rem 1.5rem',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }} className="card-hover">
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#D1E7DD',
                color: '#0F5132',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                marginBottom: '1.25rem'
              }}>
                <Receipt size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                Record Expenses
              </h3>
              <p style={{ fontSize: '0.925rem', color: '#64748B', lineHeight: 1.5 }}>
                Quickly add business expenses in Naira (₦) with title, amount, payment method (Bank Transfer, POS, Cash), date, and notes.
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{
              backgroundColor: '#F8FAFC',
              padding: '2rem 1.5rem',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }} className="card-hover">
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#FEF3C7',
                color: '#D97706',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                marginBottom: '1.25rem'
              }}>
                <Tags size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                Organize by Categories
              </h3>
              <p style={{ fontSize: '0.925rem', color: '#64748B', lineHeight: 1.5 }}>
                Group transactions into default SME tags (Transport, Fuel, Rent, Salaries, Marketing) or create custom category tags.
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{
              backgroundColor: '#F8FAFC',
              padding: '2rem 1.5rem',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }} className="card-hover">
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#DBEAFE',
                color: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                marginBottom: '1.25rem'
              }}>
                <BarChart3 size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                View Reports
              </h3>
              <p style={{ fontSize: '0.925rem', color: '#64748B', lineHeight: 1.5 }}>
                Generate clear breakdown pie charts and category percentage summaries to understand where your business money goes.
              </p>
            </div>

            {/* Feature 4 */}
            <div style={{
              backgroundColor: '#F8FAFC',
              padding: '2rem 1.5rem',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }} className="card-hover">
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#F3E8FF',
                color: '#7C3AED',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                marginBottom: '1.25rem'
              }}>
                <TrendingUp size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                Track Monthly Spending
              </h3>
              <p style={{ fontSize: '0.925rem', color: '#64748B', lineHeight: 1.5 }}>
                Monitor month-over-month expenditure trends with clear bar charts to keep your company cash flow healthy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: '5rem 1.5rem', backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Simple Workflow
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.25rem', fontWeight: 800, color: '#052C17', marginTop: '0.4rem' }}>
              How SpendPilot Works in 3 Easy Steps
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', position: 'relative' }}>
            {/* Step 1 */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#0F5132',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1.2rem',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                margin: '0 auto 1.25rem'
              }}>
                1
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                Add Your Expenses
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                Enter expense details like title, amount in Naira (₦), date, and payment method as transactions occur.
              </p>
            </div>

            {/* Step 2 */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#0F5132',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1.2rem',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                margin: '0 auto 1.25rem'
              }}>
                2
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                Categorize Your Spending
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                Assign expenses to default tags like Fuel, Salaries, Rent, Transport, or create your own custom tags.
              </p>
            </div>

            {/* Step 3 */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#0F5132',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1.2rem',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                margin: '0 auto 1.25rem'
              }}>
                3
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>
                View Reports & Insights
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                Access interactive charts and monthly analytics to make smarter business decisions and manage cash flow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section id="benefits" style={{ padding: '5rem 1.5rem', backgroundColor: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Why Choose SpendPilot
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.25rem', fontWeight: 800, color: '#052C17', marginTop: '0.4rem' }}>
              Built to Solve Real SME Financial Challenges
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
              <CheckCircle2 size={24} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>Save Time</h4>
                <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                  No more messy paper notebooks or complicated spreadsheets. Record expenses in seconds.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
              <CheckCircle2 size={24} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>Better Financial Decisions</h4>
                <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                  Get instant visibility into high-spending areas so you can allocate capital where it matters most.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
              <CheckCircle2 size={24} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>Reduce Unnecessary Spending</h4>
                <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                  Identify recurring waste in fuel, logistics, or admin overheads before they impact your profits.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
              <CheckCircle2 size={24} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>Easy-to-Use Interface</h4>
                <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                  Clean, distraction-free dashboard tailored for business owners without an accounting degree.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" style={{ padding: '5rem 1.5rem', backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Testimonials
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.25rem', fontWeight: 800, color: '#052C17', marginTop: '0.4rem' }}>
              Trusted by Small Business Owners Across Nigeria
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Testimonial 1 */}
            <div style={{
              backgroundColor: '#FFFFFF',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem', color: '#F59E0B' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#F59E0B" />
                ))}
              </div>
              <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '1.5rem' }}>
                "SpendPilot transformed how we track generator fuel and logistics costs at our boutique. I can filter expenses by bank transfer or POS in seconds!"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#0F5132', color: '#FFFFFF', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  AO
                </div>
                <div>
                  <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>Adebayo O.</h5>
                  <span style={{ fontSize: '0.8rem', color: '#64748B' }}>Boutique Owner • Ikeja, Lagos</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div style={{
              backgroundColor: '#FFFFFF',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem', color: '#F59E0B' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#F59E0B" />
                ))}
              </div>
              <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '1.5rem' }}>
                "The category breakdown charts helped us spot that we were overspending on staff lunches and unnecessary office supplies. It's clean, simple, and reliable."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#10B981', color: '#FFFFFF', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  CN
                </div>
                <div>
                  <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>Chiamaka N.</h5>
                  <span style={{ fontSize: '0.8rem', color: '#64748B' }}>Supermarket Manager • Wuse, Abuja</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section style={{
        padding: '5rem 1.5rem',
        backgroundColor: '#052C17',
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.2) 0%, transparent 50%)',
        color: '#FFFFFF',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.4rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '1rem' }}>
            Start Tracking Your Business Expenses Today
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '2rem', lineHeight: 1.5 }}>
            Join Nigerian SMEs who manage their expenses, control cash flow, and grow their businesses with SpendPilot.
          </p>
          <Link
            to="/register"
            className="btn btn-primary"
            style={{
              backgroundColor: '#10B981',
              color: '#052C17',
              padding: '0.9rem 2.2rem',
              fontSize: '1.05rem',
              borderRadius: '10px',
              fontWeight: 800,
              boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)'
            }}
          >
            Get Started Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#0F172A', color: '#94A3B8', padding: '4rem 1.5rem 2rem', borderTop: '1px solid #1E293B' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Col 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #10B981, #0F5132)',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                color: '#FFFFFF'
              }}>
                <Wallet size={20} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 800, color: '#FFFFFF' }}>
                SpendPilot
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: '#94A3B8' }}>
              Simple, reliable business expense recording & analytics tailored for Small and Medium Enterprises in Nigeria.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('features')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
                  Features
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('how-it-works')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('benefits')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
                  Benefits
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} color="#10B981" />
                <span>support@spendpilot.ng</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="#10B981" />
                <span>+234 800 SPENDPILOT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          paddingTop: '2rem',
          borderTop: '1px solid #1E293B',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: '#64748B'
        }}>
          &copy; {new Date().getFullYear()} SpendPilot. All rights reserved. Designed for Nigerian SMEs.
        </div>
      </footer>

    </div>
  );
}
