<script setup lang="ts">
import { useRequestStore } from '~/composables/useRequestStore'
import { emptyFilters, filterRequests, type RequestFilters } from '~/utils/filters'
import { dashboardMetrics } from '~/data/mockRequests'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Заявки — WorkFlow' })

const store = useRequestStore()
await store.loadRequests()

const filters = ref<RequestFilters>({ ...emptyFilters })
const page = ref(1)
const perPage = 12

const filteredRequests = computed(() => filterRequests(store.requests.value, filters.value))
const pagedRequests = computed(() => {
  const start = (page.value - 1) * perPage
  return filteredRequests.value.slice(start, start + perPage)
})
const totalPages = computed(() => Math.max(1, Math.ceil(filteredRequests.value.length / perPage)))

watch(filters, () => { page.value = 1 }, { deep: true })

function open(id: string) {
  navigateTo(`/requests/${id}`)
}
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <div>
        <h1 class="page-title">Рабочий день под контролем</h1>
        <p class="page-subtitle">Заявки, которые требуют вашего внимания</p>
      </div>
    </header>

    <!-- Метрики -->
    <section class="metrics" aria-label="Показатели">
      <div v-for="m in dashboardMetrics" :key="m.key" class="metric">
        <span class="metric-title">{{ m.label }}</span>
        <span class="metric-count">{{ m.count }}</span>
        <span class="metric-hint">{{ m.hint }}</span>
      </div>
    </section>

    <!-- Заголовок секции + создание -->
    <div class="section-head">
      <h2 class="section-title">Заявки</h2>
      <AppButton variant="primary" size="md" @click="open('r1042')">Создать заявку</AppButton>
    </div>

    <RequestFilters v-model="filters" />

    <AppErrorState v-if="store.state.value === 'error'" @retry="store.reload()" />
    <AppLoader v-else-if="store.loading.value" label="Загружаем заявки…" />

    <template v-else-if="pagedRequests.length">
      <RequestTable :requests="pagedRequests" @open="open" />

      <!-- Пагинация -->
      <div class="pagination">
        <span class="pagination-info">Показано {{ (page - 1) * perPage + 1 }}–{{ Math.min(page * perPage, filteredRequests.length) }} из {{ filteredRequests.length }}</span>
        <div class="pagination-btns">
          <AppButton variant="secondary" size="sm" :disabled="page <= 1" @click="page--">Назад</AppButton>
          <button v-for="p in totalPages" :key="p" class="page-num" :class="{ active: p === page }" @click="page = p">{{ p }}</button>
          <AppButton variant="secondary" size="sm" :disabled="page >= totalPages" @click="page++">Далее</AppButton>
        </div>
      </div>
    </template>

    <AppEmptyState
      v-else
      title="Заявок пока нет"
      description="Обращения появятся здесь после создания."
    >
      <AppButton variant="primary" size="md" @click="open('r1042')">Создать заявку</AppButton>
    </AppEmptyState>
  </div>
</template>

<style scoped>
.page-head {
  margin-bottom: var(--space-5);
}
.page-title {
  font-size: 28px;
  color: var(--text-white);
}
.page-subtitle {
  color: var(--text-secondary);
  font-size: 14px;
  margin-top: 2px;
}
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}
.metric {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.metric-title {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}
.metric-count {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-white);
  line-height: 1;
}
.metric-hint {
  font-size: 12px;
  color: var(--text-muted);
}
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
  flex-wrap: wrap;
}
.section-title {
  font-size: 22px;
  color: var(--text-white);
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-4);
  flex-wrap: wrap;
}
.pagination-info {
  font-size: 13px;
  color: var(--text-muted);
}
.pagination-btns {
  display: flex;
  align-items: center;
  gap: 6px;
}
.page-num {
  min-width: 34px;
  height: 34px;
  padding: 0 6px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
}
.page-num:hover { background: var(--surface-alt); color: var(--text-white); }
.page-num.active {
  background: var(--primary);
  color: var(--text-white);
  border-color: var(--primary);
}
</style>