import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-zinc-50 py-20 px-4 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-zinc-50 mb-3">
            Todo List
          </h1>
          <p className="text-gray-500 dark:text-zinc-400 text-lg">
            A minimal, modern way to manage your tasks.
          </p>
        </header>

        <main>
          <TodoInput />
          <TodoList />
        </main>
      </div>
    </div>
  )
}

export default App
