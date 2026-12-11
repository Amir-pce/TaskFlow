import { store } from './state/store.js';
import { authService } from './services/authService.js';
import { shellTemplate, authTemplate } from './components/layout.js';
import { taskModalTemplate } from './components/taskModal.js';
import { showToast } from './components/toast.js';
import { $, $$, clamp } from './utils/dom.js';
import { drawLineChart, drawPieChart, drawBarChart } from './components/charts.js';
import { dashboardView, tasksView, taskDetailView, calendarView, analyticsView, settingsView, profileView, metrics } from './pages/views.js';

class TaskFlowApp {
  constructor(root) {
    this.root = root;
    this.draggedTaskId = null;
    this.route = this.parseRoute();
    this.render = this.render.bind(this);
  }

  async init() {
    await store.init();
    window.addEventListener('hashchange', () => { this.route = this.parseRoute(); this.render(); });
    store.addEventListener('change', this.render);
    document.addEventListener('click', event => this.handleClick(event));
    document.addEventListener('input', event => this.handleInput(event));
    document.addEventListener('change', event => this.handleChange(event));
    document.addEventListener('submit', event => this.handleSubmit(event));
    document.addEventListener('dragstart', event => this.handleDragStart(event));
    document.addEventListener('dragover', event => this.handleDragOver(event));
    document.addEventListener('dragleave', event => this.handleDragLeave(event));
    document.addEventListener('drop', event => this.handleDrop(event));
    this.render();
  }

  parseRoute() {
    const [name = 'dashboard', id] = location.hash.replace(/^#\/?/, '').split('/');
    return { name: name || 'dashboard', id };
  }

  viewForRoute(state) {
    switch (this.route.name) {
      case 'tasks': return this.route.id ? taskDetailView(state, this.route.id) : tasksView(state);
      case 'calendar': return calendarView(state);
      case 'analytics': return analyticsView(state);
      case 'settings': return settingsView(state);
      case 'profile': return profileView(state);
      default: return dashboardView(state);
    }
  }

  render() {
    const state = store.snapshot;
    if (['login', 'register'].includes(this.route.name)) {
      this.root.innerHTML = authTemplate({ mode: this.route.name });
      return;
    }
    if (!authService.isAuthenticated()) { location.hash = '#/login'; return; }
    const active = this.route.name === 'tasks' ? 'tasks' : this.route.name;
    this.root.innerHTML = shellTemplate({ user: state.user, active, content: this.viewForRoute(state) });
    const globalSearch = $('#global-search');
    if (globalSearch) globalSearch.value = state.search;
    this.syncFilters(state);
    this.afterPaint(state);
  }

  syncFilters(state) {
    $$('[data-filter]').forEach(select => { select.value = state.filters[select.dataset.filter]; });
    const lang = $('[data-setting-select="language"]');
    if (lang) lang.value = state.settings.language;
    const themeIcon = $('[data-theme-icon]');
    if (themeIcon) themeIcon.textContent = state.settings.theme === 'dark' ? '☀' : '☾';
  }

  afterPaint(state) {
    requestAnimationFrame(() => {
      this.animateCounters();
      if ($('#productivity-chart')) drawLineChart($('#productivity-chart'), [42, 50, 46, 62, 70, 76, metrics(state.tasks).avg]);
      if ($('#pie-chart')) {
        const m = metrics(state.tasks);
        drawPieChart($('#pie-chart'), [
          { value: m.done, color: '#22c55e' }, { value: Math.max(m.pending, 1), color: '#6d5dfc' }
        ]);
      }
      if ($('#line-chart')) drawLineChart($('#line-chart'), [35, 44, 51, 48, 66, 70, 82, 79, 88]);
      if ($('#bar-chart')) drawBarChart($('#bar-chart'));
    });
  }

  animateCounters() {
    $$('[data-count]').forEach(el => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target) || el.dataset.animated) return;
      el.dataset.animated = 'true';
      const suffix = el.textContent.includes('%') ? '%' : '';
      let start = 0;
      const step = () => {
        start += Math.max(1, Math.ceil(target / 24));
        el.textContent = `${Math.min(start, target)}${suffix}`;
        if (start < target) requestAnimationFrame(step);
      };
      step();
    });
  }

  async handleSubmit(event) {
    const authForm = event.target.closest('#auth-form');
    const taskForm = event.target.closest('#task-form');
    if (authForm) {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(authForm));
      if (this.route.name === 'register') await authService.register({ name: data.name, email: data.email });
      else await authService.login(data.email);
      showToast('Welcome to TaskFlow Pro', 'Your workspace is ready.');
      location.hash = '#/dashboard';
    }
    if (taskForm) {
      event.preventDefault();
      const form = Object.fromEntries(new FormData(taskForm));
      const payload = { ...form, progress: clamp(form.progress), labels: String(form.labels || '').split(',').map(x => x.trim()).filter(Boolean) };
      const id = taskForm.dataset.id;
      if (id) await store.updateTask(id, payload); else await store.createTask(payload);
      this.closeModal();
      showToast(id ? 'Task updated' : 'Task created', payload.title);
    }
  }

  handleClick(event) {
    const menuToggle = event.target.closest('[data-menu-toggle]');
    if (menuToggle) document.body.classList.toggle('nav-open');
    if (event.target.closest('[data-close-sidebar], .nav-link')) document.body.classList.remove('nav-open');
    const themeToggle = event.target.closest('[data-theme-toggle]');
    if (themeToggle) store.updateSettings({ theme: store.snapshot.settings.theme === 'dark' ? 'light' : 'dark' });
    if (event.target.closest('[data-open-task-modal]')) this.openTaskModal();
    const edit = event.target.closest('[data-edit-task]');
    if (edit) this.openTaskModal(edit.dataset.editTask);
    const del = event.target.closest('[data-delete-task]');
    if (del) this.deleteTask(del.dataset.deleteTask);
    if (event.target.dataset.modalClose !== undefined) this.closeModal();
    if (event.target.closest('[data-profile-edit]')) showToast('Profile editing ready', 'Connect this action to your profile API endpoint later.');
  }

  handleInput(event) {
    if (event.target.matches('#global-search, [data-search-input]')) store.setSearch(event.target.value);
  }

  handleChange(event) {
    const filter = event.target.closest('[data-filter]');
    if (filter) store.setFilters({ [filter.dataset.filter]: filter.value });
    const setting = event.target.closest('[data-setting]');
    if (setting) {
      const key = setting.dataset.setting;
      store.updateSettings({ [key]: key === 'theme' ? (setting.checked ? 'dark' : 'light') : setting.checked });
      showToast('Settings saved', 'Preferences persisted in localStorage.');
    }
    const lang = event.target.closest('[data-setting-select="language"]');
    if (lang) store.updateSettings({ language: lang.value });
  }

  async openTaskModal(id) {
    const task = id ? store.snapshot.tasks.find(t => t.id === id) : {};
    document.body.insertAdjacentHTML('beforeend', taskModalTemplate(task));
    if (task?.id) {
      $('#task-status').value = task.status;
      $('#task-priority').value = task.priority;
    }
  }
  closeModal() { $('.modal-backdrop')?.remove(); }
  async deleteTask(id) { await store.deleteTask(id); showToast('Task deleted', 'The task was removed from your board.'); }

  handleDragStart(event) {
    const card = event.target.closest('.task-card');
    if (!card) return;
    this.draggedTaskId = card.dataset.taskId;
    card.classList.add('dragging');
    event.dataTransfer.effectAllowed = 'move';
  }
  handleDragOver(event) {
    const column = event.target.closest('.kanban-column');
    if (!column || !this.draggedTaskId) return;
    event.preventDefault();
    column.classList.add('drag-over');
  }
  handleDragLeave(event) { event.target.closest('.kanban-column')?.classList.remove('drag-over'); }
  async handleDrop(event) {
    const column = event.target.closest('.kanban-column');
    if (!column || !this.draggedTaskId) return;
    event.preventDefault();
    await store.updateTask(this.draggedTaskId, { status: column.dataset.status, progress: column.dataset.status === 'done' ? 100 : undefined });
    this.draggedTaskId = null;
    $$('.drag-over').forEach(el => el.classList.remove('drag-over'));
    showToast('Task moved', `Status changed to ${column.dataset.status}.`);
  }
}

const app = new TaskFlowApp(document.getElementById('app'));
app.init().catch(error => {
  console.error(error);
  showToast('Application error', error.message, 'error');
});
