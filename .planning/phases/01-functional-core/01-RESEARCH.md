# Phase 1: Functional Core - Research

**Researched:** 2026-03-23
**Domain:** Vite, React, TypeScript, Tailwind CSS, Zustand
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Single, centered column layout.
- **D-02:** Use Tailwind CSS for styling.
- **D-03:** Clean "zero state" (minimal text/UI).
- **D-04:** Task model: `id`, `text`, `completed`, `priority`, `createdAt`.
- **D-05:** Show timestamps and priority labels subtely.
- **D-06:** Use browser LocalStorage for persistence.
- **D-07:** Initialize with empty list if no data.

### the agent's Discretion
- Choice of icons/indicators.
- Exact typography and palette.
- Folder structure inside `src/`.

### Deferred Ideas (OUT OF SCOPE)
- Animations and Dark Mode (Phase 2).
- "Clear Completed" feature (Phase 3).

</user_constraints>

<research_summary>
## Summary

Standard approach for a minimal 2026 React app involves Vite for the build tool, Tailwind CSS for utility-first styling, and Zustand for lightweight state management. Persistence is easily handled by Zustand's `persist` middleware, which automatically syncs the store with LocalStorage.

**Primary recommendation:** Use `npm create vite@latest` with the `react-ts` template. Use a single Zustand store for todos and leverage the `persist` middleware for zero-boilerplate LocalStorage sync.

</research_summary>

<standard_stack>
## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| vite | 6.x | Build Tool | Instant dev server, optimized builds |
| react | 19.x | UI Library | Component-based architecture |
| typescript | 5.x | Language | Type safety and maintainability |
| tailwindcss | 3.4+ | Styling | Rapid, consistent UI development |
| zustand | 5.x | State Management | Minimal boilerplate, built-in persistence |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| lucide-react | 0.x | Icons | Modern, lightweight icon set |
| date-fns | 4.x | Date Utilities | Formatting the `createdAt` timestamps |
| clsx / tailwind-merge | 2.x | Style Utilities | Conditional class merging |

**Installation:**
```bash
npm install zustand lucide-react date-fns clsx tailwind-merge
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Recommended Project Structure
```
src/
├── components/
│   ├── ui/             # Reusable UI primitives (Button, Input, Badge)
│   ├── TodoList.tsx    # Main list container
│   ├── TodoItem.tsx    # Individual task row
│   └── TodoInput.tsx   # Add task form
├── store/
│   └── useTodoStore.ts # Zustand store with persistence
├── types/
│   └── index.ts        # TypeScript interfaces (Task, Priority)
└── utils/
    └── lib.ts          # clsx/tailwind-merge helper
```

### Pattern 1: Persisted Zustand Store
**What:** Using `persist` middleware for automatic LocalStorage synchronization.
**Example:**
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TodoState {
  todos: Todo[]
  addTodo: (text: string, priority: Priority) => void
  toggleTodo: (id: string) => void
  deleteTodo: (id: string) => void
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (text, priority) => set((state) => ({ 
        todos: [...state.todos, { id: crypto.randomUUID(), text, completed: false, priority, createdAt: new Date().toISOString() }] 
      })),
      // ... toggle and delete
    }),
    { name: 'todo-storage' }
  )
)
```

### Anti-Patterns to Avoid
- **Manual LocalStorage effects:** Using `useEffect` to sync state with LocalStorage is brittle; use middleware instead.
- **Prop Drilling:** Passing todo state through many layers; use the Zustand hook directly in components.
- **Large Components:** Don't put everything in `App.tsx`; split into small, functional components for readability.
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| UI Icons | Custom SVG paths | Lucide React | Consistency, accessibility, large variety |
| Date Formatting | Manual string slicing | date-fns | Handles time zones, relative time, locales |
| State Persistence | Custom LocalStorage logic | Zustand Persist | Handles hydration, serialization, and edge cases |
| Class Merging | Template literals | clsx + twMerge | Prevents class collisions and handles conditionals cleanly |

</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Hydration Mismatch
**What goes wrong:** UI flickers or errors when loading persisted state (especially with dates).
**How to avoid:** Use a `hydrated` flag in the store or handle the loading state in the root component.

### Pitfall 2: LocalStorage Size Limits
**What goes wrong:** App crashes if too many tasks (unlikely for a todo app but possible).
**How to avoid:** Keep task objects lean; avoid storing large metadata unless necessary.

### Pitfall 3: Inefficient Re-renders
**What goes wrong:** Entire list re-renders when one task is toggled.
**How to avoid:** Use specific selectors in Zustand hooks: `const todos = useTodoStore(state => state.todos)`.
</common_pitfalls>

<sources>
## Sources

### Primary (HIGH confidence)
- [Vite Guide](https://vitejs.dev/guide/) — Standard project initialization.
- [Zustand Docs](https://docs.pmnd.rs/zustand/getting-started/introduction) — State management and persistence.
- [Tailwind CSS Docs](https://tailwindcss.com/docs/installation) — Installation and configuration.

### Secondary (MEDIUM confidence)
- [Zustand + LocalStorage Best Practices](https://github.com/pmndrs/zustand/blob/main/docs/integrations/persisting-store-data.md) — Hydration handling.

</sources>

<metadata>
## Metadata

**Research scope:**
- Core technology: Vite + React + TS
- Ecosystem: Zustand, Tailwind CSS
- Patterns: Store persistence, component modularity
- Pitfalls: Hydration mismatch, re-render efficiency

**Confidence breakdown:**
- Standard stack: HIGH
- Architecture: HIGH
- Pitfalls: HIGH
- Code examples: HIGH

**Research date:** 2026-03-23
**Valid until:** 2026-04-23
</metadata>

---

*Phase: 01-functional-core*
*Research completed: 2026-03-23*
*Ready for planning: yes*
