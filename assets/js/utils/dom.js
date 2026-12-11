export const $ = (selector, scope = document) => scope.querySelector(selector);
export const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
export const formatDate = date => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));
export const daysUntil = date => Math.ceil((new Date(date) - new Date()) / 86400000);
export const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, Number(value) || 0));
export const statusLabel = status => ({ todo: 'To do', 'in-progress': 'In progress', done: 'Completed' }[status] || status);
export const icon = name => ({ dashboard:'⌘', tasks:'✓', calendar:'◇', analytics:'◌', settings:'⚙', profile:'◎', logout:'↺', bell:'◔', plus:'+', search:'⌕', moon:'☾', sun:'☀', edit:'✎', trash:'⌫', close:'×', check:'✓' }[name] || '•');
export const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[char]));
