# Phase 2: Modern Polish - Context

**Gathered:** 2026-03-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Implement the "premium" visual layer. This includes system-based dark mode, smooth layout transitions using Framer Motion, and typography refinements.

## Requirements Mapping
- **UI-01**: Modern Feel (Typography, Spacing)
- **UI-03**: Dark Mode (System-based)
- **UI-04**: Animations (Framer Motion)
</domain>

<decisions>
## Decisions

### Locked Decisions (from Roadmap/Discussion)
- **D-08**: Use Framer Motion for all UI transitions (adding, removing, toggling).
- **D-09**: Dark mode must be triggered by system settings (`(prefers-color-scheme: dark)`).
- **D-10**: Use Inter as the primary font for a modern, clean look.
- **D-11**: Increase whitespace in task rows for a more "premium" breathing room.
- **D-12**: Implement "layout transitions" so the list shifts smoothly when items are added/removed.

### the agent's Discretion
- Exact animation timing and easing.
- Specific dark mode color palette (e.g., slate vs. zinc).
- Hover effects on buttons.

</decisions>

<deferred>
## Deferred (OUT OF SCOPE)
- Multi-milestone features (tags, search).
- Clear completed tasks button.
- User accounts.
</deferred>
