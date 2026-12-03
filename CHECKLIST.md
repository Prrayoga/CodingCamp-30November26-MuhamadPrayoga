# Taskly - Verification Checklist

## Stack & Structure
- [x] HTML5 semantic landmarks (`header`, `main`, `section`, `footer`) and native `<dialog>` elements
- [x] Tailwind CSS (CDN) + `css/style.css` design tokens
- [x] Vanilla ES6+ JavaScript across 6 focused modules (`app.js`, `theme.js`, `greeting.js`, `timer.js`, `tasks.js`, `quicklinks.js`)
- [x] Zero build process or backend dependency
- [x] Client-side `localStorage` persistence with `try/catch` protection

## Visual System (Soft Pastel Neobrutalism)
- [x] Light palette (`#F8F6FC`, `#C9B8F0`, `#E6DDF8`, `#A58AD8`, `#FFFFFF`, `#393044`, `#302A38`)
- [x] Semantic pastel colors (`#C8E6C9` success/low, `#F8E7AC` warning/medium, `#F2C5D0` danger/high)
- [x] 1.5px to 2px borders, 3px 3px 0px offset shadows, 10px to 14px corners
- [x] No gradients, no glassmorphism, no pure black borders, no decorative emojis
- [x] Working light and dark mode with accessible contrast in both themes

## Core Features
- [x] Live clock (`HH:MM:SS` tabular numerals), date, and time-based greeting
- [x] Editable display name via dialog
- [x] Task CRUD with `Low`, `Medium`, `High` priority tags
- [x] Duplicate task prevention and inline form validation
- [x] Live task completion progress bar and `Total`/`Done`/`Pending` counts
- [x] Task sorting (default, priority, name, pending first, completed first)
- [x] Task reordering via drag-and-drop and Move Up / Move Down buttons
- [x] Delete with Undo toast for tasks and quick links
- [x] Focus timer (1 to 120 minutes) with circular SVG progress ring, chime, and settings dialog
- [x] Quick links with monogram badges, domain preview, and `http://`/`https://` URL validation

## Accessibility & UX
- [x] Keyboard navigation across all controls with visible `:focus-visible` outline
- [x] Escape and backdrop click close every `<dialog>`
- [x] `aria-label` on icon-only buttons and visible or screen-reader `<label>` on every input
- [x] Minimum 44px touch targets on mobile viewports
- [x] `prefers-reduced-motion: reduce` support
- [x] Responsive layout verified at 375px, 768px, and 1280px+
