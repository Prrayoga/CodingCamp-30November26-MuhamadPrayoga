# Changelog

All notable releases of Taskly are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-03

### Added
- **Workspace Shell**: Header with Taskly wordmark, time-based greeting, editable display name dialog, live tabular clock/date, and light/dark theme toggle.
- **Soft Pastel Neobrutalism Visual System**: Lavender-tinted background (`#F8F6FC`), crisp cards (`#FFFFFF`), plum-slate borders (`#393044`), pastel purple accents (`#C9B8F0`, `#E6DDF8`, `#A58AD8`), semantic pastel priority and toast colors (`#C8E6C9`, `#F8E7AC`, `#F2C5D0`), `Plus Jakarta Sans` typography, and matched dark theme tokens.
- **Task Management**: Add, edit, complete, sort (`default`, `priority`, `name`, `incomplete`, `completed`), duplicate prevention, `Low`/`Medium`/`High` priority badges, live completion progress bar, drag-and-drop plus Move Up / Move Down reordering, and Undo toast on delete.
- **Focus Timer**: Customizable 1 to 120 minute session timer, circular SVG progress ring, Start/Resume/Pause/Reset controls, subtle Web Audio chime, and optional browser notifications.
- **Quick Links**: Saved site links with monogram badges, domain display, URL protocol validation, external link safety (`noopener noreferrer`), and Undo toast on delete.
- **Accessibility & Reliability**: Native `<dialog>` modals, visible `:focus-visible` outlines, 44px mobile touch targets, `prefers-reduced-motion` support, inline form errors, guarded `localStorage` access, and console JSON export/import helpers (`Taskly.data`).
