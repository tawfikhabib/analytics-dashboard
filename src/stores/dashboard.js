import { defineStore } from 'pinia';
import { fetchDashboard } from '../services/api';

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    loading: false,
    error: null,
    filters: { range: '14d', category: 'All' },
    kpis: { revenue: 0, orders: 0, activeUsers: 0, conversion: 0 },
    charts: { revenueOverTime: [], salesByCategory: [] },
    table: { recentTransactions: [] },
  }),
  actions: {
    async load() {
      this.loading = true;
      this.error = null;
      try {
        const data = await fetchDashboard(this.filters);
        this.kpis = data.kpis;
        this.charts = data.charts;
        this.table = data.table;
      } catch (e) {
        this.error = 'Failed to load dashboard';
      } finally {
        this.loading = false;
      }
    },
    setRange(range) {
      this.filters.range = range;
      this.load();
    },
    setCategory(category) {
      this.filters.category = category;
      this.load();
    },
  },
});
