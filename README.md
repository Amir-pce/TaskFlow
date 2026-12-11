# TaskFlow Pro

A task management application built as a static front end — nine pages, a service layer,
and a central store, with no framework and no build step.

**[Live demo](https://amir-pce.github.io/TaskFlow/)**

## Why this one is worth reading

Most static projects are one `script.js` that grows until nobody can change it. This one
is not. The JavaScript is split the way an application is split:

```
js/
  store.js          one place that holds state; everything else reads from it
  apiService.js     the network boundary — swap this for a real API
  authService.js    sign-in, session, route guarding
  taskService.js    task operations, kept out of the views
  views.js          page rendering (12.5 KB — the largest file, and correctly so)
  layout.js         shell: sidebar, topbar, navigation
  taskCard.js       one card
  taskModal.js      create and edit
  charts.js         analytics rendering
  toast.js          notifications
  skeleton.js       loading placeholders
  dom.js            small DOM helpers
  sampleData.js     seed data, separate from everything that uses it
```

**`apiService.js` is the point.** It is the only file that knows where data comes from.
Replacing the sample data with a real backend is a change to one file, not a rewrite —
which is exactly the structure you want when the backend does not exist yet.

## Pages

| Page | |
| --- | --- |
| `index.html` | Landing |
| `login.html` · `register.html` | Authentication, guarded by `authService` |
| `dashboard.html` | Overview, stat tiles, activity |
| `tasks.html` | The main board — filtering, search, drag and drop |
| `calendar.html` | Tasks by date |
| `analytics.html` | Charts over task data |
| `profile.html` · `settings.html` | Account and preferences |

## Features

- **Drag and drop** between task states
- **Filtering and search** across the task list
- **Charts** on the analytics page
- **Dark and light themes**, remembered between visits
- **Skeleton loading states** rather than blank panels while data resolves
- **Toasts** for feedback on every action

## Built with

HTML · CSS · JavaScript (ES modules)

No framework, no bundler, no `node_modules`. Clone it and open `index.html`.
