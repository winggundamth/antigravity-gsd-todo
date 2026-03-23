# Research: Pitfalls

## Common Mistakes

### 1. Feature Creep
- **Pitfall**: Adding "just one more thing" (tags, colors, folders) until the UI is cluttered.
- **Prevention**: Stick strictly to the "Minimal" constraint. Only add features that solve a documented user frustration.

### 2. Over-Engineering
- **Pitfall**: Using a heavy state management library (Redux) or a complex backend for a simple list.
- **Prevention**: Use `zustand` or React state + LocalStorage. Keep the build toolchain lean (Vite).

### 3. Neglecting "The Feel"
- **Pitfall**: Functional but ugly. Standard HTML checkboxes look dated.
- **Prevention**: Use custom styled checkboxes, smooth CSS transitions (`opacity`, `transform`), and premium typography (Inter/Roboto).

### 4. Data Loss
- **Pitfall**: User loses tasks because of a bug in LocalStorage logic or race conditions.
- **Prevention**: Simple, robust serialization/deserialization. Add automated tests for the storage layer.

### 5. Mobile Unfriendliness
- **Pitfall**: Small touch targets for checkboxes.
- **Prevention**: Ensure a minimum 44x44px hit area for all interactive elements.
