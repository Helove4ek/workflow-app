import type { TicketRequest } from '~/utils/types'
import { mockRequests } from '~/data/mockRequests'

export type FetchState = 'idle' | 'loading' | 'success' | 'error'

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function useRequestStore() {
  const requests = useState<TicketRequest[]>('wf-requests', () => [])
  const state = useState<FetchState>('wf-fetch-state', () => 'idle')
  const error = useState<Error | null>('wf-fetch-error', () => null)
  const loaded = useState<boolean>('wf-fetch-loaded', () => false)

  const loading = computed(() => state.value === 'loading')

  async function loadRequests(force = false): Promise<void> {
    if (loaded.value && !force) return
    state.value = 'loading'
    error.value = null
    if (import.meta.client) {
      await delay(350)
    }
    requests.value = mockRequests
    state.value = 'success'
    loaded.value = true
  }

  async function reload(): Promise<void> {
    await loadRequests(true)
  }

  function getById(id: string): TicketRequest | undefined {
    return requests.value.find((r) => r.id === id)
  }

  function createRequest(data: { title: string, client: string, category: string, description: string, priority: TicketRequest['priority'] }): TicketRequest {
    const maxNum = requests.value.reduce((m, r) => Math.max(m, parseInt(r.number.replace('#', ''), 10) || 0), 0)
    const req: TicketRequest = {
      id: `r${maxNum + 1}`,
      number: `#${maxNum + 1}`,
      title: data.title,
      status: 'new',
      priority: data.priority,
      client: data.client,
      assignee: 'none',
      assigneeName: 'Не назначен',
      createdAt: 'Сегодня',
      category: data.category,
      description: data.description,
      dueLabel: 'Сегодня, 18:00',
      commentsCount: 0,
      comments: [],
      timeline: []
    }
    requests.value = [req, ...requests.value]
    return req
  }

  return { requests, state, error, loading, loadRequests, reload, getById, createRequest }
}