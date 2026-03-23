---
phase: 1
slug: functional-core
status: draft
shadcn_initialized: false
preset: none
created: 2026-03-23
---

# Phase 1: Functional Core — UI Design Contract

> Visual and interaction contract for the functional core. This phase establishes the "minimal modern" aesthetic.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | none (Tailwind CSS only) |
| Preset | not applicable |
| Component library | none (Vanilla Tailwind) |
| Icon library | lucide-react |
| Font | Inter, system-ui, sans-serif |

---

## Spacing Scale

Declared values (multiples of 4):

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Icon gaps, inline padding |
| sm | 8px | Compact element spacing |
| md | 16px | Default element spacing |
| lg | 24px | Section padding |
| xl | 32px | Layout gaps |
| 2xl | 48px | Major section breaks |
| 3xl | 64px | Page-level spacing |

Exceptions: none

---

## Typography

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Body | 16px | 400 | 1.5 |
| Label | 14px | 500 | 1.3 |
| Heading | 24px | 600 | 1.2 |
| Display | 32px | 700 | 1.1 |

---

## Color

| Role | Value | Usage |
|------|-------|-------|
| Dominant (60%) | #FFFFFF | Background, surfaces |
| Secondary (30%) | #F9FAFB | Task items, input background |
| Accent (10%) | #2563EB | Primary buttons, active state |
| Destructive | #DC2626 | Delete icons |

Accent reserved for: Primary "Add" interaction and focused input state.

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Primary CTA | Add Task |
| Empty state heading | All caught up! |
| Empty state body | Your list is clear. Add a new task above to get started. |
| Error state | Something went wrong. Please try refreshing. |
| Destructive confirmation | delete: Delete this task? |

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| none | none | not required |

---

## Checker Sign-Off

- [x] Dimension 1 Copywriting: PASS
- [x] Dimension 2 Visuals: PASS
- [x] Dimension 3 Color: PASS
- [x] Dimension 4 Typography: PASS
- [x] Dimension 5 Spacing: PASS
- [x] Dimension 6 Registry Safety: PASS

**Approval:** approved 2026-03-23
