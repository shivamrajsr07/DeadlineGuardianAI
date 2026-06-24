# Firestore Schema

## users
- `uid`: string
- `displayName`: string
- `email`: string
- `photoURL`: string
- `preferences`: object `{ theme, notifications, workingHours }`
- `createdAt`: timestamp
- `updatedAt`: timestamp

## tasks
- `userId`: string
- `title`: string
- `notes`: string
- `category`: string
- `priority`: `Critical | High | Medium | Low`
- `status`: `todo | in-progress | completed`
- `progress`: number
- `deadline`: ISO string or timestamp
- `estimatedMinutes`: number
- `subtasks`: array
- `createdAt`: timestamp
- `updatedAt`: timestamp

## schedules
- `userId`: string
- `date`: ISO string
- `availableHours`: number
- `plan`: array `{ taskId, title, start, durationMinutes }`
- `createdAt`: timestamp
- `updatedAt`: timestamp

## analytics
- `userId`: string
- `weekStart`: ISO string
- `completedTasks`: number
- `missedTasks`: number
- `focusHours`: number
- `successRate`: number
- `productivityScore`: number

## chatHistory
- `userId`: string
- `message`: string
- `reply`: string
- `history`: array
- `createdAt`: timestamp

## notifications
- `userId`: string
- `type`: `deadline | overdue | ai-reminder | schedule | recovery`
- `title`: string
- `body`: string
- `read`: boolean
- `scheduledFor`: timestamp
- `createdAt`: timestamp
