# Phase 2 UI Design Contract: Modern Polish

## Design System

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Settings**: `font-feature-settings: "cv02", "cv05", "cv08", "cv11", "ss01";`
- **Headings**: Semi-bold (600), Tight tracking (-0.025em).
- **Body**: Regular (400), Normal tracking.

### Color Palette (Zinc/Blue)

| Token | Light (Default) | Dark (System) |
|-------|-----------------|---------------|
| Page Bg | `gray-50` (#F9FAFB) | `zinc-950` (#09090B) |
| Card Bg | `white` (#FFFFFF) | `zinc-900` (#18181B) |
| Border | `gray-100` (#F3F4F6) | `zinc-800` (#27272A) |
| Text Primary | `gray-900` (#111827) | `zinc-50` (#FAFAFA) |
| Text Secondary| `gray-500` (#6B7280) | `zinc-400` (#A1A1AA) |
| Accent | `blue-600` (#2563EB) | `blue-500` (#3B82F6) |

## Spacing & Layout
- **Container**: Stay at `max-w-2xl`, but increase `py-12` to `py-20` for more "breathability".
- **TodoItem**: Vertical padding increased from `p-4` to `p-5`. Rounded corners increased to `rounded-2xl`.

## Animations (Framer Motion)

### 1. List Reordering
- **Effect**: Smooth sliding transition when items are added, removed, or toggled (if sorting changes).
- **Implementation**: `motion.div` with `layout` prop.

### 2. Item Entry
- **Effect**: Fade in + Scale up subtly (0.95 -> 1.0).
- **Duration**: 0.2s, `easeOut`.

### 3. Item Exit
- **Effect**: Fade out + Scale down (1.0 -> 0.95).
- **Duration**: 0.2s, `easeIn`.

### 4. Toggle Interaction
- **Effect**: Squash/Stretch effect on the checkbox.
- **Implementation**: `whileTap={{ scale: 0.9 }}`.

## Registry Safety & Accessibility
- Check for `prefers-reduced-motion` and disable animations if active.
- Ensure all dark mode text colors maintain at least 4.5:1 contrast ratio.
