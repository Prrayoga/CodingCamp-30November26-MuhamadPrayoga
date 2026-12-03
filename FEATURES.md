# Taskly - Feature Documentation

## 1. Header, Greeting, and Live Clock
- Displays the `Taskly` wordmark and a time-based greeting (`Good Morning`, `Good Afternoon`, `Good Evening`, `Good Night`).
- Clicking the greeting opens the Display Name dialog to update your name without browser prompts.
- Real-time clock updates every second in `HH:MM:SS` format using tabular numerals so digits remain aligned.

## 2. Task Management
- **Create & Validate**: Enter a task, select a priority (`Low`, `Medium`, `High`), and submit via Enter or the `Add task` button. Empty or case-insensitive duplicate entries show an inline error message.
- **Priority Indicators**: Soft pastel badges distinguish priority at a glance (`Low` `#C8E6C9`, `Medium` `#F8E7AC`, `High` `#F2C5D0`).
- **Complete & Progress**: Checking a task marks it complete with muted styling and strikethrough text while updating the lavender/violet completion progress bar and `Total`, `Done`, and `Pending` counters.
- **Edit**: Opens a native `<dialog>` modal to update both task description and priority.
- **Delete with Undo**: Deleting a task immediately removes it and displays a 4.5-second Undo action in the toast bar.
- **Reorder**: Reorder tasks with mouse drag-and-drop or with the keyboard-accessible Move Up and Move Down buttons on each card.
- **Sort**: Sort by `Default order`, `Priority (High first)`, `Name (A-Z)`, `Pending first`, or `Completed first`.

## 3. Focus Timer
- Defaults to 25 minutes and supports custom durations from 1 to 120 minutes via the Timer Settings dialog.
- Controls: `Start` / `Resume`, `Pause`, and `Reset`.
- Circular SVG progress ring tracks remaining session time in lavender and muted violet.
- On completion, plays a gentle Web Audio chime, updates the timer status label, displays a toast, and sends a browser notification if permission was granted when starting the timer.

## 4. Quick Links
- Ships with starter links (`Gmail`, `GitHub`, `YouTube`, `Calendar`) on first load.
- Displays a square monogram badge, link label, and clean hostname.
- Add Link dialog validates required label and `http://` or `https://` URLs with inline error messages.
- Opens links safely in a new tab (`target="_blank" rel="noopener noreferrer"`).
- Delete removes the link immediately with an Undo toast option.

## 5. Theme System
- Light mode uses soft lavender ground (`#F8F6FC`), crisp white cards (`#FFFFFF`), plum-slate borders (`#393044`), and pastel purple accents (`#C9B8F0`, `#E6DDF8`, `#A58AD8`).
- Dark mode uses deep muted plum surfaces (`#1B1723`, `#252030`) with light lavender text (`#F4F1FA`) and dark ink on pastel chips to maintain contrast.
- Inline head script applies saved dark mode before first paint.

## 6. Accessibility & Keyboard Support
- Semantic HTML landmarks (`header`, `main`, `section`, `footer`) and native `<dialog>` elements with Escape and backdrop dismissal.
- Visible `:focus-visible` ring on every interactive control and minimum 44px touch targets on mobile.
- Respects `prefers-reduced-motion: reduce`.
- Inline validation messages use `role="alert"`; toast region uses `aria-live="polite"`.

## 7. Data Schema (`localStorage`)

```json
{
  "userName": "Guest",
  "theme": "light",
  "timerDuration": "25",
  "tasks": [
    {
      "id": 1733210000000,
      "text": "Review weekly plan",
      "completed": false,
      "priority": "medium",
      "createdAt": "2026-12-03T08:00:00.000Z"
    }
  ],
  "quickLinks": [
    {
      "id": 1,
      "name": "Gmail",
      "url": "https://mail.google.com"
    }
  ]
}
```
