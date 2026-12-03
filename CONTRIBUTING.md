# Contributing to Taskly

Thank you for your interest in contributing to Taskly. Keep changes focused, simple, and free of build-tool dependencies.

## Development Setup
1. Clone the repository.
2. Open `index.html` in a browser (or run a local static file server).
3. Edit HTML, CSS, or JS directly and refresh.

## Code Guidelines

### HTML
- Use semantic elements (`header`, `main`, `section`, `footer`, `button`, `form`, `dialog`).
- Pair every form control with a `<label for="...">` and provide `aria-label` on icon-only buttons.
- Do not use decorative emojis as UI icons; use crisp inline SVG icons with `aria-hidden="true"` when beside text.

### CSS
- Keep theme colors and radii defined as CSS custom properties in `css/style.css`.
- Follow the Soft Pastel Neobrutalism system: 1.5px to 2px borders, 3px 3px 0px offset shadows, 10px to 14px corners, no gradients, and no glassmorphism.
- Preserve WCAG AA text contrast in both light and dark modes and never remove focus outlines without a visible replacement.

### JavaScript
- Keep modules small, readable, and scoped inside IIFEs without frameworks or bundlers.
- Use `window.Taskly` helpers (`storage`, `toast`, `bindDialog`, `escapeHtml`) instead of duplicating utilities across files.
- Prefer event delegation over inline `onclick` HTML attributes.
- Guard all `localStorage` access with `try/catch` and validate user inputs inline instead of calling `alert()`, `confirm()`, or `prompt()`.
- Write comments only when explaining non-obvious behavior or constraints.

## Module Map

```
js/
├── app.js          Shared storage, toast, dialog wiring, shortcuts, data backup
├── theme.js        Light/dark mode toggle
├── greeting.js     Clock, date, greeting, display name dialog
├── timer.js        Focus timer and settings dialog
├── tasks.js        Task CRUD, priorities, progress bar, sorting, reordering
└── quicklinks.js   Quick links CRUD and URL validation
```

## Before Opening a Pull Request
- Verify all interactions in both light and dark modes.
- Check mobile (375px), tablet (768px), and desktop (1280px+) widths for overflow.
- Test keyboard-only operation (`Tab`, `Enter`, `Space`, `Escape`, `Ctrl/Cmd + K`).
- Confirm zero console errors.
