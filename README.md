# Taskly

Taskly is a personal daily productivity workspace built with vanilla HTML, CSS, Tailwind CSS, and JavaScript. It brings together your daily tasks, a focus timer, quick links, and a live clock in a Soft Pastel Neobrutalism interface with light and dark modes.

## Features

- **Header, Greeting, and Live Clock**
  - Real-time clock (`HH:MM:SS` with tabular numerals) and current date
  - Time-based greeting (Morning, Afternoon, Evening, Night)
  - Editable display name stored in `localStorage`
- **Task Management**
  - Add, edit, complete, and delete tasks with instant Undo toast
  - Soft pastel priority tags (`Low`, `Medium`, `High`)
  - Case-insensitive duplicate prevention with inline validation
  - Live completion progress bar and counts (`Total`, `Done`, `Pending`)
  - Sort by default order, priority, name, pending first, or completed first
  - Reorder tasks via drag-and-drop or keyboard-accessible Move Up / Move Down buttons
- **Focus Timer**
  - Customizable focus session duration (1 to 120 minutes, default 25)
  - Start/Resume, Pause, and Reset controls
  - Circular SVG progress indicator in lavender and muted violet
  - Subtle Web Audio completion chime and optional browser notification
- **Quick Links**
  - Pin frequently used URLs with automatic monogram badges and clean domain labels
  - URL protocol validation (`http://` or `https://`)
  - Opens links in a new tab with `noopener noreferrer`
  - Delete with Undo toast
- **Light & Dark Theme**
  - Toggle between light pastel lavender and dark muted plum surfaces
  - Preference persists in `localStorage` without flash on reload

## Design Configuration

- **Style:** Soft Neobrutalism / Pastel Neobrutalism
- **Font:** `Plus Jakarta Sans`
- **Light Palette:**
  - Background `#F8F6FC`, Card `#FFFFFF`, Border `#393044`, Text `#302A38`
  - Primary `#C9B8F0`, Secondary `#E6DDF8`, Accent `#A58AD8`
  - Semantic Pastels: Success `#C8E6C9`, Warning `#F8E7AC`, Danger `#F2C5D0`
- **Geometry:** `1.5px` to `2px` borders, `3px 3px 0px` offset shadows, `10px` to `14px` rounded corners.

## Tech Stack

- HTML5 (semantic landmarks and native `<dialog>` modals)
- CSS3 custom properties (`css/style.css`) + Tailwind CSS (CDN)
- Vanilla JavaScript (ES6+ IIFE modules, no build step)
- Browser APIs: `localStorage`, `Web Audio API`, `Notification API`, `Drag and Drop API`

## Project Structure

```
todolist-revou/
├── .kiro/
│   └── project.md         # Project configuration
├── css/
│   └── style.css          # Theme tokens and Soft Neobrutalism styles
├── js/
│   ├── app.js             # Safe storage, toast notifications, dialog helpers, shortcuts, data backup
│   ├── theme.js           # Light/dark theme toggle
│   ├── greeting.js        # Live clock, date, greeting, and name dialog
│   ├── timer.js           # Focus timer and settings dialog
│   ├── tasks.js           # Task CRUD, priorities, sorting, progress bar, reordering
│   └── quicklinks.js      # Quick links CRUD and validation
├── index.html             # Application entry point
└── README.md              # Documentation
```

## Getting Started

1. Clone or download this repository.
2. Open `index.html` directly in a modern browser (or serve locally with any static server).
3. No installation or build step is required.

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + K` | Focus the new task input |
| `Ctrl/Cmd + Enter` | Submit the current task input |
| `Escape` | Close any open dialog |

## Local Data & Backup

All data stays in your browser's `localStorage` under the keys `tasks`, `quickLinks`, `userName`, `theme`, and `timerDuration`.

From the browser console, you can run:

```javascript
Taskly.data.exportData()   // Download a JSON backup
Taskly.data.clearAllData() // Reset all local data and reload
```

`window.utils` is also kept as an alias to `Taskly.data`.

## License

MIT License. See [LICENSE](LICENSE).
