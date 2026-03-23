# Research: Architecture

## Clean Architecture for Todo List

Even for a small app, following Clean Architecture principles ensures the code remains hackable and maintainable.

### 1. Domain Layer (Entities)
- `Todo`: The core model (ID, text, completed status, createdAt, etc.).
- Business Rules: Validation (e.g., task text cannot be empty).

### 2. Application Layer (Use Cases)
- `AddTodo`: Logic for creating and validating a new task.
- `ToggleTodo`: Logic for changing status.
- `DeleteTodo`: Logic for removal.
- `ClearCompleted`: Batch action.

### 3. Infrastructure Layer (Adapters)
- `LocalStorageRepository`: Implementation of storage using browser APIs.
- `Logger`: Simple utility for debugging.

### 4. Presentation Layer (UI)
- `App`: Main container.
- `TodoList`: Renders the list.
- `TodoItem`: Individual task component with checkboxes.
- `TodoInput`: The capture component.

## Data Flow
1. User interacts with `TodoItem` (Presentation).
2. UI triggers a Use Case (Application).
3. Use Case updates the state and calls Repository (Infrastructure).
4. Repository saves to LocalStorage.
5. UI reflects the state change.
