import { Trash2, Check, Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { Todo } from '../types'
import { useTodoStore } from '../store/useTodoStore'
import { cn } from '../utils/lib'

interface TodoItemProps {
  todo: Todo
}

export const TodoItem = ({ todo }: TodoItemProps) => {
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const deleteTodo = useTodoStore((state) => state.deleteTodo)

  const priorityColors = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-blue-100 text-blue-700',
    high: 'bg-red-100 text-red-700',
  }

  return (
    <div className={cn(
      "group flex items-center gap-4 p-4 mb-3 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-2",
      todo.completed && "opacity-75 bg-gray-50"
    )}>
      <button
        onClick={() => toggleTodo(todo.id)}
        className={cn(
          "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
          todo.completed 
            ? "bg-blue-600 border-blue-600 text-white" 
            : "border-gray-300 hover:border-blue-500 bg-white"
        )}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-gray-900 font-medium truncate transition-all",
          todo.completed && "line-through text-gray-400"
        )}>
          {todo.text}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <span className={cn(
            "text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded",
            priorityColors[todo.priority]
          )}>
            {todo.priority}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-gray-400">
            <Clock size={10} />
            {formatDistanceToNow(new Date(todo.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}
