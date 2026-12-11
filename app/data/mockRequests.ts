import type { TicketRequest } from '../utils/types'

// Данные из макета Figma (таблица «Все заявки») + несколько для полноты (минимум 12)
export const mockRequests: TicketRequest[] = [
  {
    id: 'r1042', number: '#1042', title: 'Не работает доступ к CRM', status: 'new', priority: 'high',
    client: 'АО «Вектор»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '5 октября, 09:14', category: 'Доступ и учётные записи',
    description: 'После обновления не удаётся войти в CRM. При попытке входа появляется сообщение «Доступ запрещён». Проблема затрагивает отдел продаж.',
    dueLabel: 'Сегодня, 13:14', commentsCount: 1,
    comments: [
      { id: 'c1', author: 'Мария Смирнова', time: '09:14', text: 'Не можем войти с рабочих компьютеров. Нужна помощь.' }
    ],
    timeline: [
      { id: 't1', time: '09:14', text: 'Мария создала заявку' },
      { id: 't2', time: '09:25', text: 'Оператор назначил исполнителя' },
      { id: 't3', time: '10:00', text: 'Оператор начал работу' }
    ]
  },
  {
    id: 'r1041', number: '#1041', title: 'Ошибка выгрузки отчёта', status: 'new', priority: 'critical',
    client: 'ООО «Сфера»', assignee: 'none', assigneeName: 'Не назначен',
    createdAt: '5 октября, 08:40', category: 'Программное обеспечение',
    description: 'Не выгружается отчёт за прошедший месяц, выводится ошибка формирования файла.',
    dueLabel: 'Сегодня, 12:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '08:40', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1040', number: '#1040', title: 'Подключить нового сотрудника', status: 'assigned', priority: 'normal',
    client: 'АО «Вектор»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '5 октября, 08:15', category: 'Доступ и учётные записи',
    description: 'Нужно создать учётную запись и выдать доступы новому сотруднику отдела продаж.',
    dueLabel: 'Завтра, 10:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '08:15', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1039', number: '#1039', title: 'Обновить сертификат', status: 'waiting', priority: 'high',
    client: 'ООО «Пульс»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '4 октября, 16:30', category: 'Сеть и связь',
    description: 'Истекает сертификат безопасности на корпоративном сервере, требуется обновление.',
    dueLabel: 'Сегодня, 15:00', commentsCount: 1,
    comments: [{ id: 'c1', author: 'Оператор', time: '16:45', text: 'Ждём подтверждение от удостоверяющего центра.' }],
    timeline: [{ id: 't1', time: '16:30', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1038', number: '#1038', title: 'Настроить резервное копирование', status: 'in_progress', priority: 'normal',
    client: 'ООО «Сфера»', assignee: 'oleg', assigneeName: 'Олег Сорокин',
    createdAt: '4 октября, 14:00', category: 'Оборудование',
    description: 'Не выполняется автоматическое резервное копирование на сервере баз данных.',
    dueLabel: 'Сегодня, 18:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '14:00', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1037', number: '#1037', title: 'Сбой печати документов', status: 'solved', priority: 'low',
    client: 'ООО «Пульс»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '4 октября, 11:20', category: 'Оборудование',
    description: 'Принтер в бухгалтерии не печатает документы, драйвер не определяется.',
    dueLabel: 'Вчера, 17:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '11:20', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1036', number: '#1036', title: 'Изменить права доступа', status: 'new', priority: 'normal',
    client: 'АО «Вектор»', assignee: 'none', assigneeName: 'Не назначен',
    createdAt: '4 октября, 10:05', category: 'Доступ и учётные записи',
    description: 'Требуется выдать доступ к общему каталогу для сотрудника отдела закупок.',
    dueLabel: 'Сегодня, 16:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '10:05', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1035', number: '#1035', title: 'Ошибка авторизации в кабинете', status: 'assigned', priority: 'high',
    client: 'ООО «Пульс»', assignee: 'none', assigneeName: 'Не назначен',
    createdAt: '4 октября, 09:30', category: 'Программное обеспечение',
    description: 'Сотрудник не может войти в личный кабинет, ошибка авторизации.',
    dueLabel: 'Сегодня, 14:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '09:30', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1034', number: '#1034', title: 'Подключить почтовый ящик', status: 'closed', priority: 'low',
    client: 'ООО «Сфера»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '3 октября, 15:10', category: 'Программное обеспечение',
    description: 'Настроить почтовый ящик на мобильном устройстве сотрудника.',
    dueLabel: 'Вчера, 12:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '15:10', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1033', number: '#1033', title: 'Недоступен файловый сервер', status: 'in_progress', priority: 'critical',
    client: 'АО «Вектор»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '3 октября, 13:45', category: 'Сеть и связь',
    description: 'Нет доступа к общему файловому серверу у всего отдела разработки.',
    dueLabel: 'Сегодня, 11:30', commentsCount: 1,
    comments: [{ id: 'c1', author: 'Оператор', time: '14:00', text: 'Проверяем сетевое хранилище.' }],
    timeline: [{ id: 't1', time: '13:45', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1032', number: '#1032', title: 'Изменить контакты компании', status: 'closed', priority: 'low',
    client: 'ООО «Пульс»', assignee: 'oleg', assigneeName: 'Олег Сорокин',
    createdAt: '3 октября, 12:00', category: 'Другое',
    description: 'Обновить контактные данные организации в справочнике.',
    dueLabel: 'Вчера, 15:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '12:00', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1031', number: '#1031', title: 'Проверить интеграцию', status: 'waiting', priority: 'normal',
    client: 'ООО «Сфера»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '3 октября, 10:30', category: 'Программное обеспечение',
    description: 'Не проходит синхронизация между CRM и бухгалтерией, нужна проверка.',
    dueLabel: 'Сегодня, 17:30', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '10:30', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1030', number: '#1030', title: 'Замена картриджа', status: 'solved', priority: 'low',
    client: 'АО «Вектор»', assignee: 'oleg', assigneeName: 'Олег Сорокин',
    createdAt: '2 октября, 16:20', category: 'Оборудование',
    description: 'Требуется замена картриджа в принтере приёмной.',
    dueLabel: 'Позавчера, 18:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '16:20', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1029', number: '#1029', title: 'Настроить VPN-доступ', status: 'assigned', priority: 'high',
    client: 'ООО «Пульс»', assignee: 'tolya', assigneeName: 'Толя Крылов',
    createdAt: '2 октября, 14:40', category: 'Сеть и связь',
    description: 'Настроить защищённое подключение для удалённого сотрудника.',
    dueLabel: 'Сегодня, 16:30', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '14:40', text: 'Оператор создал заявку' }]
  },
  {
    id: 'r1028', number: '#1028', title: 'Установить обновления ОС', status: 'new', priority: 'normal',
    client: 'ООО «Сфера»', assignee: 'none', assigneeName: 'Не назначен',
    createdAt: '2 октября, 09:00', category: 'Программное обеспечение',
    description: 'Провести обновление операционной системы на рабочих местах.',
    dueLabel: 'Завтра, 09:00', commentsCount: 0,
    comments: [],
    timeline: [{ id: 't1', time: '09:00', text: 'Оператор создал заявку' }]
  }
]

export const currentUser = {
  name: 'oxyzzery',
  initials: 'OX',
  email: '00000@mail.ru',
  role: 'Оператор',
  avatarColor: '#302b69'
}

// Показатели Dashboard (из макета)
export const dashboardMetrics = [
  { key: 'new', label: 'Новые заявки', count: 6, hint: 'Ожидают назначения' },
  { key: 'in_progress', label: 'В работе', count: 4, hint: 'Назначены исполнителям' },
  { key: 'waiting', label: 'Ожидают ответа', count: 4, hint: 'Нужна информация' },
  { key: 'solved', label: 'Решены', count: 2, hint: 'За эту неделю' }
] as const
