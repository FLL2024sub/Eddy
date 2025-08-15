// Mock data for frontend development
export const mockTimers = [
  {
    id: '1',
    name: 'Work Session',
    type: 'pomodoro',
    duration: 25 * 60,
    timeRemaining: 15 * 60,
    isActive: true,
    isPaused: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Exercise Timer',
    type: 'countdown',
    duration: 30 * 60,
    timeRemaining: 30 * 60,
    isActive: false,
    isPaused: false,
    createdAt: new Date().toISOString()
  }
];

export const mockEvents = [
  {
    id: '1',
    title: 'Team Meeting',
    description: 'Weekly team sync',
    start: new Date(2025, 0, 15, 10, 0),
    end: new Date(2025, 0, 15, 11, 0),
    category: 'work',
    color: '#3b82f6'
  },
  {
    id: '2',
    title: 'Doctor Appointment',
    description: 'Annual checkup',
    start: new Date(2025, 0, 16, 14, 30),
    end: new Date(2025, 0, 16, 15, 30),
    category: 'personal',
    color: '#ef4444'
  },
  {
    id: '3',
    title: 'Project Deadline',
    description: 'Submit final report',
    start: new Date(2025, 0, 20, 17, 0),
    end: new Date(2025, 0, 20, 17, 0),
    category: 'work',
    color: '#f59e0b'
  }
];

export const mockTasks = [
  {
    id: '1',
    title: 'Complete project proposal',
    description: 'Write the Q1 project proposal for the marketing campaign',
    completed: false,
    priority: 'high',
    category: 'work',
    dueDate: new Date(2025, 0, 18),
    createdAt: new Date().toISOString(),
    tags: ['urgent', 'marketing']
  },
  {
    id: '2',
    title: 'Buy groceries',
    description: 'Milk, bread, eggs, vegetables',
    completed: true,
    priority: 'medium',
    category: 'personal',
    dueDate: new Date(2025, 0, 15),
    createdAt: new Date().toISOString(),
    tags: ['shopping']
  },
  {
    id: '3',
    title: 'Call mom',
    description: 'Weekly check-in call',
    completed: false,
    priority: 'low',
    category: 'personal',
    dueDate: new Date(2025, 0, 17),
    createdAt: new Date().toISOString(),
    tags: ['family']
  },
  {
    id: '4',
    title: 'Review code changes',
    description: 'Review the new authentication module',
    completed: false,
    priority: 'high',
    category: 'work',
    dueDate: new Date(2025, 0, 16),
    createdAt: new Date().toISOString(),
    tags: ['development', 'review']
  }
];

export const mockCategories = [
  { id: '1', name: 'Work', color: '#3b82f6', icon: 'briefcase' },
  { id: '2', name: 'Personal', color: '#ef4444', icon: 'user' },
  { id: '3', name: 'Health', color: '#10b981', icon: 'heart' },
  { id: '4', name: 'Learning', color: '#8b5cf6', icon: 'book' }
];

export const mockStats = {
  tasksCompleted: 24,
  tasksTotal: 31,
  pomodoroSessions: 12,
  totalFocusTime: 6 * 60 * 60, // 6 hours in seconds
  upcomingEvents: 3,
  overdueTransformation: 2
};