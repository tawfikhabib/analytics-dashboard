<template>
  <div class="filters">
    <label>
      Range
      <select v-model="local.range" @change="apply">
        <option value="7d">Last 7 days</option>
        <option value="14d">Last 14 days</option>
        <option value="30d">Last 30 days</option>
      </select>
    </label>

    <label>
      Category
      <select v-model="local.category" @change="apply">
        <option>All</option>
        <option>Skincare</option>
        <option>Makeup</option>
        <option>Hair</option>
        <option>Fragrance</option>
      </select>
    </label>
  </div>
</template>

<script setup>
import { reactive } from 'vue';

const props = defineProps({
  range: { type: String, default: '14d' },
  category: { type: String, default: 'All' },
});
const emits = defineEmits(['update:range', 'update:category']);

const local = reactive({ range: props.range, category: props.category });

function apply() {
  emits('update:range', local.range);
  emits('update:category', local.category);
}
</script>

<style scoped>
.filters { display: flex; gap: 12px; align-items: center; }
label { display: flex; gap: 6px; align-items: center; color: #374151; font-size: 14px; }
select { padding: 6px 8px; border: 1px solid #e5e7eb; border-radius: 6px; }
</style>