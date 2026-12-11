<script setup lang="ts">
const { nav: $nav } = useNav()
import { useRequestStore } from '~/composables/useRequestStore'
import { statusLabels, priorityLabels, type RequestStatus, type RequestPriority } from '~/utils/types'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Карточка заявки — WorkFlow' })

const route = useRoute()
const store = useRequestStore()
await store.loadRequests()

const request = computed(() => store.getById(String(route.params.id)))
const notFound = computed(() => store.requests.value.length > 0 && !request.value)

const assignModalOpen = ref(false)
const selectedAssignee = ref('none')

const assigneeOptions = [
  { value: 'none', label: 'Не назначен' },
  { value: 'tolya', label: 'Толя Крылов' },
  { value: 'oleg', label: 'Олег Сорокин' }
]

const statusOptions = (Object.keys(statusLabels) as RequestStatus[]).map((k) => ({ value: k, label: statusLabels[k] }))
const priorityOptions = (Object.keys(priorityLabels) as RequestPriority[]).map((k) => ({ value: k, label: priorityLabels[k] }))

function openAssign() {
  if (!request.value) return
  selectedAssignee.value = request.value.assignee
  assignModalOpen.value = true
}

function assigneeNameFor(value: string): string {
  return assigneeOptions.find((o) => o.value === value)?.label ?? 'Не назначен'
}

function saveAssign() {
  if (!request.value) return
  const opt = assigneeOptions.find((o) => o.value === selectedAssignee.value)
  request.value.assignee = selectedAssignee.value as 'none' | 'tolya' | 'oleg'
  request.value.assigneeName = opt?.label ?? 'Не назначен'
  assignModalOpen.value = false
}
</script>

<template>
  <div class="page container">
    <AppErrorState v-if="store.state.value === 'error'" @retry="store.reload()" />
    <AppLoader v-else-if="store.loading.value" label="Загружаем заявку…" />

    <template v-else-if="request">
      <NuxtLink to="/requests" class="back-link">← К списку заявок</NuxtLink>

      <header class="detail-head">
        <h1 class="detail-title">{{ request.title }}</h1>
        <div class="detail-meta">{{ request.number }} · Создана {{ request.createdAt }}</div>
        <div class="detail-badges">
          <AppStatusBadge :value="request.status" />
          <AppPriorityBadge :value="request.priority" />
        </div>
      </header>

      <div class="detail-grid">
        <!-- Левая колонка -->
        <div class="detail-main">
          <section class="panel">
            <h2 class="panel-title">Описание проблемы</h2>
            <p class="panel-text">{{ request.description }}</p>
          </section>

          <section class="panel">
            <h2 class="panel-title">Комментарии · {{ request.commentsCount }}</h2>
            <RequestComments :comments="request.comments" />
          </section>

          <section class="panel">
            <h2 class="panel-title">История заявки</h2>
            <RequestTimeline :timeline="request.timeline" />
          </section>
        </div>

        <!-- Правая панель параметров -->
        <aside class="detail-side">
          <section class="panel side-panel">
            <h2 class="panel-title">Параметры</h2>
            <dl class="params">
              <div class="param">
                <dt>Клиент</dt>
                <dd>{{ request.client }}</dd>
              </div>
              <div class="param">
                <dt>Категория</dt>
                <dd>{{ request.category }}</dd>
              </div>
              <div class="param">
                <dt>Исполнитель</dt>
                <dd class="param-value">
                  <select v-model="request.assignee" class="param-select" @change="assigneeName = (assigneeNameFor(request.assignee))">
                    <option v-for="o in assigneeOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
                  </select>
                </dd>
              </div>
              <div class="param">
                <dt>Приоритет</dt>
                <dd class="param-value">
                  <select v-model="request.priority" class="param-select">
                    <option v-for="s in priorityOptions" :key="s.value" :value="s.value">{{ s.label }}</option>
                  </select>
                </dd>
              </div>
              <div class="param">
                <dt>Срок решения</dt>
                <dd>{{ request.dueLabel }}</dd>
              </div>
            </dl>
            <AppButton variant="primary" size="md" block class="assign-btn" @click="openAssign">
              Назначить исполнителя
            </AppButton>
          </section>
        </aside>
      </div>

      <!-- Модалка назначения -->
      <AppModal v-model:open="assignModalOpen" title="Назначить исполнителя">
        <div class="form-group">
          <label class="field-label" for="assignee-select">Исполнитель</label>
          <select id="assignee-select" v-model="selectedAssignee" class="form-select">
            <option v-for="o in assigneeOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
          </select>
        </div>
        <template #footer>
          <AppButton variant="ghost" size="md" @click="assignModalOpen = false">Отмена</AppButton>
          <AppButton variant="primary" size="md" @click="saveAssign">Сохранить</AppButton>
        </template>
      </AppModal>
    </template>

    <div v-else-if="notFound" class="notfound">
      <AppEmptyState title="Заявка не найдена" description="Проверьте адрес или вернитесь к заявкам." icon="404">
        <AppButton variant="secondary" size="sm" @click="$nav('/requests')">К списку заявок</AppButton>
      </AppEmptyState>
    </div>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: var(--space-3);
  font-size: 14px;
  color: var(--text-secondary);
}
.back-link:hover { color: var(--text-white); }
.detail-head {
  margin-bottom: var(--space-5);
}
.detail-title {
  font-size: 28px;
  color: var(--text-white);
}
.detail-meta {
  margin-top: 4px;
  font-size: 14px;
  color: var(--text-secondary);
}
.detail-badges {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-3);
}
.detail-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  align-items: start;
}
.detail-main {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}
.panel-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-white);
  margin-bottom: var(--space-4);
}
.panel-text {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.6;
  max-width: 640px;
}
.detail-side {
  display: flex;
  flex-direction: column;
}
.side-panel { align-self: flex-start; width: 100%; }
.params {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.param {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
}
.param:last-child { border-bottom: none; }
.param dt { color: var(--text-secondary); font-size: 12px; }
.param dd { margin: 0; }
.param-select {
  padding: 7px 10px;
  background: var(--surface-alt);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-weight: 500;
  font-size: 13px;
  cursor: pointer;
  min-width: 130px;
}
.param-select:hover { border-color: var(--border-hover); }
.param-select:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.assign-btn { margin-top: var(--space-4); }
.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.field-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}
.form-select {
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
}
.form-select:focus { border-color: var(--accent-purple); outline: 1px solid var(--accent-purple); }

@media (min-width: 768px) {
  .detail-grid { grid-template-columns: 1fr; }
}
@media (min-width: 1100px) {
  .detail-grid { grid-template-columns: 1fr 340px; }
  .detail-side { position: sticky; top: calc(var(--header-h) + 16px); }
}
</style>