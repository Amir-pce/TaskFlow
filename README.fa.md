# TaskFlow Pro

TaskFlow Pro is a premium portfolio-level task management web application inspired by Notion, Trello, Todoist, and Linear. It is built with **HTML5**, **CSS3**, and **Vanilla JavaScript ES6 modules only**—no React, Vue, Angular, Bootstrap, Tailwind, or CSS framework.

## Project Goals

- Present a senior-level UI/UX dashboard suitable for a professional portfolio.
- Demonstrate scalable static front-end architecture that can later connect to ASP.NET Core Web API, SQL Server, and JWT authentication.
- Provide complete task CRUD, kanban drag-and-drop, analytics, calendar, profile, settings, local persistence, dark/light themes, micro-interactions, and responsive layouts.

## Currently Completed Features

### Pages / Views

- Login
- Register
- Dashboard
- My Tasks
- Task Details
- Calendar
- Analytics
- Settings
- Profile

### Dashboard

- Welcome section
- Statistics cards with animated counters
- Vanilla canvas productivity chart
- Recent tasks
- Upcoming deadlines
- Weekly progress
- Global search bar
- Notification button
- User avatar chip

### Tasks

- Create task
- Edit task
- Delete task
- Drag and drop between To do, In progress, and Completed columns
- Categories
- Priority levels
- Due dates
- Progress percentage
- Labels
- Search
- Filter by status and priority
- Sort by due date or priority
- Task detail route

### Analytics

- Pie chart rendered with Canvas API
- Line chart rendered with Canvas API
- Bar chart rendered with Canvas API
- Productivity percentage
- Completed tasks
- Pending tasks
- Monthly statistics section

### Settings

- Dark mode / light mode
- Language selector
- Profile-related settings layout
- Password section placeholder for backend integration
- Notification toggles
- Preferences persisted with localStorage

### UI / UX

- Glassmorphism surfaces
- Soft shadows
- Gradient backgrounds
- Sticky sidebar
- Sticky topbar
- Responsive mobile navigation
- Loading shell
- Toast notifications
- Custom scrollbar
- Smooth page transitions
- Hover glow effects
- Floating preview cards
- Card expansion / scale interactions
- CSS animations: fade in, slide up, scale, ripple, floating cards, shimmer skeleton support
- Semantic HTML landmarks and accessible labels

## Functional Entry URIs

The main application entry is:

- `index.html`

Hash-based SPA routes:

- `index.html#/login`
- `index.html#/register`
- `index.html#/dashboard`
- `index.html#/tasks`
- `index.html#/tasks/{taskId}`
- `index.html#/calendar`
- `index.html#/analytics`
- `index.html#/settings`
- `index.html#/profile`

Convenience redirect pages:

- `pages/login.html` → `../index.html#/login`
- `pages/register.html` → `../index.html#/register`
- `pages/dashboard.html` → `../index.html#/dashboard`
- `pages/tasks.html` → `../index.html#/tasks`
- `pages/calendar.html` → `../index.html#/calendar`
- `pages/analytics.html` → `../index.html#/analytics`
- `pages/settings.html` → `../index.html#/settings`
- `pages/profile.html` → `../index.html#/profile`

## Complete Project Architecture / Folder Structure

```text
TaskFlow Pro/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   ├── tokens.css        # Design tokens, theme variables, gradients
│   │   ├── base.css          # Reset, body styles, accessibility, animations
│   │   ├── layout.css        # App shell, sidebar, topbar, grids, auth layout
│   │   ├── components.css    # Cards, buttons, forms, kanban, modal, toast
│   │   ├── pages.css         # Dashboard, analytics, calendar, settings, profile
│   │   └── responsive.css    # Tablet and mobile breakpoints
│   ├── icons/
│   │   └── taskflow.svg      # SVG favicon / brand icon
│   ├── images/
│   │   └── README.md
│   └── js/
│       ├── app.js            # Application bootstrap, routing, event delegation
│       ├── components/
│       │   ├── charts.js     # Vanilla canvas line, pie, and bar charts
│       │   ├── layout.js     # App shell, sidebar, topbar, auth templates
│       │   ├── skeleton.js   # Skeleton loader template
│       │   ├── taskCard.js   # Reusable task card template
│       │   ├── taskModal.js  # Create/edit task modal template
│       │   └── toast.js      # Toast notification system
│       ├── data/
│       │   └── sampleData.js # Seed user, settings, and tasks
│       ├── pages/
│       │   └── views.js      # View templates for all app pages
│       ├── services/
│       │   ├── apiService.js # Future backend-ready service abstraction
│       │   ├── authService.js# Local demo auth, future JWT-ready boundary
│       │   └── taskService.js# Task CRUD service with localStorage persistence
│       ├── state/
│       │   └── store.js      # Central state store using EventTarget
│       └── utils/
│           └── dom.js        # DOM helpers, date formatting, escaping, icons
├── pages/                    # Redirect entry pages
├── components/               # Reserved for future HTML component documentation
└── images/                   # Reserved for optimized product imagery
```

## UI Design Explanation

TaskFlow Pro uses a minimal premium dashboard aesthetic:

- **Visual language:** frosted glass cards, translucent navigation, rounded corners, subtle borders, and layered radial gradients.
- **Typography:** Inter font, tight heading letter spacing, strong hierarchy, muted explanatory text.
- **Color system:** theme tokens define primary violet, cyan, green, warning, and danger accents. Dark mode uses deep slate surfaces with reduced-glare shadows.
- **Interaction model:** all task actions are reachable through direct buttons and event delegation. Drag-and-drop updates task status instantly and persists in localStorage.
- **Responsiveness:** desktop uses a sticky sidebar and spacious dashboard grid. Tablet/mobile collapses navigation into an off-canvas sidebar and stacks content progressively.
- **Accessibility:** semantic landmarks, aria labels, keyboard-visible focus rings, contrast-conscious theme colors, and reduced-motion support.

## Step-by-Step Implementation Summary

1. Created a semantic HTML app shell in `index.html` with modular CSS and JavaScript imports.
2. Added redirect pages under `pages/` so every requested page has a direct static entry.
3. Built a design-token system in `tokens.css` for light/dark mode, colors, radii, shadows, and gradients.
4. Split CSS into base, layout, reusable components, page-specific styles, and responsive overrides.
5. Implemented a Vanilla JS SPA router using hash routes.
6. Implemented reusable template modules for layout, task cards, modals, toasts, skeletons, and charts.
7. Implemented `ApiService`, `AuthService`, and `TaskService` boundaries so backend integration can be swapped in later.
8. Implemented a central `Store` class with `EventTarget` for state updates and reactive rendering.
9. Added task CRUD, kanban drag-and-drop, filters, search, sorting, localStorage persistence, dark mode, and settings persistence.
10. Tested the app in a headless browser with console capture; no JavaScript console errors were reported.

## Data Models and Storage Services

### Local Storage Namespace

The demo uses `localStorage` with the `taskflow_pro` namespace:

- `taskflow_pro:tasks`
- `taskflow_pro:user`
- `taskflow_pro:settings`
- `taskflow_pro:session`

### Task Model

```js
{
  id: string,
  title: string,
  description: string,
  status: 'todo' | 'in-progress' | 'done',
  category: string,
  priority: 'low' | 'medium' | 'high',
  dueDate: 'YYYY-MM-DD',
  progress: number,
  labels: string[],
  createdAt: string,
  updatedAt?: string
}
```

### User Model

```js
{
  id: string,
  name: string,
  email: string,
  role: string,
  avatar: string,
  company: string,
  timezone: string
}
```

### Settings Model

```js
{
  theme: 'light' | 'dark',
  language: string,
  emailNotifications: boolean,
  pushNotifications: boolean,
  weeklyDigest: boolean,
  compactMode: boolean
}
```

## Future Backend Integration

The application is intentionally structured so API integration can be added without rewriting UI code.

Recommended backend target:

- ASP.NET Core Web API
- SQL Server
- JWT Authentication / Refresh Tokens
- REST endpoints for tasks, users, analytics, settings, notifications

Integration points:

- Replace local behavior inside `assets/js/services/apiService.js` with a real `baseUrl`.
- Update `authService.js` to call login/register endpoints and store JWT securely according to company policy.
- Update `taskService.js` to call REST endpoints for list/get/create/update/delete.
- Add server-provided analytics endpoints and feed chart components with returned data.

Potential REST routes:

- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/users/me`
- `GET /api/tasks`
- `GET /api/tasks/{id}`
- `POST /api/tasks`
- `PUT /api/tasks/{id}`
- `PATCH /api/tasks/{id}`
- `DELETE /api/tasks/{id}`
- `GET /api/analytics/productivity`
- `GET /api/settings`
- `PUT /api/settings`

## Public URLs

- Production URL: Not published from this workspace yet.
- API endpoints: No live backend API is connected. The current demo uses localStorage and service abstractions.

To deploy your website and make it live, use the **Publish tab** in the project environment.

## Features Not Yet Implemented

- Real server-side authentication and JWT token refresh.
- SQL Server persistence.
- Team collaboration, comments, mentions, and file attachments.
- Real push notifications.
- Real multi-language translation dictionaries.
- Calendar month navigation.
- User-uploaded avatar storage.
- Server-generated analytics reports.

## Recommended Next Steps

1. Connect `ApiService` to an ASP.NET Core Web API.
2. Add JWT login/register and protected task endpoints.
3. Add SQL Server schema for users, tasks, labels, projects, comments, and activity history.
4. Add richer calendar controls and recurring tasks.
5. Add collaborative workspace features: assignees, comments, mentions, audit log.
6. Add end-to-end tests for critical task flows.
7. Add build-time optimization if the project later moves beyond static hosting.
