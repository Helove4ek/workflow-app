<script setup lang="ts">
import type { RequestFilters } from '~/utils/filters'
import { statusOptionList, priorityOptionList } from '~/utils/filters'
import { assignmentLabels, clientLabels, sortLabels } from '~/utils/types'

const filters = defineModel<RequestFilters>({ required: true })

const assignmentOptions = Object.entries(assignmentLabels).map(([value, label]) => ({ value, label }))
const clientOptions = Object.entries(clientLabels).map(([value, label]) => ({ value, label }))
const sortOptions = Object.entries(sortLabels).map(([value, label]) => ({ value, label }))
const statusOptions = statusOptionList
const priorityOptions = priorityOptionList
</script>

<template>
  <div class="filters" role="search" aria-label="Ð¤Ð¸Ð»ÑŒÑ‚Ñ€Ñ‹ Ð·Ð°ÑÐ²Ð¾Ðº">
    <div class="field">
      <label class="label" for="search-all">ÐŸÐ¾Ð¸ÑÐº</label>
      <input id="search-all" v-model="filters.search" type="search" class="input" placeholder="ÐÐ¾Ð¼ÐµÑ€ Ð¸Ð»Ð¸ Ð½Ð°Ð·Ð²Ð°Ð½Ð¸Ðµ Ð·Ð°ÑÐ²ÐºÐ¸" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-status" v-model="filters.status" label="Ð¡Ñ‚Ð°Ñ‚ÑƒÑ" :options="statusOptions" placeholder="Ð’ÑÐµ ÑÑ‚Ð°Ñ‚ÑƒÑÑ‹" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-priority" v-model="filters.priority" label="ÐŸÑ€Ð¸Ð¾Ñ€Ð¸Ñ‚ÐµÑ‚" :options="priorityOptions" placeholder="Ð’ÑÐµ Ð¿Ñ€Ð¸Ð¾Ñ€Ð¸Ñ‚ÐµÑ‚Ñ‹" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-assignment" v-model="filters.assignment" label="ÐÐ°Ð·Ð½Ð°Ñ‡ÐµÐ½Ð¸Ðµ" :options="assignmentOptions" placeholder="Ð’ÑÐµ Ð·Ð°ÑÐ²ÐºÐ¸" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-sort" v-model="filters.sort" label="Ð¡Ð¾Ñ€Ñ‚Ð¸Ñ€Ð¾Ð²ÐºÐ°" :options="sortOptions" placeholder="Ð¡Ð½Ð°Ñ‡Ð°Ð»Ð° Ð½Ð¾Ð²Ñ‹Ðµ" />
    </div>
  </div>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  align-items: end;
  margin-bottom: var(--space-4);
}
.field { min-width: 0; }
.label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 5px;
}
.input {
  width: 100%;
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
  transition: border-color 0.15s ease;
}
.input::placeholder { color: var(--text-muted); }
.input:hover { border-color: var(--border-focus); }
.input:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }


@media (min-width: 640px) {
  .filters { grid-template-columns: 2fr 1fr 1fr; }
}
@media (min-width: 1100px) {
  .filters { grid-template-columns: 2.2fr 1fr 1fr 1fr 1.2fr; }
}
</style>
