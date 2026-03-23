import { Trash2, Check, Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { motion } from 'framer-motion'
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
    low: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    medium: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    high: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  }

  return (
    <div className={cn(
      "group flex items-center gap-4 p-5 mb-4 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md dark:hover:border-zinc-700 transition-all",
      todo.completed && "opacity-60 bg-gray-50 dark:bg-zinc-900/50"
    )}>
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={() => toggleTodo(todo.id)}
        className={cn(
          "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
          todo.completed 
            ? "bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500 text-white" 
            : "border-gray-300 dark:border-zinc-700 hover:border-blue-500 dark:hover:border-blue-400 bg-white dark:bg-zinc-900"
        )}
      >
        {todo.completed && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            <Check size={14} strokeWidth={3} />
          </motion.div>
        )}
      </motion.button>

      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-gray-900 dark:text-zinc-50 font-semibold truncate transition-all",
          todo.completed && "line-through text-gray-400 dark:text-zinc-500 font-normal"
        )}>
          {todo.text}
        </p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className={cn(
            "text-[10px] uppercase tracking-widest font-black px-1.5 py-0.5 rounded",
            priorityColors[todo.priority]
          )}>
            {todo.priority}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-gray-400 dark:text-zinc-500 font-medium">
            <Clock size={11} />
            {formatDistanceToNow(new Date(todo.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 dark:text-zinc-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
        aria-label="Delete task"
      >
        <Trash2 size={20} />
      </motion.button>
    </div>
  )
}
