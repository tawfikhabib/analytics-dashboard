<template>
  <div class="chart-card">
    <h3 class="title">{{ title }}</h3>
    <Bar :data="chartData" :options="options" />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const props = defineProps({
  title: { type: String, default: 'Sales by category' },
  items: { type: Array, required: true }, // [{label, value}]
});

const chartData = computed(() => ({
  labels: props.items.map(i => i.label),
  datasets: [{
    label: 'Sales',
    data: props.items.map(i => i.value),
    backgroundColor: ['#F59E0B', '#10B981', '#3B82F6', '#EF4444'],
  }],
}));

const options = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } };
</script>

<style scoped>
.chart-card { padding: 14px; border: 1px solid #e5e7eb; border-radius: 10px; background: #fff; height: 320px; }
.title { margin-bottom: 8px; font-weight: 600; }
</style>