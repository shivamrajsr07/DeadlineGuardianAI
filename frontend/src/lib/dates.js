export function formatDate(value) {
  if (!value) return 'No deadline'
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

export function isOverdue(task) {
  return task.status !== 'completed' && task.deadline && new Date(task.deadline) < new Date()
}

export function daysUntil(value) {
  const delta = new Date(value).getTime() - Date.now()
  return Math.ceil(delta / 86400000)
}
