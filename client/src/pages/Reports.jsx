import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart as PieIcon, TrendingUp, Calendar, Download, RefreshCw } from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { apiRequest, formatNaira } from '../api';
import Toast from '../components/Toast';

export default function Reports() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const fetchReports = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (startDate) queryParams.append('startDate', startDate);
      if (endDate) queryParams.append('endDate', endDate);

      const res = await apiRequest(`/reports/analytics?${queryParams.toString()}`);
      setAnalytics(res);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setToast({ message: error.message || 'Failed to load report analytics', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [startDate, endDate]);

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '0.65rem 0.9rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ fontWeight: 700, color: 'var(--primary-900)' }}>{data.name}</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
            Amount: <strong>{formatNaira(data.value)}</strong>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Share: {data.percentage}% ({data.count} transaction{data.count === 1 ? '' : 's'})
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '0.65rem 0.9rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ fontWeight: 700, color: 'var(--primary-900)' }}>{label}</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--primary-800)', marginTop: '0.2rem' }}>
            Total Spent: <strong>{formatNaira(payload[0].value)}</strong>
          </div>
        </div>
      );
    }
    return null;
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
          <h1 className="page-title">Business Analytics & Reports</h1>
          <p className="page-subtitle">Visualize expense distribution across categories and analyze monthly spending trends.</p>
        </div>
        <button onClick={() => window.print()} className="btn btn-secondary">
          <Download size={16} /> Print / Export View
        </button>
      </div>

      {/* Date Filter Bar */}
      <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Calendar size={16} /> Select Period:
          </span>
          <input
            type="date"
            className="form-input"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{ width: '150px' }}
          />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>to</span>
          <input
            type="date"
            className="form-input"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={{ width: '150px' }}
          />

          {(startDate || endDate) && (
            <button
              onClick={() => {
                setStartDate('');
                setEndDate('');
              }}
              className="btn btn-secondary btn-sm"
            >
              <RefreshCw size={14} /> Clear Range
            </button>
          )}
        </div>

        <div style={{ fontSize: '1rem', color: 'var(--primary-900)' }}>
          Period Total Spending: <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: 'var(--primary-800)' }}>{formatNaira(analytics?.totalSpending || 0)}</strong>
        </div>
      </div>

      {loading ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          Generating business reports & rendering charts...
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {/* Charts Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '1.5rem' }}>
            {/* Pie Chart: Category Breakdown */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <PieIcon size={20} color="var(--primary-800)" />
                <h3 style={{ fontSize: '1.15rem' }}>Category Breakdown</h3>
              </div>

              {analytics?.categoryBreakdown && analytics.categoryBreakdown.length > 0 ? (
                <div style={{ width: '100%', height: 320 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={analytics.categoryBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {analytics.categoryBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color || '#0F5132'} />
                        ))}
                      </Pie>
                      <RechartsTooltip content={<CustomPieTooltip />} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="empty-state" style={{ padding: '2rem 1rem' }}>
                  <p>No category data available for the selected period.</p>
                </div>
              )}
            </div>

            {/* Bar Chart: Monthly Trends */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <BarChart3 size={20} color="var(--accent-amber)" />
                <h3 style={{ fontSize: '1.15rem' }}>Monthly Spending Trends</h3>
              </div>

              {analytics?.monthlyTrends && analytics.monthlyTrends.length > 0 ? (
                <div style={{ width: '100%', height: 320 }}>
                  <ResponsiveContainer>
                    <BarChart data={analytics.monthlyTrends} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
                      <YAxis
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        tickFormatter={(val) => `₦${(val / 1000).toFixed(0)}k`}
                      />
                      <RechartsTooltip content={<CustomBarTooltip />} />
                      <Bar dataKey="amount" fill="#0F5132" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="empty-state" style={{ padding: '2rem 1rem' }}>
                  <p>No monthly trend data available.</p>
                </div>
              )}
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Spending by Category Table</h3>
            {analytics?.categoryBreakdown && analytics.categoryBreakdown.length > 0 ? (
              <div className="table-responsive">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Category Tag</th>
                      <th>Transactions Count</th>
                      <th>Total Spending (₦)</th>
                      <th>Percentage Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.categoryBreakdown.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <span className="badge badge-category" style={{ backgroundColor: item.color || '#0F5132', fontSize: '0.85rem' }}>
                            {item.name}
                          </span>
                        </td>
                        <td style={{ fontWeight: 600 }}>{item.count}</td>
                        <td style={{ fontWeight: 700, color: 'var(--primary-900)', fontFamily: 'var(--font-heading)' }}>
                          {formatNaira(item.value)}
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ flex: 1, height: '8px', backgroundColor: '#E2E8F0', borderRadius: '4px', overflow: 'hidden' }}>
                              <div
                                style={{
                                  height: '100%',
                                  width: `${item.percentage}%`,
                                  backgroundColor: item.color || '#0F5132'
                                }}
                              />
                            </div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600, width: '45px' }}>{item.percentage}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state" style={{ padding: '1.5rem' }}>
                No category expense details recorded yet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
