import { useTodoStore } from '../store/useTodoStore'
import { TodoItem } from './TodoItem'

export const TodoList = () => {
  const todos = useTodoStore((state) => state.todos)
  const sortedTodos = [...todos].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  if (todos.length === 0) {
    return (
      <div className="py-20 text-center animate-in fade-in zoom-in-95 duration-500">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">All caught up!</h3>
        <p className="text-gray-500">Your list is clear. Add a new task above to get started.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {sortedTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
