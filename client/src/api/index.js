const API_BASE = '/api';

export const getAuthToken = () => localStorage.getItem('spendpilot_token');

export async function apiRequest(endpoint, method = 'GET', body = null) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.error || 'An error occurred while processing your request';
    throw new Error(errorMsg);
  }

  return data;
}

// Formatting Utility for Nigerian Naira (₦)
export function formatNaira(amount) {
  const val = Number(amount) || 0;
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(val).replace('NGN', '₦');
}
