# ToDoApp (React + Redux Toolkit)

A simple ToDo application demonstrating global state management with Redux Toolkit.

## Features
- Add tasks with `id`, `description`, and `isDone` fields
- Toggle task done/not-done
- Filter: All, Done, Not Done
- Edit task descriptions inline
- Clear completed tasks

## Quick Start

```powershell
# From the project root
npm install
npm run dev
```

- Open the URL printed by Vite (e.g., http://localhost:5173).

## Scripts
- `npm run dev`: start dev server
- `npm run build`: production build
- `npm run preview`: preview production build

## Structure
- `src/store/store.js`: Redux store setup
- `src/tasks/tasksSlice.js`: tasks slice (add/edit/toggle/filter)
- `src/components/`: UI components (AddTask, Filter, ListTask, Task)

## Notes
- Built with Vite + React 18 + Redux Toolkit + React-Redux.