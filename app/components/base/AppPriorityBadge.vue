<script setup lang="ts">
import { priorityLabels, type RequestPriority } from '~/utils/types'

defineProps<{ value: RequestPriority }>()

const icons: Record<RequestPriority, string> = {
  low: '▾',
  normal: '▬',
  high: '▴',
  critical: '▲'
}
</script>

<template>
  <span class="prio-badge" :class="`prio-${value}`">
    <span class="prio-icon" aria-hidden="true">{{ icons[value] }}</span>
    {{ priorityLabels[value] }}
  </span>
</template>

<style scoped>
.prio-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  white-space: nowrap;
}
.prio-icon {
  font-size: 10px;
  line-height: 1;
}
.prio-low { color: var(--text-secondary); }
.prio-low .prio-icon { color: var(--text-muted); }

.prio-normal { color: var(--text-secondary); }
.prio-normal .prio-icon { color: var(--prio-normal); }

.prio-high { color: var(--text-primary); }
.prio-high .prio-icon { color: var(--prio-high); }

.prio-critical { color: var(--text-primary); }
.prio-critical .prio-icon { color: var(--prio-critical); }
</style>