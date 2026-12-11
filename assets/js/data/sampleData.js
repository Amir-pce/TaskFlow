export const seedUser = {
  id: 'usr-001',
  name: 'Alex Morgan',
  email: 'alex@taskflow.pro',
  role: 'Product Design Lead',
  language: 'English',
  avatar: '',
  company: 'Northstar Labs',
  timezone: 'UTC+02:00'
};

export const seedSettings = {
  theme: 'light',
  language: 'English',
  emailNotifications: true,
  pushNotifications: true,
  weeklyDigest: true,
  compactMode: false
};

export const seedTasks = [
  { id: 'tsk-001', title: 'Design onboarding flow', description: 'Create a polished first-run experience with empty states, tooltips, and success metrics.', status: 'todo', category: 'Design', priority: 'high', dueDate: '2026-07-10', progress: 20, labels: ['UX', 'Mobile'], createdAt: '2026-07-01T09:00:00.000Z' },
  { id: 'tsk-002', title: 'API contract review', description: 'Validate task endpoints for future ASP.NET Core Web API integration and JWT claim mapping.', status: 'in-progress', category: 'Engineering', priority: 'medium', dueDate: '2026-07-08', progress: 68, labels: ['API', 'Backend'], createdAt: '2026-07-02T11:30:00.000Z' },
  { id: 'tsk-003', title: 'Launch analytics dashboard', description: 'Ship monthly productivity insights, completion ratios, and trend lines for leadership.', status: 'in-progress', category: 'Analytics', priority: 'high', dueDate: '2026-07-14', progress: 55, labels: ['Charts', 'KPIs'], createdAt: '2026-07-03T13:10:00.000Z' },
  { id: 'tsk-004', title: 'Prepare stakeholder demo', description: 'Assemble a five-minute demo script covering dashboard, task board, calendar and settings.', status: 'todo', category: 'Business', priority: 'medium', dueDate: '2026-07-12', progress: 10, labels: ['Demo'], createdAt: '2026-07-04T08:20:00.000Z' },
  { id: 'tsk-005', title: 'Refine keyboard accessibility', description: 'Audit interactive elements, focus states, semantic landmarks and screen reader labels.', status: 'done', category: 'Quality', priority: 'high', dueDate: '2026-07-05', progress: 100, labels: ['A11y'], createdAt: '2026-06-28T15:00:00.000Z' },
  { id: 'tsk-006', title: 'Create notification copy', description: 'Write friendly messages for task updates, mentions, overdue warnings and weekly digest.', status: 'done', category: 'Content', priority: 'low', dueDate: '2026-07-03', progress: 100, labels: ['Copy'], createdAt: '2026-06-25T10:00:00.000Z' },
  { id: 'tsk-007', title: 'Polish dark mode tokens', description: 'Balance contrast, shadows and translucent surfaces across all premium glassmorphism views.', status: 'todo', category: 'Design', priority: 'low', dueDate: '2026-07-16', progress: 35, labels: ['Theme'], createdAt: '2026-07-05T10:00:00.000Z' }
];
