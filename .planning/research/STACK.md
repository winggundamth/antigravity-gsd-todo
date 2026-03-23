# Research: Tech Stack

## Recommended Stack (2026)

For a minimal, modern personal todo list, the primary goals are **speed**, **zero-latency**, and **aesthetic excellence**.

### Frontend
- **Framework**: [Vite](https://vitejs.dev/) + [React](https://reactjs.org/). Vite provides the fastest development experience and optimized production builds. React is the standard for component-based UI.
- **Styling**: Vanilla CSS with Modern Features (CSS Variables, Flexbox/Grid). This allows for maximum control over the "modern feel" without the overhead of heavy CSS frameworks, though **Tailwind CSS** is a strong alternative for rapid, consistent styling.
- **State Management**: React Context or `zustand`. Given the simplicity, `zustand` is recommended for its minimal boilerplate and great performance.

### Backend & Persistence
- **Persistence**: **Browser LocalStorage** or **IndexedDB**. Since this is "only for me" and "minimal", local persistence is ideal for zero-latency.
- **Optional Sync**: [Supabase](https://supabase.com/) or [Firebase](https://firebase.google.com/) if cross-device sync is requested later.

### AI Integration (Standard in 2026)
- **Natural Language Input**: Use a small LLM (via API or local) to parse dates and priorities from task descriptions (e.g., "Buy milk tomorrow" -> `dueDate: 2026-03-24`).

## Rationale
- **Vite/React**: Industry standard for 2026, ensures longevity and easy maintenance.
- **LocalStorage**: Immediate feedback, no network latency, perfect for a single-user tool.

## What NOT to use
- **Heavy Enterprise Frameworks (Angular/Java)**: Overkill for a personal todo list; slows down development and performance.
- **Complex SQL Databases**: Unless multi-user sync is a core requirement, keep it simple.
