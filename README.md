# Практическая работа по Jest

Репозиторий содержит два проекта:

1. `project1` (корень) — повторение за преподавателем: React-компоненты `TaskInput`, `TaskItem`, `TaskList`, `App` и тесты в папке `tests`.
2. `task2-functions-project` — отдельный проект со своими тестами для функций `sum`, `multiply`, `divide`, `isEven`.

## Требования

- Node.js 18+ (рекомендуется LTS)
- npm

## Запуск тестов (Задача 1)

Находясь в корне репозитория:

```bash
npm install
npm test
```

## Запуск тестов (Задача 2)

Перейдите во второй проект:

```bash
cd task2-functions-project
npm install
npm test
```

## Структура тестов Задачи 1

- `tests/TaskInput.test.js`
- `tests/TaskItem.test.js`
- `tests/TaskList.test.js`
- `tests/App.test.js`

Во всех тестах перед каждым `expect` добавлены комментарии с пояснением используемого матчера и цели проверки.
