# Taskly - Manual Testing Guide

## Setup
1. Open `index.html` in a modern browser (or serve locally).
2. Open DevTools Console (`F12`) and verify zero errors on load.
3. For a clean baseline, run `localStorage.clear()` and reload.

## Test Cases

### 1. Header, Greeting, and Clock
- **TC-01 Initial load**: Title reads `Taskly`, greeting displays `Good [Period], Guest`, live clock ticks every second in `HH:MM:SS`, date displays current day, light theme is active, and 4 default quick links appear.
- **TC-02 Change display name**: Click greeting button -> Display Name dialog opens -> enter a name and click `Save name` -> greeting updates immediately and persists after reload.
- **TC-03 Empty display name**: Clear name input and submit -> inline error displays, dialog stays open.

### 2. Task Management
- **TC-04 Add task with priority**: Enter `"Finish project report"`, pick `High`, click `Add task` -> task card appears with pink `High` badge, stats show `1 / 0 / 1`, progress bar stays `0%`, toast confirms addition.
- **TC-05 Validation (empty & duplicate)**: Submit empty input -> inline error appears. Submit `"finish project report"` again -> duplicate inline error appears.
- **TC-06 Complete & progress bar**: Toggle checkbox -> text strikes through with muted card styling, stats update to `1 / 1 / 0`, progress bar fills to `100%`.
- **TC-07 Edit task**: Click edit icon -> Edit Task dialog opens with current text and priority -> change both and save -> card updates and persists after reload.
- **TC-08 Delete with Undo**: Click delete icon -> task disappears and toast shows `Undo` -> click `Undo` -> task returns to its original position.
- **TC-09 Reorder (keyboard & drag)**: Add 3 tasks -> use Move Up / Move Down buttons to swap positions, then drag a card onto another card -> new order persists after reload.
- **TC-10 Sort tasks**: Switch sort dropdown across `Priority (High first)`, `Name (A-Z)`, `Pending first`, `Completed first`, and `Default order` -> list reorders accurately.
- **TC-11 XSS safety**: Add `<script>alert(1)</script>` -> renders as plain escaped text with no script execution.

### 3. Focus Timer
- **TC-12 Start, Pause, Resume, Reset**: Click `Start` -> countdown ticks down, `Start` disables, `Pause` enables, status reads `Focusing`. Click `Pause` -> stops, button reads `Resume`, status reads `Paused`. Click `Reset` -> returns to configured duration and status `Ready`.
- **TC-13 Timer settings**: Click sliders icon -> set duration to `15` -> click `Save duration` -> badge updates to `15 min`, display updates to `15:00`, persists after reload. Entering `0` or `200` shows an inline error.

### 4. Quick Links
- **TC-14 Add quick link**: Click `Add link` -> enter label `"MDN"` and URL `"https://developer.mozilla.org"` -> save -> card shows monogram `M`, label `MDN`, host `developer.mozilla.org`.
- **TC-15 Invalid URL**: Enter `"not-a-url"` -> inline error displays and link is not saved.
- **TC-16 Delete with Undo & empty state**: Delete a link -> click `Undo` to restore. Delete all links -> honest empty state displays and stays empty after reload.

### 5. Theme, Shortcuts, and Responsiveness
- **TC-17 Theme toggle**: Toggle to dark mode -> surfaces switch to muted dark plum, text and pastel chips remain readable, reload preserves dark mode without a light flash.
- **TC-18 Keyboard shortcuts**: `Ctrl/Cmd + K` focuses task input; `Ctrl/Cmd + Enter` submits non-empty task; `Escape` closes any open dialog; `Tab` shows clear `:focus-visible` outline on every interactive element.
- **TC-19 Responsive breakpoints**: Verify 375px (mobile), 768px (tablet), and 1280px+ (desktop) show zero horizontal overflow and comfortable 44px touch targets on mobile.
- **TC-20 Backup utilities**: Run `Taskly.data.exportData()` in console -> downloads `taskly-backup-YYYY-MM-DD.json`.
