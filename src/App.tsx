import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-2">
            Todo List
          </h1>
          <p className="text-gray-500">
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
