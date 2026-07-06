import { apiService } from './apiService.js';
import { seedTasks } from '../data/sampleData.js';

export class TaskService {
  constructor(api = apiService) { this.api = api; this.key = 'tasks'; }
  async list() { await this.api.request('/tasks'); return this.api.readCollection(this.key, seedTasks); }
  async get(id) { const tasks = await this.list(); return tasks.find(task => task.id === id); }
  async create(task) {
    const tasks = await this.list();
    const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'todo', progress: 0, labels: [], ...task };
    this.api.writeCollection(this.key, [record, ...tasks]);
    return record;
  }
  async update(id, patch) {
    const tasks = await this.list();
    const cleanPatch = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const updated = tasks.map(task => task.id === id ? { ...task, ...cleanPatch, updatedAt: new Date().toISOString() } : task);
    this.api.writeCollection(this.key, updated);
    return updated.find(task => task.id === id);
  }
  async delete(id) { const tasks = await this.list(); this.api.writeCollection(this.key, tasks.filter(task => task.id !== id)); return true; }
  async seedIfEmpty() { if (!localStorage.getItem(`${this.api.namespace}:${this.key}`)) this.api.writeCollection(this.key, seedTasks); return this.list(); }
}

export const taskService = new TaskService();
