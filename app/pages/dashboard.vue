<script setup lang="ts">
const { nav: $nav } = useNav()
import { useRequestStore } from '~/composables/useRequestStore'
import { dashboardMetrics } from '~/data/mockRequests'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Обзор — WorkFlow' })

const store = useRequestStore()
await store.loadRequests()

const recent = computed(() => [...store.requests.value].slice(0, 6))
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <h1 class="page-title">Обзор</h1>
      <p class="page-subtitle">Обзор работы поддержки</p>
    </header>

    <AppErrorState v-if="store.state.value === 'error'" @retry="store.reload()" />
    <AppLoader v-else-if="store.loading.value" label="Загружаем …" />

    <template v-else>
      <section class="metrics" aria-label="Показатели">
        <div v-for="m in dashboardMetrics" :key="m.key" class="metric">
          <span class="metric-title">{{ m.label }}</span>
          <span class="metric-count">{{ m.count }}</span>
          <span class="metric-hint">{{ m.hint }}</span>
        </div>
      </section>

      <div class="section-head">
        <h2 class="section-title">Последние заявки</h2>
        <AppButton variant="secondary" size="sm" @click="$nav('/requests')">Все заявки</AppButton>
      </div>

      <RequestTable :requests="recent" @open="(id) => navigateTo(`/requests/${id}`)" />
    </template>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: var(--space-5); }
.page-title { font-size: 28px; color: var(--text-white); }
.page-subtitle { color: var(--text-secondary); font-size: 14px; margin-top: 2px; }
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
.metric-title { font-size: 12px; font-weight: 500; color: var(--text-secondary); }
.metric-count { font-size: 32px; font-weight: 700; color: var(--text-white); line-height: 1; }
.metric-hint { font-size: 12px; color: var(--text-muted); }
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}
.section-title { font-size: 22px; color: var(--text-white); }
</style>