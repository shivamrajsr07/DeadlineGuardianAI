export const demoTasks = [
  {
    id: 'task-1',
    title: 'Finish DSA assignment',
    category: 'Study',
    priority: 'Critical',
    status: 'in-progress',
    progress: 68,
    notes: 'Trees, heaps, and dynamic programming set.',
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 7).toISOString(),
    estimatedMinutes: 150,
  },
  {
    id: 'task-2',
    title: 'Prepare pitch deck',
    category: 'Work',
    priority: 'High',
    status: 'todo',
    progress: 30,
    notes: 'Tighten problem statement and demo flow.',
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 30).toISOString(),
    estimatedMinutes: 120,
  },
  {
    id: 'task-3',
    title: 'Review Firebase security rules',
    category: 'Engineering',
    priority: 'Medium',
    status: 'completed',
    progress: 100,
    notes: 'Check user scoped reads and writes.',
    deadline: new Date(Date.now() - 1000 * 60 * 60 * 9).toISOString(),
    estimatedMinutes: 60,
  },
]

export const activity = [
  { day: 'Mon', completed: 4, focus: 3.5, missed: 0 },
  { day: 'Tue', completed: 2, focus: 2.2, missed: 1 },
  { day: 'Wed', completed: 5, focus: 4.1, missed: 0 },
  { day: 'Thu', completed: 3, focus: 3.4, missed: 0 },
  { day: 'Fri', completed: 6, focus: 5.2, missed: 1 },
  { day: 'Sat', completed: 2, focus: 2.6, missed: 0 },
  { day: 'Sun', completed: 4, focus: 3.8, missed: 0 },
]

export const testimonials = [
  ['Aarav S.', 'It feels like a Chief of Staff that knows when I am drifting.'],
  ['Meera P.', 'The recovery plan saved my exam week after one missed block.'],
  ['Dev Team Lead', 'Finally a task app that treats deadlines as living systems.'],
]
