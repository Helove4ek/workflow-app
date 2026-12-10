import type { TicketRequest, RequestStatus, RequestPriority, SortKey, ClientKey, AssignmentKey } from './types'
import { statusLabels, priorityLabels } from './types'

export interface RequestFilters {
  search: string
  status: RequestStatus | 'all'
  priority: RequestPriority | 'all'
  client: ClientKey
  assignment: AssignmentKey
  sort: SortKey
}

export const emptyFilters: RequestFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  client: 'all',
  assignment: 'all',
  sort: 'newest'
}

const priorityWeight: Record<RequestPriority, number> = {
  critical: 3,
  high: 2,
  normal: 1,
  low: 0
}

export function filterRequests(requests: TicketRequest[], filters: RequestFilters): TicketRequest[] {
  let result = requests.filter((r) => {
    if (filters.status !== 'all' && r.status !== filters.status) return false
    if (filters.priority !== 'all' && r.priority !== filters.priority) return false
    if (filters.client !== 'all' && r.client !== filters.client) return false
    if (filters.assignment === 'none' && r.assignee !== 'none') return false
    if (filters.assignment === 'brunhilde' && r.assignee !== 'brunhilde') return false
    if (filters.assignment === 'oleg' && r.assignee !== 'oleg') return false
    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase()
      const hay = `${r.number} ${r.title} ${r.client} ${r.category}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  // сортировка
  const num = (r: TicketRequest) => parseInt(r.number.replace('#', ''), 10)
  if (filters.sort === 'newest') result = [...result].sort((a, b) => num(b) - num(a))
  else if (filters.sort === 'oldest') result = [...result].sort((a, b) => num(a) - num(b))
  else if (filters.sort === 'priority') result = [...result].sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority])

  return result
}

export const statusOptionList: { value: string; label: string }[] = [
  { value: 'all', label: 'Все статусы' },
  ...(Object.keys(statusLabels) as RequestStatus[]).map((k) => ({ value: k, label: statusLabels[k] }))
]

export const priorityOptionList: { value: string; label: string }[] = [
  { value: 'all', label: 'Все приоритеты' },
  ...(Object.keys(priorityLabels) as RequestPriority[]).map((k) => ({ value: k, label: priorityLabels[k] }))
]