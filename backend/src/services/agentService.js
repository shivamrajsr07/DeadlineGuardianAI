const { generateJson, generateText } = require('./geminiService')

async function breakdownTask(title) {
  return generateJson(
    `You are the Task Breakdown Agent. Analyze "${title}", break it into subtasks, estimate duration, and suggest order.`,
    {
      summary: `A practical plan for ${title}.`,
      subtasks: ['Clarify scope', 'Split into small work blocks', 'Execute core work', 'Review and submit'],
      estimatedMinutes: 150,
      order: ['Clarify scope', 'Execute core work', 'Review quality', 'Submit before buffer expires'],
    },
  )
}

async function prioritizeTask(task, workload = []) {
  return generateJson(
    `You are the Priority Agent. Score this task using deadline, importance, and workload. Task: ${JSON.stringify(task)} Workload: ${JSON.stringify(workload)}.`,
    { priority: task.priority || 'High', rationale: 'Nearest deadline and workload pressure make this important now.' },
  )
}

async function smartSchedule({ calendar = [], tasks = [], availableHours = 4 }) {
  return generateJson(
    `You are the Smart Scheduler. Build a daily schedule from calendar=${JSON.stringify(calendar)}, tasks=${JSON.stringify(tasks)}, availableHours=${availableHours}.`,
    {
      schedule: tasks.slice(0, 4).map((task, index) => ({
        taskId: task.id,
        title: task.title,
        start: `${9 + index * 2}:00`,
        durationMinutes: task.estimatedMinutes || 60,
      })),
    },
  )
}

async function recoverMissedTasks(tasks = []) {
  const missed = tasks.filter((task) => task.status !== 'completed' && task.deadline && new Date(task.deadline) < new Date())
  return generateJson(
    `You are the Recovery Agent. Detect failures, reschedule missed tasks, reprioritize all tasks, and provide dashboard updates. Tasks: ${JSON.stringify(tasks)}.`,
    {
      missedCount: missed.length,
      actions: ['Move missed critical tasks to the next focus block', 'Lower non-urgent work by one slot', 'Add reminder 45 minutes before the new deadline'],
      reprioritizedTasks: tasks.map((task) => ({ ...task, priority: missed.some((item) => item.id === task.id) ? 'Critical' : task.priority })),
    },
  )
}

async function assistantReply({ message, history = [], tasks = [] }) {
  return generateText(
    `You are Deadline Guardian AI, an autonomous Chief of Staff. Message: ${message}. History: ${JSON.stringify(history.slice(-8))}. Tasks: ${JSON.stringify(tasks)}. Give concise actionable advice.`,
    'Protect the nearest critical deadline first. Break it into a 25-minute setup block, a 75-minute execution block, and a 15-minute review buffer. Reschedule lower priority work after that.',
  )
}

module.exports = { breakdownTask, prioritizeTask, smartSchedule, recoverMissedTasks, assistantReply }
