import { subDays, format } from 'date-fns';

const today = new Date();

const lastNDays = (n) =>
  Array.from({ length: n })
    .map((_, i) => subDays(today, n - 1 - i))
    .map((d) => ({ label: format(d, 'MMM d'), value: Math.floor(2000 + Math.random() * 5000) }));

export const mockDashboard = (filters = {}) => {
  const days = filters.range === '7d' ? 7 : filters.range === '30d' ? 30 : 14;

  const categories = ['Skincare', 'Makeup', 'Hair', 'Fragrance'];
  const salesByCategory = categories.map((c) => ({
    label: c,
    value: Math.floor(10000 + Math.random() * 40000),
  }));

  const recentTransactions = Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    date: format(subDays(today, i), 'yyyy-MM-dd'),
    customer: ['Aisha', 'Rahim', 'Tanvir', 'Nadia', 'Farhan'][i % 5],
    amount: parseFloat((100 + Math.random() * 900).toFixed(2)),
    status: ['Paid', 'Pending', 'Refunded'][i % 3],
  }));

  const series = lastNDays(days);

  const revenue = series.reduce((sum, p) => sum + p.value, 0);
  const orders = Math.floor(revenue / 150);
  const activeUsers = Math.floor(500 + Math.random() * 1500);

  return {
    kpis: {
      revenue,
      orders,
      activeUsers,
      conversion: parseFloat((2 + Math.random() * 3).toFixed(2)), // %
    },
    charts: {
      revenueOverTime: series,              // [{label, value}]
      salesByCategory,                      // [{label, value}]
    },
    table: {
      recentTransactions,                   // [{id, date, customer, amount, status}]
    },
  };
};