# Taskly - Project Overview

## Project Description
Taskly is a client-side daily productivity workspace built with HTML5, Tailwind CSS, custom CSS tokens, and vanilla JavaScript. It combines task management with priority levels, a focus timer, quick links, and a live clock in a Soft Pastel Neobrutalism interface.

## Visual Configuration
- Style: Soft Neobrutalism / Pastel Neobrutalism
- Typography: Plus Jakarta Sans (Google Fonts) with tabular numerals for clock and timer
- Palette (Light):
  - Background: `#F8F6FC`
  - Primary: `#C9B8F0`
  - Secondary: `#E6DDF8`
  - Accent: `#A58AD8`
  - Card Background: `#FFFFFF`
  - Border: `#393044`
  - Primary Text: `#302A38`
  - Success: `#C8E6C9`
  - Warning: `#F8E7AC`
  - Danger: `#F2C5D0`
- Surfaces: 1.5px to 2px borders, 3px 3px 0px offset shadows, 10px to 14px corners, no gradients or glassmorphism.
- Theme support: Light and dark mode persisted in `localStorage`.

## Project Structure
```
/
├── .kiro/
│   └── project.md      - Project specification
├── css/
│   └── style.css       - Theme tokens and Soft Neobrutalism components
├── js/
│   ├── app.js          - Safe storage, toast notifications, dialog helpers, shortcuts, backup utilities
│   ├── theme.js        - Light/dark theme state
│   ├── greeting.js     - Live clock, date, time-based greeting, display name dialog
│   ├── timer.js        - Focus timer with circular progress ring and settings dialog
│   ├── tasks.js        - Task CRUD, priorities, progress bar, sorting, keyboard + drag reordering
│   └── quicklinks.js   - Quick links list with validation and undo delete
├── index.html          - Application entry point
└── README.md           - Main documentation
```

## Key Features
1. Live clock, date, time-based greeting, and customizable display name
2. Task management with Low/Medium/High pastel priority badges, duplicate checks, sorting, and live completion progress bar
3. Drag-and-drop plus Move Up / Move Down button reordering
4. Focus timer (1 to 120 minutes) with circular SVG progress ring, chime, and optional browser notifications
5. Quick links with monogram badges, domain preview, URL validation, and undo delete
6. Light and dark themes without initial paint flash
7. Keyboard shortcuts (`Ctrl/Cmd + K`, `Ctrl/Cmd + Enter`, `Escape`)
8. LocalStorage persistence with graceful error fallback and JSON backup export/import

## No Build Process
Taskly runs directly in any modern browser without bundlers, frameworks, or a backend server.
