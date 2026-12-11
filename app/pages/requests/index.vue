<script setup lang="ts">
import { useRequestStore } from '~/composables/useRequestStore'
import { emptyFilters, filterRequests, type RequestFilters } from '~/utils/filters'
import type { TicketRequest, RequestPriority } from '~/utils/types'
import { priorityOptionList } from '~/utils/filters'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Заявки — WorkFlow' })

const store = useRequestStore()
await store.loadRequests()

const filters = ref<RequestFilters>({ ...emptyFilters })
const page = ref(1)
const perPage = 12
const stateMode = ref<'list' | 'loading' | 'empty' | 'error'>('list')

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

// --- Создание заявки ---
const createOpen = ref(false)
const createForm = ref({
  title: '',
  client: '',
  category: 'Доступ и учётные записи',
  description: '',
  priority: 'normal' as TicketRequest['priority']
})

function openCreate() {
  createForm.value = { title: '', client: '', category: 'Доступ и учётные записи', description: '', priority: 'normal' }
  createOpen.value = true
}

function saveCreate() {
  if (!createForm.value.title.trim()) return
  const req = store.createRequest(createForm.value)
  createOpen.value = false
  navigateTo(`/requests/${req.id}`)
}
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <h1 class="page-title">Заявки</h1>
      <p class="page-subtitle">Все обращения в одном месте</p>
    </header>

    <!-- Кнопка создания -->
    <div class="create-row">
      <AppButton variant="primary" size="md" @click="openCreate">Создать заявку</AppButton>
    </div>

    <RequestFilters v-model="filters" />

    <!-- Переключатель состояний (для проверки) -->
    <div class="state-switcher" role="group" aria-label="Состояния списка">
      <span class="state-label">Состояние:</span>
      <button v-for="m in (['list','loading','empty','error'] as const)" :key="m"
        class="state-btn" :class="{ active: stateMode === m }" @click="stateMode = m">
        {{ { list: 'Список', loading: 'Загрузка', empty: 'Пусто', error: 'Ошибка' }[m] }}
      </button>
    </div>

    <!-- Состояние: загрузка -->
    <div v-if="stateMode === 'loading'" class="state-list">
      <div v-for="i in 6" :key="i" class="skeleton-row" aria-hidden="true">
        <span class="sk sk-num"></span>
        <span class="sk sk-title"></span>
        <span class="sk sk-client"></span>
        <span class="sk sk-badge"></span>
      </div>
    </div>

    <!-- Состояние: пусто -->
    <template v-else-if="stateMode === 'empty'">
      <AppEmptyState
        title="Заявок пока нет"
        description="Обращения появятся здесь после создания."
        icon="▣"
      >
        <AppButton variant="primary" size="md" @click="openCreate">Создать заявку</AppButton>
      </AppEmptyState>
    </template>

    <!-- Состояние: ошибка -->
    <template v-else-if="stateMode === 'error'">
      <AppErrorState
        title="Не удалось загрузить заявки"
        message="Сервис временно недоступен. Попробуйте ещё раз."
        @retry="stateMode = 'list'"
      />
    </template>

    <!-- Список -->
    <template v-else>
      <AppErrorState v-if="store.state.value === 'error'" @retry="store.reload()" />
      <AppLoader v-else-if="store.loading.value" label="Загружаем заявки…" />
      <template v-else-if="pagedRequests.length">
        <RequestTable :requests="pagedRequests" @open="open" />
        <div class="pagination">
          <span class="pagination-info">Показано {{ (page - 1) * perPage + 1 }}–{{ Math.min(page * perPage, filteredRequests.length) }} из {{ filteredRequests.length }}</span>
          <div class="pagination-btns">
            <AppButton variant="secondary" size="sm" :disabled="page <= 1" @click="page--">Назад</AppButton>
            <button v-for="p in totalPages" :key="p" class="page-num" :class="{ active: p === page }" @click="page = p">{{ p }}</button>
            <AppButton variant="secondary" size="sm" :disabled="page >= totalPages" @click="page++">Далее</AppButton>
          </div>
        </div>
      </template>
      <AppEmptyState v-else title="Заявок пока нет" description="Обращения появятся здесь после создания.">
        <AppButton variant="primary" size="md" @click="openCreate">Создать заявку</AppButton>
      </AppEmptyState>
    </template>

    <!-- Модалка создания заявки -->
    <AppModal v-model:open="createOpen" title="Создать заявку">
      <div class="create-form">
        <div class="c-field">
          <label class="c-label" for="c-title">Название заявки</label>
          <input id="c-title" v-model="createForm.title" type="text" class="c-input" placeholder="Краткое описание проблемы" />
        </div>
        <div class="c-grid">
          <div class="c-field">
            <label class="c-label" for="c-client">Клиент</label>
            <input id="c-client" v-model="createForm.client" type="text" class="c-input" placeholder="ООО «Компания»" />
          </div>
          <div class="c-field">
            <label class="c-label" for="c-priority">Приоритет</label>
            <select id="c-priority" v-model="createForm.priority" class="c-input">
              <option v-for="o in priorityOptionList.filter(p => p.value !== 'all')" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
          </div>
        </div>
        <div class="c-field">
          <label class="c-label" for="c-category">Категория</label>
          <input id="c-category" v-model="createForm.category" type="text" class="c-input" placeholder="Доступ и учётные записи" />
        </div>
        <div class="c-field">
          <label class="c-label" for="c-desc">Описание</label>
          <textarea id="c-desc" v-model="createForm.description" rows="3" class="c-input c-textarea" placeholder="Опишите проблему подробнее"></textarea>
        </div>
      </div>
      <template #footer>
        <AppButton variant="ghost" size="md" @click="createOpen = false">Отмена</AppButton>
        <AppButton variant="primary" size="md" :disabled="!createForm.title.trim()" @click="saveCreate">Создать</AppButton>
      </template>
    </AppModal>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: var(--space-5); }
.page-title { font-size: 28px; color: var(--text-white); }
.page-subtitle { color: var(--text-secondary); font-size: 14px; margin-top: 2px; }
.create-row { margin-bottom: var(--space-4); }
.state-switcher {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: var(--space-4);
}
.state-label { font-size: 13px; color: var(--text-secondary); }
.state-btn {
  padding: 5px 12px;
  font-size: 12px;
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  background: var(--surface);
  color: var(--text-secondary);
  cursor: pointer;
}
.state-btn:hover { border-color: var(--border-hover); color: var(--text-white); }
.state-btn.active { background: var(--primary); border-color: var(--primary); color: var(--text-white); }

.state-list { display: flex; flex-direction: column; gap: 0; border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
.skeleton-row {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
}
.skeleton-row:last-child { border-bottom: none; }
.sk { display: block; height: 12px; border-radius: 3px; background: var(--surface-alt); }
.sk-num { width: 44px; }
.sk-title { width: 38%; }
.sk-client { width: 18%; }
.sk-badge { width: 70px; border-radius: 999px; }

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-4);
  flex-wrap: wrap;
}
.pagination-info { font-size: 13px; color: var(--text-muted); }
.pagination-btns { display: flex; align-items: center; gap: 6px; }
.page-num {
  min-width: 34px; height: 34px; padding: 0 6px;
  border: 1px solid var(--border-strong); border-radius: var(--radius-md);
  background: var(--surface); color: var(--text-secondary); font-size: 13px; font-weight: 500; cursor: pointer;
}
.page-num:hover { background: var(--surface-alt); color: var(--text-white); }
.page-num.active { background: var(--primary); color: var(--text-white); border-color: var(--primary); }

.create-form { display: flex; flex-direction: column; gap: var(--space-4); }
.c-field { display: flex; flex-direction: column; gap: 5px; }
.c-grid { display: grid; grid-template-columns: 1fr; gap: var(--space-4); }
@media (min-width: 480px) { .c-grid { grid-template-columns: 1fr 1fr; } }
.c-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.c-input {
  padding: 10px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
}
.c-input::placeholder { color: var(--text-muted); }
.c-input:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.c-textarea { resize: vertical; min-height: 64px; }
</style>