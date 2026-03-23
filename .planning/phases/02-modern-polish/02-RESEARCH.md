# Phase 2 Research: Modern Polish

## Summary
To achieve a "premium" feel, we will focus on fluid motion and high-fidelity typography. Framer Motion will handle the "physics" of the UI, while Tailwind CSS will provide the "skin" with system-aware dark mode.

## Standard Stack
- **Animations**: Framer Motion 11+
- **Dark Mode**: Tailwind CSS v3.4+ (Media Strategy)
- **Icons**: Lucide React (already included)
- **Typography**: Inter (Google Fonts)

## Architecture Patterns

### 1. Motion Wrapper Pattern
Wrap the `TodoList` items in `AnimatePresence` to enable exit animations. Use `motion.div` for individual `TodoItem`s with the `layout` prop to handle height changes and position shifts smoothly.

```tsx
<AnimatePresence mode="popLayout">
  {todos.map(todo => (
    <motion.div
      key={todo.id}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <TodoItem todo={todo} />
    </motion.div>
  ))}
</AnimatePresence>
```

### 2. System Dark Mode
Tailwind uses `prefers-color-scheme: dark` by default. We need to audit all `bg-` and `text-` classes to ensure they have `dark:` counterparts that feel premium (e.g., Zinc/Slate palettes instead of pure black).

## Pitfalls to Avoid
- **Layout Jitter**: Not using `popLayout` can cause items to "jump" when one unmounts.
- **Unnecessary Motion**: Over-animating every small change. Stick to Add/Remove/Toggle.
- **Contrast Issues**: Ensure dark mode colors meet WCAG accessibility standards.

## Code Examples

### Dark Mode Palette Idea
- **Light**: `bg-gray-50`, `text-gray-900`, `border-gray-200`
- **Dark**: `dark:bg-zinc-950`, `dark:text-zinc-50`, `dark:border-zinc-800`

## Sources
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Tailwind CSS Dark Mode Guide](https://tailwindcss.com/docs/dark-mode)
