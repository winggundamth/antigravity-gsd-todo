import React, { useState } from 'react'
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-8">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white text-gray-900 placeholder-gray-400 shadow-sm"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-colors shadow-lg shadow-blue-200 flex items-center justify-center aspect-square"
          aria-label="Add task"
        >
          <Plus size={24} />
        </button>
      </div>
      <div className="flex gap-2">
        {(['low', 'medium', 'high'] as Priority[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPriority(p)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium capitalize transition-all border",
              priority === p 
                ? "bg-gray-900 text-white border-gray-900" 
                : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
            )}
          >
            {p}
          </button>
        ))}
      </div>
    </form>
  )
}
