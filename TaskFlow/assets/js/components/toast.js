import { icon } from '../utils/dom.js';
export function showToast(title, message = '', type = 'success') {
  const region = document.getElementById('toast-region');
  const toast = document.createElement('article');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${type === 'error' ? '!' : icon('check')}</span><div><strong>${title}</strong><p>${message}</p></div>`;
  region.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(18px)'; setTimeout(() => toast.remove(), 220); }, 3200);
}
