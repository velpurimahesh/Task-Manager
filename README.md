# Task Manager

A simple task management app built with **React**, **JavaScript** and **CSS** (bundled with Vite).

## Features

- Add tasks with a priority (low, medium, high)
- Edit a task's title and priority inline (Enter to save, Esc to cancel)
- Mark tasks complete or active
- Delete tasks, or clear all completed ones at once
- Filter by status (all, active, completed), filter by priority, and search by text
- Tasks are saved in your browser (localStorage), so they survive a refresh
- Responsive layout with automatic light and dark mode

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx                  App state and logic (add, update, delete, filter)
  App.css                  All styles
  main.jsx                 Entry point
  hooks/useLocalStorage.js Persists state to localStorage
  components/
    TaskForm.jsx           Add-task form
    TaskFilter.jsx         Status, priority and search filters
    TaskList.jsx           List and empty states
    TaskItem.jsx           Single task with edit and delete
```

## Deploy to GitHub Pages (optional)

1. In `vite.config.js`, uncomment `base` and set it to `"/<your-repo-name>/"`.
2. Run `npm run build`.
3. Publish the `dist` folder (for example with the `gh-pages` package or a GitHub Actions workflow).

## License

MIT
