import { authService } from '../services/authService.js';
import { taskService } from '../services/taskService.js';

export class Store extends EventTarget {
  constructor() { super(); this.state = { user: null, settings: authService.getSettings(), tasks: [], search: '', filters: { status: 'all', priority: 'all', sort: 'dueDate' } }; }
  get snapshot() { return structuredClone(this.state); }
  async init() { this.state.user = await authService.currentUser(); this.state.tasks = await taskService.seedIfEmpty(); this.applyTheme(); this.emit(); }
  emit() { this.dispatchEvent(new CustomEvent('change', { detail: this.snapshot })); }
  applyTheme() { document.documentElement.dataset.theme = this.state.settings.theme || 'light'; }
  setSearch(search) { this.state.search = search; this.emit(); }
  setFilters(filters) { this.state.filters = { ...this.state.filters, ...filters }; this.emit(); }
  async createTask(task) { const record = await taskService.create(task); this.state.tasks = await taskService.list(); this.emit(); return record; }
  async updateTask(id, patch) { const record = await taskService.update(id, patch); this.state.tasks = await taskService.list(); this.emit(); return record; }
  async deleteTask(id) { await taskService.delete(id); this.state.tasks = await taskService.list(); this.emit(); }
  async updateUser(patch) { this.state.user = { ...this.state.user, ...patch }; localStorage.setItem('taskflow_pro:user', JSON.stringify(this.state.user)); this.emit(); }
  updateSettings(patch) { this.state.settings = authService.saveSettings(patch); this.applyTheme(); this.emit(); }
}
export const store = new Store();
