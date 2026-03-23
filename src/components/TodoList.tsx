import { AnimatePresence, motion } from 'framer-motion'
import { useTodoStore } from '../store/useTodoStore'
import { TodoItem } from './TodoItem'

export const TodoList = () => {
  const todos = useTodoStore((state) => state.todos)
  const sortedTodos = [...todos].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  if (todos.length === 0) {
    return (
      <div className="py-24 text-center animate-in fade-in zoom-in-95 duration-700">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-zinc-50 mb-3 tracking-tight">All caught up!</h3>
        <p className="text-gray-500 dark:text-zinc-400 text-lg">Your list is clear. Add a new task above to get started.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col relative">
      <AnimatePresence mode="popLayout" initial={false}>
        {sortedTodos.map((todo) => (
          <motion.div
            key={todo.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            transition={{ 
              type: "spring", 
              stiffness: 500, 
              damping: 30, 
              mass: 1 
            }}
          >
            <TodoItem todo={todo} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
