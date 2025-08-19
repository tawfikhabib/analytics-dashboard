<template>
  <div class="container">
    <header class="header">
      <h1>Analytics Dashboard</h1>
      <Filters
        :range="store.filters.range"
        :category="store.filters.category"
        @update:range="store.setRange"
        @update:category="store.setCategory"
      />
    </header>

    <section v-if="store.error" class="error">{{ store.error }}</section>

    <section v-if="store.loading" class="loading">Loading...</section>

    <section v-else class="grid kpis">
      <KpiCard label="Revenue" :value="store.kpis.revenue" :currency="true" />
      <KpiCard label="Orders" :value="store.kpis.orders" />
      <KpiCard label="Active Users" :value="store.kpis.activeUsers" />
      <KpiCard label="Conversion" :value="store.kpis.conversion + '%'" />
    </section>

    <section class="grid charts">
      <LineChart title="Revenue over time" :series="store.charts.revenueOverTime" />
      <BarChart title="Sales by category" :items="store.charts.salesByCategory" />
    </section>

    <section class="table">
      <DataTable title="Recent transactions" :rows="store.table.recentTransactions" />
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useDashboardStore } from '../stores/dashboard';
import Filters from '../components/Filters.vue';
import KpiCard from '../components/KpiCard.vue';
import LineChart from '../components/LineChart.vue';
import BarChart from '../components/BarChart.vue';
import DataTable from '../components/DataTable.vue';

const store = useDashboardStore();
onMounted(() => store.load());
</script>

<style scoped>
.container { max-width: 1100px; margin: 24px auto; padding: 0 16px; }
.header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
h1 { font-size: 20px; font-weight: 700; }
.grid.kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 12px; }
.grid.charts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.table { margin-bottom: 24px; }
.loading, .error { padding: 12px; border-radius: 8px; }
.loading { background: #f3f4f6; }
.error { background: #fef2f2; color: #991b1b; }
@media (max-width: 900px) {
  .grid.kpis { grid-template-columns: repeat(2, 1fr); }
  .grid.charts { grid-template-columns: 1fr; }
}
</style>