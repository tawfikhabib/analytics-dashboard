<template>
  <div class="kpi-card">
    <div class="label">{{ label }}</div>
    <div class="value">{{ valueDisplay }}</div>
    <div v-if="suffix" class="suffix">{{ suffix }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
const props = defineProps({
  label: { type: String, required: true },
  value: { type: [Number, String], required: true },
  suffix: { type: String, default: '' },
  currency: { type: Boolean, default: false },
});

const valueDisplay = computed(() =>
  props.currency ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(props.value) : props.value
);
</script>

<style scoped>
.kpi-card { padding: 14px; border: 1px solid #e5e7eb; border-radius: 10px; background: #fff; }
.label { color: #6b7280; font-size: 12px; }
.value { font-size: 22px; font-weight: 700; margin-top: 6px; }
.suffix { color: #10b981; font-size: 12px; margin-top: 2px; }
</style>