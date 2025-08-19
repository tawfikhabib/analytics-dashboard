<template>
  <div class="chart-card">
    <h3 class="title">{{ title }}</h3>
    <Line :data="chartData" :options="options" />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Line } from 'vue-chartjs';
import {
  Chart as ChartJS,
  LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler,
} from 'chart.js';

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler);

const props = defineProps({
  title: { type: String, default: 'Revenue over time' },
  series: { type: Array, required: true }, // [{label, value}]
});

const labels = computed(() => props.series.map(p => p.label));
const values = computed(() => props.series.map(p => p.value));

const chartData = computed(() => ({
  labels: labels.value,
  datasets: [{
    label: 'Revenue',
    data: values.value,
    fill: true,
    borderColor: '#6366f1',
    backgroundColor: 'rgba(99,102,241,0.1)',
    tension: 0.35,
  }],
}));

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: { y: { ticks: { callback: (v) => `৳${v}` } } },
};
</script>

<style scoped>
.chart-card { padding: 14px; border: 1px solid #e5e7eb; border-radius: 10px; background: #fff; height: 320px; }
.title { margin-bottom: 8px; font-weight: 600; }
</style>