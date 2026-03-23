import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useTodoStore } from '../store/useTodoStore'
import { Priority } from '../types'
import { cn } from '../utils/lib'

export const TodoInput = () => {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const addTodo = useTodoStore((state) => state.addTodo)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    addTodo(text.trim(), priority)
    setText('')
    setPriority('medium')
  }

  return (
    <motion.form 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      onSubmit={handleSubmit} 
      className="flex flex-col gap-4 mb-10"
    >
      <div className="flex gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-5 py-4 rounded-2xl border border-gray-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-50 placeholder-gray-400 dark:placeholder-zinc-500 shadow-sm"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white p-4 rounded-2xl transition-all shadow-lg shadow-blue-200 dark:shadow-none flex items-center justify-center aspect-square"
          aria-label="Add task"
        >
          <Plus size={24} strokeWidth={2.5} />
        </button>
      </div>
      <div className="flex gap-2">
        {(['low', 'medium', 'high'] as Priority[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPriority(p)}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border",
              priority === p 
                ? "bg-gray-900 dark:bg-zinc-50 text-white dark:text-zinc-900 border-gray-900 dark:border-zinc-50" 
                : "bg-white dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700"
            )}
          >
            {p}
          </button>
        ))}
      </div>
    </motion.form>
  )
}
