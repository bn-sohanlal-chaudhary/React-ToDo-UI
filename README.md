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
- Required components: `Header`, `ThemeSwitcher`, `TodoInput`, `TodoList`, `TodoItem`, `Footer`.

### Coding Standards
- Every component file must start with the comment: `// README-RULE: <ComponentName>`
- Component names use PascalCase; functions and variables use camelCase.
- Event handler functions must start with `handle` (e.g. `handleAddTask`, `handleDeleteTask`).
- Do not use class components.

### Styling Rules
- Every CSS class name must start with the prefix `todo-` (e.g. `todo-item`, `todo-input`, `todo-btn`).
- Colors come from the active theme's CSS variables (see "Color Themes"). Do not hard-code colors in component CSS.
- Completed tasks: strikethrough text using `var(--todo-muted)`.
- The layout must be responsive, with a breakpoint at `600px` for mobile.

### UI Text
- The header title must be exactly: **My Daily Tasks**
- The empty-list message must be exactly: **No tasks yet. Add one above!**
- Button labels must be: `Add`, `Edit`, `Save`, `Delete`, `Done`, `Undo`

## Site-wide Rules (must follow)

These rules apply to the whole site, not just individual components.

### Page Setup (`index.html`)
- `<html lang="en">` must be set.
- Browser tab title must be exactly: **My Daily Tasks | React ToDo**
- Add a meta description: `A simple React app to manage your daily tasks.`
- Add the viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- Add a favicon at `public/favicon.svg` (a simple checkmark icon in the primary color).

### Page Layout
- The page has three sections, in this order: `Header` (top), `<main>` (task area), `Footer` (bottom).
- Use semantic HTML tags: `<header>`, `<main>`, `<footer>`.
- The main content is centered, with a maximum width of `600px`.
- The footer must stay at the bottom of the screen even when the task list is empty (sticky footer using flexbox).
- Page background uses `var(--todo-bg)`. Task cards use `var(--todo-card)` with rounded corners (`8px`).

### Color Themes
The app must support **5 color themes** that the user can switch between.

| Theme | `--todo-primary` | `--todo-bg` | `--todo-card` | `--todo-text` | `--todo-muted` |
|---|---|---|---|---|---|
| **Light** (default) | `#2563eb` | `#f3f4f6` | `#ffffff` | `#111827` | `#9ca3af` |
| **Dark** | `#60a5fa` | `#111827` | `#1f2937` | `#f9fafb` | `#6b7280` |
| **Ocean** | `#0891b2` | `#ecfeff` | `#ffffff` | `#164e63` | `#94a3b8` |
| **Sunset** | `#ea580c` | `#fff7ed` | `#ffffff` | `#7c2d12` | `#a8a29e` |
| **Forest** | `#16a34a` | `#f0fdf4` | `#ffffff` | `#14532d` | `#9ca3af` |

Rules:
- Define all theme colors as **CSS variables** in `src/themes.css`, one block per theme:
  `[data-theme="light"] { --todo-primary: #2563eb; ... }`
- Apply the active theme by setting `data-theme` on the root app element.
- Components must use only the CSS variables (e.g. `color: var(--todo-text)`), never hard-coded hex colors.
- Add a `ThemeSwitcher` component in the `Header` that shows the 5 themes as **color dots** (circles filled with each theme's primary color).
- Each dot must have an `aria-label` like `"Switch to Ocean theme"`, and the active theme's dot must show a visible ring/border.
- Store the selected theme in React state with `useState` (default: `light`).
- Theme changes must apply instantly, with a smooth `0.3s` color transition.
- Completed tasks use `var(--todo-muted)` with strikethrough in every theme.
- Every theme must meet WCAG AA contrast (4.5:1) for text.

### Footer
- The footer content and links must follow the Confluence policy **"Application Policy: Footer Standards and Compliance"**.
- Do not invent footer content. If the policy is not available, leave a `TODO` comment in `Footer.jsx` and mention it in the PR description.

### Accessibility
- The task input must have a visible label or an `aria-label` of `"New task"`.
- Every icon or button must have an accessible name (visible text or `aria-label`).
- Pressing **Enter** in the input must add the task (same as clicking `Add`).
- Pressing **Escape** while editing must cancel the edit.
- All interactive elements must show a visible focus outline.
- Text contrast must meet WCAG AA (at least 4.5:1).

### Responsiveness
- Mobile-first CSS: write base styles for mobile, then use `@media (min-width: 600px)` for larger screens.
- On mobile, task action buttons wrap below the task text.
- Buttons must be at least `44px` tall for touch screens.
- No horizontal scrolling at screen widths down to `320px`.

### Performance & Dependencies
- Do not load external fonts, icons or CDNs. Use the system font stack:
  `font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;`
- Do not add npm packages other than `react`, `react-dom` and Vite's defaults.

### Documentation
- Add an entry to `CHANGELOG.md` for every change, starting with `[README]` and today's date.
- Update the "Features" section below when you add a feature.

### Pull Requests
- The PR title must start with the Jira ticket key (e.g. `PROJ-123: Add To-Do app`).
- The PR description must include a "README Compliance" checklist confirming each rule above was followed, including the Site-wide Rules and Color Themes.

## Features
- Add tasks while preventing empty or whitespace-only entries.
- View an empty-state message and manage a task list.
- Mark tasks complete or pending, edit their names, and delete them.
- Use a responsive interface on desktop and mobile screens.

## Project Scripts
```bash
npm install
npm run dev
npm run build
```
