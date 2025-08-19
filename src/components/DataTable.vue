<template>
  <div class="table-card">
    <h3 class="title">{{ title }}</h3>
    <table>
      <thead>
        <tr>
          <th>Date</th><th>Customer</th><th>Amount</th><th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.id">
          <td>{{ row.date }}</td>
          <td>{{ row.customer }}</td>
          <td>৳{{ row.amount }}</td>
          <td><span :class="['pill', row.status.toLowerCase()]">{{ row.status }}</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, default: 'Recent transactions' },
  rows: { type: Array, required: true },
});
</script>

<style scoped>
.table-card { padding: 14px; border: 1px solid #e5e7eb; border-radius: 10px; background: #fff; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #f3f4f6; font-size: 14px; }
.pill { padding: 2px 8px; border-radius: 999px; font-size: 12px; }
.paid { background: #ecfdf5; color: #065f46; }
.pending { background: #fffbeb; color: #92400e; }
.refunded { background: #fef2f2; color: #991b1b; }
.title { margin-bottom: 8px; font-weight: 600; }
</style>