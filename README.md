# React-ToDo-UI

A simple To-Do application built with React to manage daily tasks.

## Tech Stack
- React (functional components only)
- React Hooks (`useState`) for state management
- Plain CSS (no UI libraries such as Bootstrap, Tailwind or Material UI)
- Vite as the build tool

## Getting Started
```bash
npm install
npm run dev
```

## Development Guidelines (must follow)

All contributors, including AI coding agents, must follow these rules for every change.

### Project Structure
- Put all components in `src/components/`, one component per file.
- Each component has its own CSS file with the same name (e.g. `TodoItem.jsx` and `TodoItem.css`).
- Required components: `Header`, `TodoInput`, `TodoList`, `TodoItem`, `Footer`.

### Coding Standards
- Every component file must start with the comment: `// README-RULE: <ComponentName>`
- Component names use PascalCase; functions and variables use camelCase.
- Event handler functions must start with `handle` (e.g. `handleAddTask`, `handleDeleteTask`).
- Do not use class components.

### Styling Rules
- Every CSS class name must start with the prefix `todo-` (e.g. `todo-item`, `todo-input`, `todo-btn`).
- Primary color: `#2563eb`. Completed tasks: strikethrough text in grey (`#9ca3af`).
- The layout must be responsive, with a breakpoint at `600px` for mobile.

### UI Text
- The header title must be exactly: **My Daily Tasks**
- The empty-list message must be exactly: **No tasks yet. Add one above!**
- Button labels must be: `Add`, `Edit`, `Save`, `Delete`, `Done`, `Undo`

### Documentation
- Add an entry to `CHANGELOG.md` for every change, starting with `[README]` and today's date.
- Update the "Features" section below when you add a feature.

### Pull Requests
- The PR title must start with the Jira ticket key (e.g. `PROJ-123: Add To-Do app`).
- The PR description must include a "README Compliance" checklist confirming each rule above was followed.

## Features
- Add tasks while rejecting empty or whitespace-only names.
- View an empty-state message or the current task list.
- Mark tasks done or undo completion, edit task names, and delete tasks.
- Use the task manager on desktop and mobile screens.

## Footer
The page footer displays the current year and the application name.
