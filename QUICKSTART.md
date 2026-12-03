# Taskly - Quick Start Guide

## 1. Open Taskly
Download or clone the repository and open `index.html` in any modern web browser. No server or build step is required.

## 2. Set Your Display Name
1. Click the greeting line under the **Taskly** title in the header.
2. Enter your name in the dialog and click **Save name**.

## 3. Add and Organize Tasks
1. Type a task in the input field (or press `Ctrl/Cmd + K` to jump straight to it).
2. Choose a priority (`Low`, `Medium`, or `High`).
3. Press `Enter` or click **Add task**.
4. Use the checkbox to complete a task, the up/down arrows or drag-and-drop to reorder, and the edit or delete icons to modify your list. If you delete by mistake, click **Undo** on the toast notification.

## 4. Run a Focus Session
1. Click **Start** in the **Focus Timer** panel to begin a 25-minute session.
2. Use **Pause** or **Reset** anytime.
3. Click the sliders icon in the Focus Timer header to customize the session length (1 to 120 minutes).

## 5. Manage Quick Links
1. Click **Add link** in the **Quick Links** panel.
2. Enter a label and a full URL starting with `http://` or `https://`.
3. Click **Save link**. Click any saved link to open it in a new tab, or click its trash icon to remove it.

## 6. Switch Theme
Click the moon/sun button in the top right of the header to toggle between light and dark mode.

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + K` | Focus the new task input |
| `Ctrl/Cmd + Enter` | Submit the current task |
| `Escape` | Close any open dialog |

## Backup Your Data
Open DevTools Console (`F12`) and run:

```javascript
Taskly.data.exportData()
```
