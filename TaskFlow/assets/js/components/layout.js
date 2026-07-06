import { icon, escapeHtml } from '../utils/dom.js';

export const routes = [
  ['dashboard', 'Dashboard', 'dashboard'], ['tasks', 'My Tasks', 'tasks'], ['calendar', 'Calendar', 'calendar'], ['analytics', 'Analytics', 'analytics'], ['settings', 'Settings', 'settings'], ['profile', 'Profile', 'profile']
];

export function shellTemplate({ user, active, content }) {
  return `<div class="sidebar-overlay" data-close-sidebar></div><div class="shell">
    <aside class="sidebar" aria-label="Primary navigation">
      <a class="brand" href="#/dashboard" aria-label="TaskFlow Pro Home"><span class="brand-logo">◆</span><span><h1 class="brand-title">TaskFlow Pro</h1><p class="brand-subtitle">Plan. Focus. Ship.</p></span></a>
      <nav class="nav-section"><p class="nav-label">Workspace</p><ul class="nav-list">${routes.map(([path,label,ico]) => `<li><a class="nav-link ${active === path ? 'active' : ''}" href="#/${path}"><span><span class="nav-icon">${icon(ico)}</span>${label}</span></a></li>`).join('')}</ul></nav>
      <section class="sidebar-card" aria-label="Weekly focus"><div class="progress-ring">74%</div><strong>Weekly Focus</strong><p class="card-subtitle">You are ahead of last week by 12%. Keep the momentum flowing.</p></section>
      <nav class="nav-section"><ul class="nav-list"><li><a class="nav-link" href="#/login"><span><span class="nav-icon">${icon('logout')}</span>Logout</span></a></li></ul></nav>
    </aside>
    <main class="main">
      <header class="topbar"><button class="mobile-menu-button" data-menu-toggle aria-label="Open menu">☰</button><label class="search-shell"><span class="search-icon">${icon('search')}</span><input id="global-search" type="search" placeholder="Search tasks, labels, projects…" autocomplete="off"></label><div class="topbar-actions"><button class="icon-button" data-theme-toggle aria-label="Toggle theme"><span data-theme-icon>${icon('moon')}</span></button><button class="icon-button" aria-label="Notifications">${icon('bell')}<span class="notification-dot"></span></button><a class="user-chip" href="#/profile"><span class="avatar">${escapeHtml((user?.name || 'A').slice(0,1))}</span><span><strong>${escapeHtml(user?.name || 'Alex')}</strong><br><small>${escapeHtml(user?.role || 'Lead')}</small></span></a></div></header>
      <section id="page-root" class="page">${content}</section>
    </main>
  </div>`;
}

export function authTemplate({ mode }) {
  const isRegister = mode === 'register';
  return `<main class="auth-layout"><section class="auth-hero"><div><a class="brand" href="#/dashboard"><span class="brand-logo">◆</span><span><h1 class="brand-title">TaskFlow Pro</h1><p class="brand-subtitle" style="color:rgba(255,255,255,.72)">Premium productivity suite</p></span></a><h1>${isRegister ? 'Build your execution system.' : 'Welcome back to focused work.'}</h1><p>Glassmorphic boards, analytics, calendar planning and task intelligence wrapped in a senior-level vanilla JavaScript architecture.</p></div><div class="floating-preview"><article class="preview-card"><strong>Today</strong><p>8 focused tasks · 3 deadlines</p></article><article class="preview-card"><strong>Velocity</strong><p>92% productivity score</p></article></div></section><section class="auth-panel"><form class="card auth-card card-inner" id="auth-form"><p class="eyebrow">${isRegister ? 'Create account' : 'Secure login'}</p><h2>${isRegister ? 'Start planning beautifully.' : 'Sign in to TaskFlow.'}</h2><p>${isRegister ? 'Create a local demo profile ready for future JWT authentication.' : 'Use any email to enter the portfolio demo workspace.'}</p>${isRegister ? '<div class="form-group"><label for="name">Full name</label><input class="input" id="name" required placeholder="Alex Morgan"></div>' : ''}<div class="form-group"><label for="email">Email address</label><input class="input" id="email" type="email" required placeholder="alex@company.com"></div><div class="form-group"><label for="password">Password</label><input class="input" id="password" type="password" required placeholder="••••••••"></div><button class="button primary" type="submit">${isRegister ? 'Create workspace' : 'Enter dashboard'}</button><p class="auth-links">${isRegister ? 'Already have an account?' : 'New to TaskFlow?'} <a href="#/${isRegister ? 'login' : 'register'}">${isRegister ? 'Login' : 'Register'}</a></p></form></section></main>`;
}
