export type Lang = 'ru' | 'en';
export type DomainId = 'all' | 'bots' | 'web' | 'desktop' | 'lowlevel';

export interface WorkbenchLayer {
  id: Exclude<DomainId, 'all'>;
  index: string;
  tabLabel: string;
  fileName: string;
  runtimeLabel: string;
  summary: string;
  highlights: { label: string; value: string }[];
  codeLines: { num: string; tokens: { text: string; kind?: 'kw' | 'fn' | 'str' | 'num' | 'cm' | 'type' | 'op' }[] }[];
  pipelineNodes: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  domain: Exclude<DomainId, 'all'>;
  title: string;
  subtitle: string;
  featured?: boolean;
  items: { name: string; note?: string }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  domain: Exclude<DomainId, 'all'>;
  domainLabel: string;
  status: string;
  year: string;
  title: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string[];
  stack: string[];
  schematic: 'bot-hub' | 'uart-desk' | 'web-ops' | 'asm-core';
}

export interface MilestoneItem {
  period: string;
  role: string;
  focus: string;
  description: string;
  tags: string[];
}

export interface PrincipleItem {
  index: string;
  title: string;
  body: string;
}

export interface SiteContent {
  metaTitle: string;
  nav: {
    skills: string;
    projects: string;
    trajectory: string;
    principles: string;
    contact: string;
    cta: string;
  };
  hero: {
    coordinates: string;
    badge?: string;
    headlineLines: [string, string, string];
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { value: string; label: string }[];
    workbenchTitle: string;
    workbenchSubtitle: string;
    pipelineCaption: string;
    inspectToggleOn: string;
    inspectToggleOff: string;
  };
  workbench: WorkbenchLayer[];
  skillsSection: {
    eyebrow?: string;
    title: string;
    lead: string;
    filterAll: string;
    domainLabels: Record<Exclude<DomainId, 'all'>, string>;
    groups: SkillGroup[];
  };
  projectsSection: {
    eyebrow?: string;
    title: string;
    lead: string;
    filterAll: string;
    openCase: string;
    closeCase: string;
    modalChallenge: string;
    modalSolution: string;
    modalOutcome: string;
    modalStack: string;
    projects: ProjectItem[];
  };
  trajectorySection: {
    eyebrow?: string;
    title: string;
    lead: string;
    eduEyebrow: string;
    eduTitle: string;
    eduUniversity: string;
    eduDepartment: string;
    eduDegree: string;
    eduNote: string;
    eduCoursesTitle: string;
    eduCourses: string[];
    timelineEyebrow: string;
    milestones: MilestoneItem[];
  };
  principlesSection: {
    eyebrow?: string;
    title: string;
    items: PrincipleItem[];
  };
  contactSection: {
    eyebrow?: string;
    title: string;
    lead: string;
    availabilityLabel: string;
    availabilityValue: string;
    locationLabel: string;
    locationValue: string;
    localTimeLabel: string;
    formatLabel: string;
    formatValue: string;
    directCta: string;
    copyLabel: string;
    copiedLabel: string;
    telegramLabel: string;
    emailLabel: string;
    note: string;
  };
  footer: {
    name: string;
    role: string;
    backToTop: string;
    copyright: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  ru: {
    metaTitle: 'juslex — Инженер-программист',
    nav: {
      skills: 'Стек',
      projects: 'Проекты',
      trajectory: 'Путь и МГТУ',
      principles: 'Подход',
      contact: 'Контакты',
      cta: 'Связаться',
    },
    hero: {
      coordinates: '54.51° N, 36.26° E · КАЛУГА',
      headlineLines: ['Собираю софт', 'от идеи', 'до продакшена.'],
      lead: 'Никита Цуканов. Проектирую и разрабатываю чат-ботов, веб-приложения и прикладное ПО. Базовая инженерная школа МГТУ им. Баумана позволяет уверенно работать на каждом уровне — от регистров x86 и Arduino до асинхронного Python и современных интерфейсов.',
      primaryCta: 'Написать в Telegram',
      secondaryCta: 'Смотреть проекты',
      metrics: [
        { value: '3+ года', label: 'Коммерческой и проектной разработки' },
        { value: 'МГТУ', label: 'им. Баумана · Программная инженерия' },
        { value: '4 слоя', label: 'Боты · Веб · Прикладное ПО · Low-Level' },
      ],
      workbenchTitle: 'ИНЖЕНЕРНЫЙ СТЕНД',
      workbenchSubtitle: 'Переключите слой, чтобы посмотреть реальный стек и архитектуру',
      pipelineCaption: 'ЦЕПОЧКА ИСПОЛНЕНИЯ',
      inspectToggleOn: 'Показать схему',
      inspectToggleOff: 'Показать код',
    },
    workbench: [
      {
        id: 'bots',
        index: '01',
        tabLabel: 'Боты',
        fileName: 'bot/dialogs/order_flow.py',
        runtimeLabel: 'Python 3.12 · Aiogram 3 + Litestar',
        summary: 'Асинхронные Telegram-боты со сложными сценариями, FSM-диалогами, фоновыми очередями и веб-админкой.',
        highlights: [
          { label: 'Стек', value: 'Aiogram 3 · Taskiq' },
          { label: 'DI / ORM', value: 'Dishka · SQLAlchemy 2' },
          { label: 'Модель', value: 'Webhook + Async FSM' },
        ],
        pipelineNodes: ['Telegram Update', 'Aiogram Dialog', 'Dishka Scope', 'Taskiq Queue', 'PostgreSQL'],
        codeLines: [
          {
            num: '01',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'aiogram_dialog ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'DialogManager, Window' },
            ],
          },
          {
            num: '02',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'dishka.integrations.aiogram ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'FromDishka, inject' },
            ],
          },
          { num: '03', tokens: [] },
          {
            num: '04',
            tokens: [
              { text: '@inject', kind: 'fn' },
            ],
          },
          {
            num: '05',
            tokens: [
              { text: 'async def ', kind: 'kw' },
              { text: 'confirm_order', kind: 'fn' },
              { text: '(cq, mgr: ' },
              { text: 'DialogManager', kind: 'type' },
              { text: ', repo: ' },
              { text: 'OrderRepo', kind: 'type' },
              { text: '):' },
            ],
          },
          {
            num: '06',
            tokens: [
              { text: '    order = ' },
              { text: 'await ', kind: 'kw' },
              { text: 'repo.create(cq.from_user.id, mgr.dialog_data)' },
            ],
          },
          {
            num: '07',
            tokens: [
              { text: '    await ', kind: 'kw' },
              { text: 'notify_operator_task.kiq(order.id)  ' },
              { text: '# async Taskiq worker', kind: 'cm' },
            ],
          },
          {
            num: '08',
            tokens: [
              { text: '    await ', kind: 'kw' },
              { text: 'mgr.done({', },
              { text: '"order_id"', kind: 'str' },
              { text: ': order.id})' },
            ],
          },
        ],
      },
      {
        id: 'web',
        index: '02',
        tabLabel: 'Веб',
        fileName: 'api/controllers/telemetry.py',
        runtimeLabel: 'Litestar · React · TypeScript',
        summary: 'Быстрые веб-приложения и API: строгая типизация контрактов, WebSockets и чистый адаптивный фронтенд.',
        highlights: [
          { label: 'Бэкенд', value: 'Litestar · Granian' },
          { label: 'Фронтенд', value: 'React · TypeScript · Vite' },
          { label: 'Контракт', value: 'msgspec · OpenAPI 3.1' },
        ],
        pipelineNodes: ['React SPA', 'Nginx / TLS', 'Granian ASGI', 'Litestar', 'Redis / PG'],
        codeLines: [
          {
            num: '01',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'litestar ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'Controller, get, websocket' },
            ],
          },
          {
            num: '02',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'msgspec ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'Struct' },
            ],
          },
          { num: '03', tokens: [] },
          {
            num: '04',
            tokens: [
              { text: 'class ', kind: 'kw' },
              { text: 'MetricFrame', kind: 'type' },
              { text: '(Struct, frozen=' },
              { text: 'True', kind: 'kw' },
              { text: '):' },
            ],
          },
          {
            num: '05',
            tokens: [{ text: '    node: str; latency_ms: float; ok: bool' }],
          },
          { num: '06', tokens: [] },
          {
            num: '07',
            tokens: [
              { text: 'class ', kind: 'kw' },
              { text: 'SystemController', kind: 'type' },
              { text: '(Controller):' },
            ],
          },
          {
            num: '08',
            tokens: [
              { text: '    path = ' },
              { text: '"/api/v1/system"', kind: 'str' },
              { text: '  ' },
              { text: '# zero-overhead msgspec JSON', kind: 'cm' },
            ],
          },
        ],
      },
      {
        id: 'desktop',
        index: '03',
        tabLabel: 'Прикладное ПО',
        fileName: 'desktop/serial_bridge.py',
        runtimeLabel: 'PySide6 (Qt6) · C++ · SQLite',
        summary: 'Надёжные десктопные утилиты для инженерии, диагностики устройств, парсинга данных и автоматизации рабочих мест.',
        highlights: [
          { label: 'Интерфейс', value: 'PySide6 / Qt6 · Tauri' },
          { label: 'Протоколы', value: 'UART · Modbus · Sockets' },
          { label: 'Хранение', value: 'SQLite WAL · Polars' },
        ],
        pipelineNodes: ['COM / USB Port', 'Worker QThread', 'Frame Parser', 'SQLite WAL', 'Qt6 UI View'],
        codeLines: [
          {
            num: '01',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'PySide6.QtCore ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'QThread, Signal' },
            ],
          },
          {
            num: '02',
            tokens: [
              { text: 'import ', kind: 'kw' },
              { text: 'serial, struct' },
            ],
          },
          { num: '03', tokens: [] },
          {
            num: '04',
            tokens: [
              { text: 'class ', kind: 'kw' },
              { text: 'TelemetryReader', kind: 'type' },
              { text: '(QThread):' },
            ],
          },
          {
            num: '05',
            tokens: [
              { text: '    packet_ready = ' },
              { text: 'Signal', kind: 'fn' },
              { text: '(float, int)  ' },
              { text: '# temp_c, rpm', kind: 'cm' },
            ],
          },
          {
            num: '06',
            tokens: [
              { text: '    def ', kind: 'kw' },
              { text: 'decode_frame', kind: 'fn' },
              { text: '(self, raw: bytes) -> ' },
              { text: 'None', kind: 'kw' },
              { text: ':' },
            ],
          },
          {
            num: '07',
            tokens: [
              { text: '        temp, rpm = struct.unpack(' },
              { text: '"<fH"', kind: 'str' },
              { text: ', raw[:' },
              { text: '6', kind: 'num' },
              { text: '])' },
            ],
          },
          {
            num: '08',
            tokens: [{ text: '        self.packet_ready.emit(temp, rpm)' }],
          },
        ],
      },
      {
        id: 'lowlevel',
        index: '04',
        tabLabel: 'ASM / MCU',
        fileName: 'firmware/crc8_x86.asm',
        runtimeLabel: 'TASM (x86) · Arduino C/C++ · AVR',
        summary: 'Понимание памяти, регистров, прерываний и аппаратных интерфейсов: TASM, микроконтроллеры Arduino/ESP32 и прошивки.',
        highlights: [
          { label: 'Ассемблер', value: 'TASM · x86 Real Mode' },
          { label: 'Железо', value: 'Arduino · ESP32 · AVR' },
          { label: 'Шины', value: 'UART · I2C · SPI · PWM' },
        ],
        pipelineNodes: ['Sensors / ADC', 'AVR / ESP32', 'CRC-8 Frame', 'UART 115200', 'Host Software'],
        codeLines: [
          {
            num: '01',
            tokens: [
              { text: '; TASM x86 — fast checksum loop over DS:SI', kind: 'cm' },
            ],
          },
          {
            num: '02',
            tokens: [
              { text: 'calc_xor ', kind: 'fn' },
              { text: 'PROC ', kind: 'kw' },
              { text: 'NEAR' },
            ],
          },
          {
            num: '03',
            tokens: [
              { text: '    xor  ', kind: 'kw' },
              { text: 'al, al          ' },
              { text: '; accumulator = 0', kind: 'cm' },
            ],
          },
          {
            num: '04',
            tokens: [
              { text: '@@next:', kind: 'type' },
            ],
          },
          {
            num: '05',
            tokens: [
              { text: '    xor  ', kind: 'kw' },
              { text: 'al, [si]        ' },
              { text: '; fold byte into AL', kind: 'cm' },
            ],
          },
          {
            num: '06',
            tokens: [
              { text: '    inc  ', kind: 'kw' },
              { text: 'si' },
            ],
          },
          {
            num: '07',
            tokens: [
              { text: '    loop ', kind: 'kw' },
              { text: '@@next          ' },
              { text: '; dec CX & branch', kind: 'cm' },
            ],
          },
          {
            num: '08',
            tokens: [
              { text: '    ret', kind: 'kw' },
            ],
          },
        ],
      },
    ],
    skillsSection: {
      title: 'Инструменты без случайного выбора',
      lead: 'Подбираю технологии под конкретную архитектуру задачи — от современных асинхронных Python-фреймворков до системного уровня и микроконтроллеров.',
      filterAll: 'Все направления',
      domainLabels: {
        bots: 'Чат-боты и автоматизация',
        web: 'Веб-разработка',
        desktop: 'Прикладное ПО',
        lowlevel: 'Low-Level и железо',
      },
      groups: [
        {
          id: 'python-core',
          index: '01',
          domain: 'bots',
          featured: true,
          title: 'Python и современная экосистема',
          subtitle: 'Асинхронные сервисы, DI-архитектура, высоконагруженные боты и очереди без легаси-костылей.',
          items: [
            { name: 'Python 3.12', note: 'typing / asyncio' },
            { name: 'Litestar', note: 'ASGI API' },
            { name: 'Aiogram 3', note: 'Telegram API' },
            { name: 'aiogram-dialog', note: 'UI-сценарии' },
            { name: 'Taskiq', note: 'async workers' },
            { name: 'Dishka', note: 'DI container' },
            { name: 'SQLAlchemy 2', note: 'async ORM' },
            { name: 'msgspec / Pydantic v2' },
            { name: 'Granian', note: 'Rust ASGI' },
            { name: 'uv / Ruff' },
          ],
        },
        {
          id: 'lowlevel-mcu',
          index: '02',
          domain: 'lowlevel',
          title: 'Низкий уровень и микроконтроллеры',
          subtitle: 'Работа напрямую с памятью, прерываниями, датчиками и аппаратными шинами.',
          items: [
            { name: 'TASM (x86 Assembly)', note: 'регистры / DOS' },
            { name: 'Arduino (C / C++)' },
            { name: 'ESP32 / AVR' },
            { name: 'PlatformIO' },
            { name: 'UART / I2C / SPI' },
            { name: 'C / C++', note: 'алгоритмы и системный код' },
          ],
        },
        {
          id: 'web-frontend',
          index: '03',
          domain: 'web',
          title: 'Веб-интерфейсы и сайты',
          subtitle: 'Быстрые адаптивные интерфейсы, клиентские порталы, лендинги и веб-панели управления.',
          items: [
            { name: 'React / TypeScript' },
            { name: 'Vite' },
            { name: 'Tailwind CSS' },
            { name: 'HTMX', note: 'лёгкий интерактив' },
            { name: 'WebSockets / SSE' },
            { name: 'REST / OpenAPI' },
          ],
        },
        {
          id: 'applied-ops',
          index: '04',
          domain: 'desktop',
          title: 'Прикладное ПО и инфраструктура',
          subtitle: 'Десктопные приложения с нативным откликом, локальными БД и воспроизводимым деплоем.',
          items: [
            { name: 'PySide6 / Qt6', note: 'Desktop GUI' },
            { name: 'Tauri', note: 'лёгкий десктоп' },
            { name: 'Polars', note: 'обработка данных' },
            { name: 'PostgreSQL / SQLite' },
            { name: 'Redis' },
            { name: 'Docker / Compose' },
            { name: 'Linux / Nginx / Git' },
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: 'ИЗБРАННЫЕ КЕЙСЫ',
      title: 'Решения в коде и архитектуре',
      lead: 'Типовые классы систем, которые я проектирую и довожу до стабильной работы. Нажмите на любую карточку, чтобы раскрыть архитектурные детали.',
      filterAll: 'Все проекты',
      openCase: 'Архитектура кейса',
      closeCase: 'Закрыть',
      modalChallenge: 'Задача',
      modalSolution: 'Архитектурное решение',
      modalOutcome: 'Ключевые свойства',
      modalStack: 'Использованный стек',
      projects: [
        {
          id: 'tg-platform',
          index: 'CASE / 01',
          domain: 'bots',
          domainLabel: 'Чат-бот + Бэкенд',
          status: 'Production',
          year: '2026',
          title: 'Telegram-платформа автоматизации заявок и платежей',
          tagline: 'Многошаговые диалоги, роли операторов, веб-админка и фоновая обработка уведомлений.',
          summary: 'Единый сервис для приёма клиентских запросов прямо в Telegram с синхронизацией в веб-панель и контролем SLA.',
          challenge: 'Ручная обработка заявок в личных переписках приводила к потере контекста, дублям и невозможности отследить статус заказа без менеджера.',
          solution: 'Построил бота на Aiogram 3 + aiogram-dialog с чистым внедрением зависимостей через Dishka. Тяжёлые операции и напоминания вынес в воркеры Taskiq, а API для веб-кабинета собрал на Litestar.',
          outcome: [
            'Сценарная навигация без «зависших» состояний FSM',
            'Идемпотентная обработка вебхуков и повторные попытки в очередях',
            'Веб-админка с фильтрацией, экспортом и ролевой моделью доступа',
          ],
          stack: ['Python 3.12', 'Aiogram 3', 'aiogram-dialog', 'Litestar', 'Taskiq', 'Dishka', 'PostgreSQL'],
          schematic: 'bot-hub',
        },
        {
          id: 'uart-telemetry',
          index: 'CASE / 02',
          domain: 'desktop',
          domainLabel: 'Прикладное ПО + MCU',
          status: 'Desktop',
          year: '2025',
          title: 'Десктопный комплекс телеметрии и диагностики Arduino',
          tagline: 'Прикладное приложение для снятия сигналов по UART, графиков в реальном времени и логов.',
          summary: 'Связка прошивки на контроллере и нативного Qt-интерфейса для стендовых испытаний датчиков и отладки протоколов.',
          challenge: 'Стандартный Serial Monitor не позволяет удобно отслеживать пакеты с контрольной суммой, строить графики и сравнивать серии замеров.',
          solution: 'Написал бинарный протокол обмена с проверкой CRC на стороне Arduino и многопоточный клиент на PySide6 (Qt6) с записью сессий в SQLite (WAL) и быстрой выгрузкой отчётов через Polars.',
          outcome: [
            'Устойчивый приём потока 115200 бод без фризов интерфейса',
            'Автоопределение COM-портов и горячее переподключение платы',
            'Экспорт выборок и графиков в CSV/Parquet за доли секунды',
          ],
          stack: ['Python', 'PySide6 / Qt6', 'Arduino C++', 'UART', 'SQLite WAL', 'Polars'],
          schematic: 'uart-desk',
        },
        {
          id: 'web-workspace',
          index: 'CASE / 03',
          domain: 'web',
          domainLabel: 'Веб-приложение',
          status: 'Web App',
          year: '2025',
          title: 'Клиентский веб-портал и панель управления сервисами',
          tagline: 'Адаптивный SPA-интерфейс с живыми статусами по WebSocket и строгим API-контрактом.',
          summary: 'Лёгкий веб-продукт для контроля задач, статусов интеграций и работы с документами без перегруженных CRM.',
          challenge: 'Нужен был быстрый инструмент с мгновенным откликом на мобильных и десктопе, строгой валидацией схем и минимальными требованиями к серверу.',
          solution: 'Собрал фронтенд на React + TypeScript + Vite с модульной дизайн-системой, а бэкенд поднял на Litestar + Granian с сериализацией msgspec и доставкой событий через WebSocket.',
          outcome: [
            'Типизированный обмен данными без рассинхрона фронта и бэка',
            'Мгновенное обновление карточек и статусов в реальном времени',
            'Контейнеризация в Docker Compose с простым развёртыванием',
          ],
          stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Litestar', 'Granian', 'Docker'],
          schematic: 'web-ops',
        },
        {
          id: 'tasm-utils',
          index: 'CASE / 04',
          domain: 'lowlevel',
          domainLabel: 'Low-Level / TASM',
          status: 'Systems',
          year: '2024',
          title: 'Низкоуровневые утилиты и алгоритмы на TASM (x86)',
          tagline: 'Работа с регистрами, прерываниями, буферами памяти и оптимизация вычислений.',
          summary: 'Набор системных модулей и учебных инженерных разработок для глубокого понимания архитектуры ЭВМ.',
          challenge: 'Реализовать детерминированную обработку данных и вывод напрямую в память без высокоуровневых библиотек и лишних накладных расходов.',
          solution: 'Спроектировал процедуры на Turbo Assembler (TASM) с ручным управлением стеком, сегментными регистрами и вызовами системных прерываний BIOS/DOS.',
          outcome: [
            'Минимальный размер исполняемого модуля и предсказуемое время работы',
            'Чёткое понимание устройства памяти, стека и соглашений о вызовах',
            'Практическая база, напрямую помогающая оптимизировать код на C++ и Python',
          ],
          stack: ['TASM', 'x86 Assembly', 'C', 'Memory Layout', 'Interrupts'],
          schematic: 'asm-core',
        },
      ],
    },
    trajectorySection: {
      eyebrow: 'ОБРАЗОВАНИЕ И ТРАЕКТОРИЯ',
      title: 'Фундамент и три года практики',
      lead: 'Сочетаю академическую базу программной инженерии с ежедневной разработкой прикладных и веб-решений.',
      eduEyebrow: 'ОБРАЗОВАНИЕ',
      eduTitle: 'МГТУ им. Н.Э. Баумана',
      eduUniversity: 'Московский государственный технический университет им. Н.Э. Баумана',
      eduDepartment: 'Кафедра «Программная инженерия»',
      eduDegree: 'Инженерная подготовка',
      eduNote: 'Системный взгляд на жизненный цикл ПО: от архитектуры ЭВМ и ассемблера до проектирования распределённых приложений и баз данных.',
      eduCoursesTitle: 'Ключевые инженерные направления',
      eduCourses: [
        'Программная инженерия и архитектура ПО',
        'Алгоритмы и структуры данных',
        'Архитектура ЭВМ и TASM (x86)',
        'Микроконтроллеры и встраиваемые системы',
        'Базы данных и сетевое взаимодействие',
      ],
      timelineEyebrow: '3 ГОДА В РАЗРАБОТКЕ',
      milestones: [
        {
          period: '2025 — н.в.',
          role: 'Full-cycle разработка ботов, веб-сервисов и прикладного ПО',
          focus: 'Продуктовая архитектура и продакшен',
          description: 'Проектирование систем под ключ: асинхронные Telegram-боты на Aiogram 3 + Taskiq, бэкенды на Litestar, современные веб-интерфейсы и десктопные клиенты на PySide6.',
          tags: ['Litestar', 'Aiogram 3', 'React / TS', 'PySide6', 'Docker'],
        },
        {
          period: '2024 — 2025',
          role: 'Прикладное ПО, интеграции и автоматизация',
          focus: 'Бэкенд, десктоп и аппаратные интерфейсы',
          description: 'Создание сервисов интеграции, парсеров, десктопных инструментов для работы с последовательными портами (UART) и автоматизация рутинных бизнес-процессов.',
          tags: ['Python', 'SQLAlchemy 2', 'Arduino', 'PostgreSQL', 'HTMX'],
        },
        {
          period: '2023 — 2024',
          role: 'Инженерный фундамент и низкоуровневая разработка',
          focus: 'МГТУ им. Баумана · C/C++, TASM, микроконтроллеры',
          description: 'Углублённое освоение алгоритмов, памяти, ассемблера TASM, программирования микроконтроллеров Arduino и первых коммерческих скриптов и сайтов.',
          tags: ['TASM x86', 'C / C++', 'Arduino', 'Linux', 'Git'],
        },
      ],
    },
    principlesSection: {
      eyebrow: 'КАК Я РАБОТАЮ',
      title: 'Инженерные принципы',
      items: [
        {
          index: '01',
          title: 'Понимаю, что под капотом',
          body: 'Опыт с TASM и микроконтроллерами не даёт относиться к софту как к «чёрному ящику» — я вижу цену лишних абстракций, сетевых вызовов и аллокаций.',
        },
        {
          index: '02',
          title: 'Свежий стек без лишней сложности',
          body: 'Использую зрелые современные инструменты (Litestar, Taskiq, Dishka, TypeScript), которые ускоряют разработку и остаются понятными при сопровождении.',
        },
        {
          index: '03',
          title: 'Довожу до рабочего результата',
          body: 'Чистый интерфейс, предсказуемый деплой, обработка краевых случаев и понятная документация — код должен работать в реальных условиях, а не только локально.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'КОНТАКТЫ',
      title: 'Есть задача — давайте обсудим',
      lead: 'Разработка чат-ботов, сайтов, веб-сервисов и прикладного ПО. Напишите в Telegram или на почту — быстро разберёмся в требованиях и предложим рабочую архитектуру.',
      availabilityLabel: 'Статус',
      availabilityValue: 'Открыт к проектам и задачам',
      locationLabel: 'Локация',
      locationValue: 'Калуга, Россия',
      localTimeLabel: 'Локальное время (UTC+3)',
      formatLabel: 'Формат',
      formatValue: 'Удалённо · Проектная работа · Сотрудничество',
      directCta: 'Открыть Telegram',
      copyLabel: 'Копировать',
      copiedLabel: 'Скопировано',
      telegramLabel: 'Telegram',
      emailLabel: 'Электронная почта',
      note: 'Быстрее всего отвечаю в Telegram в течение дня.',
    },
    footer: {
      name: 'juslex',
      role: 'Инженер-программист · Калуга',
      backToTop: 'Наверх',
      copyright: 'juslex · 2026',
    },
  },
  en: {
    metaTitle: 'juslex — Software Engineer',
    nav: {
      skills: 'Stack',
      projects: 'Projects',
      trajectory: 'Path & BMSTU',
      principles: 'Approach',
      contact: 'Contact',
      cta: 'Get in touch',
    },
    hero: {
      coordinates: '54.51° N, 36.26° E · KALUGA, RU',
      headlineLines: ['Building software', 'from idea', 'to production.'],
      lead: 'Nikita Tsukanov. I design and build chatbots, web applications, and desktop software. Trained in Software Engineering at BMSTU, I work comfortably across every layer — from x86 Assembly and Arduino to modern async Python and crisp web interfaces.',
      primaryCta: 'Message on Telegram',
      secondaryCta: 'Explore projects',
      metrics: [
        { value: '3+ yrs', label: 'Hands-on software development' },
        { value: 'BMSTU', label: 'Software Engineering department' },
        { value: '4 layers', label: 'Bots · Web · Desktop · Low-Level' },
      ],
      workbenchTitle: 'ENGINEERING WORKBENCH',
      workbenchSubtitle: 'Switch layers to inspect real code and execution flow',
      pipelineCaption: 'EXECUTION PIPELINE',
      inspectToggleOn: 'View schematic',
      inspectToggleOff: 'View code',
    },
    workbench: [
      {
        id: 'bots',
        index: '01',
        tabLabel: 'Bots',
        fileName: 'bot/dialogs/order_flow.py',
        runtimeLabel: 'Python 3.12 · Aiogram 3 + Litestar',
        summary: 'Async Telegram bots with multi-step FSM dialogs, clean dependency injection, worker queues, and admin panels.',
        highlights: [
          { label: 'Core', value: 'Aiogram 3 · Taskiq' },
          { label: 'DI / ORM', value: 'Dishka · SQLAlchemy 2' },
          { label: 'Model', value: 'Webhook + Async FSM' },
        ],
        pipelineNodes: ['Telegram Update', 'Aiogram Dialog', 'Dishka Scope', 'Taskiq Queue', 'PostgreSQL'],
        codeLines: [
          {
            num: '01',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'aiogram_dialog ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'DialogManager, Window' },
            ],
          },
          {
            num: '02',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'dishka.integrations.aiogram ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'FromDishka, inject' },
            ],
          },
          { num: '03', tokens: [] },
          {
            num: '04',
            tokens: [{ text: '@inject', kind: 'fn' }],
          },
          {
            num: '05',
            tokens: [
              { text: 'async def ', kind: 'kw' },
              { text: 'confirm_order', kind: 'fn' },
              { text: '(cq, mgr: ' },
              { text: 'DialogManager', kind: 'type' },
              { text: ', repo: ' },
              { text: 'OrderRepo', kind: 'type' },
              { text: '):' },
            ],
          },
          {
            num: '06',
            tokens: [
              { text: '    order = ' },
              { text: 'await ', kind: 'kw' },
              { text: 'repo.create(cq.from_user.id, mgr.dialog_data)' },
            ],
          },
          {
            num: '07',
            tokens: [
              { text: '    await ', kind: 'kw' },
              { text: 'notify_operator_task.kiq(order.id)  ' },
              { text: '# async Taskiq worker', kind: 'cm' },
            ],
          },
          {
            num: '08',
            tokens: [
              { text: '    await ', kind: 'kw' },
              { text: 'mgr.done({' },
              { text: '"order_id"', kind: 'str' },
              { text: ': order.id})' },
            ],
          },
        ],
      },
      {
        id: 'web',
        index: '02',
        tabLabel: 'Web',
        fileName: 'api/controllers/telemetry.py',
        runtimeLabel: 'Litestar · React · TypeScript',
        summary: 'Fast web apps and APIs with typed contracts, real-time WebSockets, and responsive frontend engineering.',
        highlights: [
          { label: 'Backend', value: 'Litestar · Granian' },
          { label: 'Frontend', value: 'React · TypeScript · Vite' },
          { label: 'Contract', value: 'msgspec · OpenAPI 3.1' },
        ],
        pipelineNodes: ['React SPA', 'Nginx / TLS', 'Granian ASGI', 'Litestar', 'Redis / PG'],
        codeLines: [
          {
            num: '01',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'litestar ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'Controller, get, websocket' },
            ],
          },
          {
            num: '02',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'msgspec ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'Struct' },
            ],
          },
          { num: '03', tokens: [] },
          {
            num: '04',
            tokens: [
              { text: 'class ', kind: 'kw' },
              { text: 'MetricFrame', kind: 'type' },
              { text: '(Struct, frozen=' },
              { text: 'True', kind: 'kw' },
              { text: '):' },
            ],
          },
          {
            num: '05',
            tokens: [{ text: '    node: str; latency_ms: float; ok: bool' }],
          },
          { num: '06', tokens: [] },
          {
            num: '07',
            tokens: [
              { text: 'class ', kind: 'kw' },
              { text: 'SystemController', kind: 'type' },
              { text: '(Controller):' },
            ],
          },
          {
            num: '08',
            tokens: [
              { text: '    path = ' },
              { text: '"/api/v1/system"', kind: 'str' },
              { text: '  ' },
              { text: '# zero-overhead msgspec JSON', kind: 'cm' },
            ],
          },
        ],
      },
      {
        id: 'desktop',
        index: '03',
        tabLabel: 'Desktop',
        fileName: 'desktop/serial_bridge.py',
        runtimeLabel: 'PySide6 (Qt6) · C++ · SQLite',
        summary: 'Reliable desktop utilities for device diagnostics, data pipelines, serial telemetry, and workflow automation.',
        highlights: [
          { label: 'UI Layer', value: 'PySide6 / Qt6 · Tauri' },
          { label: 'Protocols', value: 'UART · Modbus · Sockets' },
          { label: 'Storage', value: 'SQLite WAL · Polars' },
        ],
        pipelineNodes: ['COM / USB Port', 'Worker QThread', 'Frame Parser', 'SQLite WAL', 'Qt6 UI View'],
        codeLines: [
          {
            num: '01',
            tokens: [
              { text: 'from ', kind: 'kw' },
              { text: 'PySide6.QtCore ', kind: 'type' },
              { text: 'import ', kind: 'kw' },
              { text: 'QThread, Signal' },
            ],
          },
          {
            num: '02',
            tokens: [
              { text: 'import ', kind: 'kw' },
              { text: 'serial, struct' },
            ],
          },
          { num: '03', tokens: [] },
          {
            num: '04',
            tokens: [
              { text: 'class ', kind: 'kw' },
              { text: 'TelemetryReader', kind: 'type' },
              { text: '(QThread):' },
            ],
          },
          {
            num: '05',
            tokens: [
              { text: '    packet_ready = ' },
              { text: 'Signal', kind: 'fn' },
              { text: '(float, int)  ' },
              { text: '# temp_c, rpm', kind: 'cm' },
            ],
          },
          {
            num: '06',
            tokens: [
              { text: '    def ', kind: 'kw' },
              { text: 'decode_frame', kind: 'fn' },
              { text: '(self, raw: bytes) -> ' },
              { text: 'None', kind: 'kw' },
              { text: ':' },
            ],
          },
          {
            num: '07',
            tokens: [
              { text: '        temp, rpm = struct.unpack(' },
              { text: '"<fH"', kind: 'str' },
              { text: ', raw[:' },
              { text: '6', kind: 'num' },
              { text: '])' },
            ],
          },
          {
            num: '08',
            tokens: [{ text: '        self.packet_ready.emit(temp, rpm)' }],
          },
        ],
      },
      {
        id: 'lowlevel',
        index: '04',
        tabLabel: 'ASM / MCU',
        fileName: 'firmware/crc8_x86.asm',
        runtimeLabel: 'TASM (x86) · Arduino C/C++ · AVR',
        summary: 'Close-to-the-metal understanding of memory, registers, interrupts, and embedded buses: TASM, Arduino, and ESP32.',
        highlights: [
          { label: 'Assembly', value: 'TASM · x86 Real Mode' },
          { label: 'Hardware', value: 'Arduino · ESP32 · AVR' },
          { label: 'Buses', value: 'UART · I2C · SPI · PWM' },
        ],
        pipelineNodes: ['Sensors / ADC', 'AVR / ESP32', 'CRC-8 Frame', 'UART 115200', 'Host Software'],
        codeLines: [
          {
            num: '01',
            tokens: [{ text: '; TASM x86 — fast checksum loop over DS:SI', kind: 'cm' }],
          },
          {
            num: '02',
            tokens: [
              { text: 'calc_xor ', kind: 'fn' },
              { text: 'PROC ', kind: 'kw' },
              { text: 'NEAR' },
            ],
          },
          {
            num: '03',
            tokens: [
              { text: '    xor  ', kind: 'kw' },
              { text: 'al, al          ' },
              { text: '; accumulator = 0', kind: 'cm' },
            ],
          },
          {
            num: '04',
            tokens: [{ text: '@@next:', kind: 'type' }],
          },
          {
            num: '05',
            tokens: [
              { text: '    xor  ', kind: 'kw' },
              { text: 'al, [si]        ' },
              { text: '; fold byte into AL', kind: 'cm' },
            ],
          },
          {
            num: '06',
            tokens: [
              { text: '    inc  ', kind: 'kw' },
              { text: 'si' },
            ],
          },
          {
            num: '07',
            tokens: [
              { text: '    loop ', kind: 'kw' },
              { text: '@@next          ' },
              { text: '; dec CX & branch', kind: 'cm' },
            ],
          },
          {
            num: '08',
            tokens: [{ text: '    ret', kind: 'kw' }],
          },
        ],
      },
    ],
    skillsSection: {
      title: 'Deliberate engineering toolkit',
      lead: 'Choosing sharp, well-engineered tools for each problem — from modern async Python frameworks to low-level Assembly and microcontrollers.',
      filterAll: 'All domains',
      domainLabels: {
        bots: 'Chatbots & Automation',
        web: 'Web Engineering',
        desktop: 'Applied Software',
        lowlevel: 'Low-Level & Hardware',
      },
      groups: [
        {
          id: 'python-core',
          index: '01',
          domain: 'bots',
          featured: true,
          title: 'Python & Modern Async Ecosystem',
          subtitle: 'High-throughput bots, typed APIs, clean dependency injection, and background workers without legacy bloat.',
          items: [
            { name: 'Python 3.12', note: 'typing / asyncio' },
            { name: 'Litestar', note: 'ASGI API' },
            { name: 'Aiogram 3', note: 'Telegram API' },
            { name: 'aiogram-dialog', note: 'FSM UI' },
            { name: 'Taskiq', note: 'async workers' },
            { name: 'Dishka', note: 'DI container' },
            { name: 'SQLAlchemy 2', note: 'async ORM' },
            { name: 'msgspec / Pydantic v2' },
            { name: 'Granian', note: 'Rust ASGI' },
            { name: 'uv / Ruff' },
          ],
        },
        {
          id: 'lowlevel-mcu',
          index: '02',
          domain: 'lowlevel',
          title: 'Low-Level & Microcontrollers',
          subtitle: 'Direct work with registers, memory layouts, interrupts, sensors, and serial hardware buses.',
          items: [
            { name: 'TASM (x86 Assembly)', note: 'registers / DOS' },
            { name: 'Arduino (C / C++)' },
            { name: 'ESP32 / AVR' },
            { name: 'PlatformIO' },
            { name: 'UART / I2C / SPI' },
            { name: 'C / C++', note: 'systems & algorithms' },
          ],
        },
        {
          id: 'web-frontend',
          index: '03',
          domain: 'web',
          title: 'Web Interfaces & Portals',
          subtitle: 'Responsive client applications, dashboards, landing pages, and real-time control panels.',
          items: [
            { name: 'React / TypeScript' },
            { name: 'Vite' },
            { name: 'Tailwind CSS' },
            { name: 'HTMX', note: 'lean interactivity' },
            { name: 'WebSockets / SSE' },
            { name: 'REST / OpenAPI' },
          ],
        },
        {
          id: 'applied-ops',
          index: '04',
          domain: 'desktop',
          title: 'Applied Software & Delivery',
          subtitle: 'Native-feeling desktop applications, local analytical storage, and reproducible container deployments.',
          items: [
            { name: 'PySide6 / Qt6', note: 'Desktop GUI' },
            { name: 'Tauri', note: 'lightweight desktop' },
            { name: 'Polars', note: 'fast dataframes' },
            { name: 'PostgreSQL / SQLite' },
            { name: 'Redis' },
            { name: 'Docker / Compose' },
            { name: 'Linux / Nginx / Git' },
          ],
        },
      ],
    },
    projectsSection: {
      title: 'Systems in code & architecture',
      lead: 'Representative classes of software I architect and deliver. Open any card to inspect the engineering breakdown.',
      filterAll: 'All projects',
      openCase: 'Inspect architecture',
      closeCase: 'Close',
      modalChallenge: 'Challenge',
      modalSolution: 'Architectural Solution',
      modalOutcome: 'Key Properties',
      modalStack: 'Technology Stack',
      projects: [
        {
          id: 'tg-platform',
          index: 'CASE / 01',
          domain: 'bots',
          domainLabel: 'Chatbot + Backend',
          status: 'Production',
          year: '2026',
          title: 'Telegram Order & Billing Automation Platform',
          tagline: 'Multi-step dialogs, operator roles, web admin panel, and async background delivery.',
          summary: 'Unified Telegram service for capturing client requests with real-time web dashboard sync and SLA tracking.',
          challenge: 'Handling orders across manual chats caused lost context, duplicate requests, and zero status visibility without manual manager checks.',
          solution: 'Built the bot on Aiogram 3 + aiogram-dialog with Dishka dependency injection. Offloaded notifications and retries to Taskiq workers and exposed the admin API via Litestar.',
          outcome: [
            'Windowed FSM flows with clean back-navigation and zero stuck states',
            'Idempotent webhook handling with reliable background retries',
            'Web admin dashboard with filtering, export, and role permissions',
          ],
          stack: ['Python 3.12', 'Aiogram 3', 'aiogram-dialog', 'Litestar', 'Taskiq', 'Dishka', 'PostgreSQL'],
          schematic: 'bot-hub',
        },
        {
          id: 'uart-telemetry',
          index: 'CASE / 02',
          domain: 'desktop',
          domainLabel: 'Desktop + MCU',
          status: 'Desktop',
          year: '2025',
          title: 'Arduino Telemetry & Diagnostics Desktop Suite',
          tagline: 'Applied Qt6 desktop tool for live UART packet capture, plotting, and session logging.',
          summary: 'Firmware + desktop client pair built for sensor bench testing, binary protocol debugging, and fast measurement exports.',
          challenge: 'Standard serial monitors lack binary framing, checksum verification, live multi-channel charts, and structured session archiving.',
          solution: 'Designed a compact CRC-checked binary UART protocol on Arduino paired with a multithreaded PySide6 (Qt6) desktop client storing runs in SQLite (WAL) and exporting via Polars.',
          outcome: [
            'Jitter-free 115200 baud capture decoupled from the UI thread',
            'Automatic COM-port discovery and hot reconnect recovery',
            'Sub-second CSV/Parquet export for post-test analysis',
          ],
          stack: ['Python', 'PySide6 / Qt6', 'Arduino C++', 'UART', 'SQLite WAL', 'Polars'],
          schematic: 'uart-desk',
        },
        {
          id: 'web-workspace',
          index: 'CASE / 03',
          domain: 'web',
          domainLabel: 'Web Application',
          status: 'Web App',
          year: '2025',
          title: 'Client Web Portal & Service Control Panel',
          tagline: 'Responsive SPA interface with live WebSocket state updates and typed API contracts.',
          summary: 'Focused web workspace for tracking deliverables, integration health, and operational workflows without bulky CRM overhead.',
          challenge: 'Needed a fast, mobile-ready interface with strict schema validation, live status propagation, and a minimal server footprint.',
          solution: 'Crafted the frontend in React + TypeScript + Vite and powered the backend with Litestar + Granian using msgspec serialization and WebSocket broadcasts.',
          outcome: [
            'Strongly typed frontend/backend contracts eliminating drift',
            'Instant real-time card updates and status streaming',
            'Clean Docker Compose deployment with zero-downtime restarts',
          ],
          stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Litestar', 'Granian', 'Docker'],
          schematic: 'web-ops',
        },
        {
          id: 'tasm-utils',
          index: 'CASE / 04',
          domain: 'lowlevel',
          domainLabel: 'Low-Level / TASM',
          status: 'Systems',
          year: '2024',
          title: 'Low-Level System Utilities & Algorithms in TASM (x86)',
          tagline: 'Direct register manipulation, interrupts, memory buffers, and tight loop optimization.',
          summary: 'Collection of low-level modules and engineering utilities built to master computer architecture from first principles.',
          challenge: 'Implement deterministic buffer processing and direct memory I/O without high-level runtime libraries or unnecessary overhead.',
          solution: 'Authored Turbo Assembler (TASM) routines with explicit stack frames, segment addressing, and BIOS/DOS interrupt handling.',
          outcome: [
            'Tiny binary footprint and predictable cycle-level execution',
            'Deep practical command of memory layout, stack frames, and calling conventions',
            'Directly informs performance engineering in C++ and Python services',
          ],
          stack: ['TASM', 'x86 Assembly', 'C', 'Memory Layout', 'Interrupts'],
          schematic: 'asm-core',
        },
      ],
    },
    trajectorySection: {
      title: 'Academic rigor, 3 years of shipping',
      lead: 'Combining BMSTU Software Engineering fundamentals with hands-on delivery across web, bots, and desktop software.',
      eduEyebrow: 'EDUCATION',
      eduTitle: 'BMSTU',
      eduUniversity: 'Bauman Moscow State Technical University',
      eduDepartment: 'Department of Software Engineering',
      eduDegree: 'Engineering Degree Track',
      eduNote: 'End-to-end engineering foundation: from computer architecture and x86 Assembly to software design, databases, and distributed systems.',
      eduCoursesTitle: 'Core engineering domains',
      eduCourses: [
        'Software Engineering & Architecture',
        'Algorithms & Data Structures',
        'Computer Architecture & TASM (x86)',
        'Microcontrollers & Embedded Systems',
        'Databases & Network Protocols',
      ],
      timelineEyebrow: '3 YEARS IN DEVELOPMENT',
      milestones: [
        {
          period: '2025 — Present',
          role: 'Full-cycle Chatbots, Web Services & Applied Software',
          focus: 'Product architecture & production delivery',
          description: 'End-to-end development of async Telegram ecosystems (Aiogram 3 + Taskiq), Litestar backends, modern React/TS web apps, and PySide6 desktop software.',
          tags: ['Litestar', 'Aiogram 3', 'React / TS', 'PySide6', 'Docker'],
        },
        {
          period: '2024 — 2025',
          role: 'Applied Software, Integrations & Automation',
          focus: 'Backend, desktop tooling & hardware bridges',
          description: 'Built data pipelines, integration services, UART desktop utilities for microcontrollers, and workflow automation for business tasks.',
          tags: ['Python', 'SQLAlchemy 2', 'Arduino', 'PostgreSQL', 'HTMX'],
        },
        {
          period: '2023 — 2024',
          role: 'Engineering Core & Low-Level Programming',
          focus: 'BMSTU · C/C++, TASM, Microcontrollers',
          description: 'Deep dive into algorithms, memory models, TASM x86 Assembly, Arduino hardware programming, and first production scripts and websites.',
          tags: ['TASM x86', 'C / C++', 'Arduino', 'Linux', 'Git'],
        },
      ],
    },
    principlesSection: {
      title: 'Engineering principles',
      items: [
        {
          index: '01',
          title: 'Understand the layers below',
          body: 'Hands-on work with TASM and microcontrollers keeps software transparent — I pay attention to allocations, I/O bottlenecks, and protocol overhead.',
        },
        {
          index: '02',
          title: 'Modern tools, zero hype bloat',
          body: 'I favor crisp, well-designed frameworks (Litestar, Taskiq, Dishka, TypeScript) that stay fast to build with and clean to maintain long-term.',
        },
        {
          index: '03',
          title: 'Ship for real-world reliability',
          body: 'Clear interfaces, edge-case handling, reproducible Docker setups, and readable code — built to run reliably beyond a local demo.',
        },
      ],
    },
    contactSection: {
      title: 'Have a project? Let’s talk',
      lead: 'Chatbots, websites, web applications, and custom desktop software. Reach out on Telegram or email — we will quickly align on goals and architecture.',
      availabilityLabel: 'Status',
      availabilityValue: 'Available for projects & collaboration',
      locationLabel: 'Location',
      locationValue: 'Kaluga, Russia',
      localTimeLabel: 'Local time (UTC+3)',
      formatLabel: 'Format',
      formatValue: 'Remote · Project-based · Engineering collaboration',
      directCta: 'Open Telegram',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      telegramLabel: 'Telegram',
      emailLabel: 'Email',
      note: 'Fastest way to reach me is Telegram — usually reply within the day.',
    },
    footer: {
      name: 'juslex',
      role: 'Software Engineer · Kaluga',
      backToTop: 'Top',
      copyright: 'juslex · 2026',
    },
  },
};

export const CONTACTS = {
  telegramHandle: '@juslex19',
  telegramUrl: 'https://t.me/juslex19',
  email: 'juslex01@yandex.ru',
  emailUrl: 'mailto:juslex01@yandex.ru',
};
