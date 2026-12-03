# Taskly - Project Summary

## Overview
Taskly is a lightweight, client-side daily productivity application built with HTML5, CSS custom properties, Tailwind CSS (CDN), and vanilla JavaScript. It requires no build step, backend, or external JS frameworks.

## Architecture

### Core Files
- `index.html` - Semantic page shell, header bar, two-column workspace, and four native `<dialog>` modals
- `css/style.css` - Light and dark theme CSS tokens plus Soft Neobrutalism component rules
- `js/app.js` - Shared `window.Taskly` utilities (safe `localStorage` wrapper, toast queue with Undo, dialog backdrop/close wiring, HTML escaping, keyboard shortcuts, and JSON backup helpers)

### Feature Modules
- `js/theme.js` - Light/dark mode toggle with `localStorage` persistence
- `js/greeting.js` - Real-time clock, date, time-based greeting, and display name dialog
- `js/timer.js` - Focus timer (1 to 120 min), SVG circular progress ring, Web Audio chime, and optional browser notifications
- `js/tasks.js` - Task CRUD, Low/Medium/High priorities, duplicate check, sorting, live completion progress bar, drag-and-drop plus up/down reordering, and Undo delete
- `js/quicklinks.js` - Saved quick links with monogram badges, domain display, URL validation, and Undo delete

## Visual System
- **Style**: Soft Neobrutalism / Pastel Neobrutalism
- **Typography**: `Plus Jakarta Sans` (Google Fonts) with `tabular-nums` on clock and timer
- **Light Mode Tokens**: Background `#F8F6FC`, Card `#FFFFFF`, Border `#393044`, Text `#302A38`, Primary `#C9B8F0`, Secondary `#E6DDF8`, Accent `#A58AD8`, Success `#C8E6C9`, Warning `#F8E7AC`, Danger `#F2C5D0`
- **Dark Mode Tokens**: Deep muted plum ground (`#1B1723`) and surface (`#252030`) with light lavender text (`#F4F1FA`) and high-contrast dark ink on pastel controls
- **Geometry**: 1.5px to 2px borders, 3px 3px 0px offset shadows, 10px to 14px corners, flat fills with no gradients or glassmorphism

## Storage & Privacy
- Persisted keys in `localStorage`: `tasks`, `quickLinks`, `userName`, `theme`, `timerDuration`
- All storage reads and writes are guarded with `try/catch` so disabled or full storage fails gracefully
- All data remains local to the user's browser with no tracking or external API calls
