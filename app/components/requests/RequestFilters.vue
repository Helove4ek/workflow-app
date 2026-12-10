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
  <div class="filters" role="search" aria-label="Фильтры заявок">
    <div class="field">
      <label class="label" for="search-all">Поиск</label>
      <input id="search-all" v-model="filters.search" type="search" class="input" placeholder="Номер или название заявки" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-status" v-model="filters.status" label="Статус" :options="statusOptions" placeholder="Все статусы" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-priority" v-model="filters.priority" label="Приоритет" :options="priorityOptions" placeholder="Все приоритеты" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-assignment" v-model="filters.assignment" label="Назначение" :options="assignmentOptions" placeholder="Все заявки" />
    </div>
    <div class="field">
      <AppFilterSelect id="f-sort" v-model="filters.sort" label="Сортировка" :options="sortOptions" placeholder="Сначала новые" />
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
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 14px;
  transition: border-color 0.15s ease;
}
.input::placeholder { color: var(--text-muted); }
.input:hover { border-color: var(--accent-purple); }
.input:focus { border-color: var(--accent-purple); outline: 1px solid var(--accent-purple); }


@media (min-width: 640px) {
  .filters { grid-template-columns: 2fr 1fr 1fr; }
}
@media (min-width: 1100px) {
  .filters { grid-template-columns: 2.2fr 1fr 1fr 1fr 1.2fr; }
}
</style>