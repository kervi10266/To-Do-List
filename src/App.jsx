import { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'daylist-todos'

const starterTodos = [
  { id: 1, text: 'Review the weekly plan', completed: true },
  { id: 2, text: 'Reply to important messages', completed: false },
  { id: 3, text: 'Take a 15 minute walk', completed: false },
]

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : starterTodos
  } catch {
    return starterTodos
  }
}

function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [todos, filter])

  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount
  const progress = todos.length ? (completedCount / todos.length) * 100 : 0

  function addTodo(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return
    setTodos((current) => [
      { id: crypto.randomUUID(), text, completed: false },
      ...current,
    ])
    setInput('')
  }

  function toggleTodo(id) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos((current) => current.filter((todo) => !todo.completed))
  }

  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  return (
    <main className="app-shell">
      <section className="todo-card" aria-label="Todo list">
        <header className="header">
          <div>
            <p className="eyebrow">{today}</p>
            <h1>My tasks</h1>
            <p className="subtitle">
              {activeCount
                ? `${activeCount} ${activeCount === 1 ? 'task' : 'tasks'} left`
                : 'Everything is done'}
            </p>
          </div>
          <div className="date-badge" aria-hidden="true">
            {new Date().getDate()}
          </div>
        </header>

        <div className="progress-track" aria-label={`${Math.round(progress)}% complete`}>
          <span style={{ width: `${progress}%` }} />
        </div>

        <form className="add-form" onSubmit={addTodo}>
          <label htmlFor="new-todo" className="sr-only">
            Add a task
          </label>
          <input
            id="new-todo"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="What needs to be done?"
            autoComplete="off"
          />
          <button type="submit" aria-label="Add task">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </form>

        <div className="toolbar">
          <div className="filters" aria-label="Filter tasks">
            {['all', 'active', 'completed'].map((value) => (
              <button
                type="button"
                key={value}
                className={filter === value ? 'active' : ''}
                onClick={() => setFilter(value)}
              >
                {value}
              </button>
            ))}
          </div>
          {completedCount > 0 && (
            <button className="clear-button" type="button" onClick={clearCompleted}>
              Clear completed
            </button>
          )}
        </div>

        <div className="todo-list">
          {visibleTodos.length ? (
            visibleTodos.map((todo) => (
              <article className={`todo-item ${todo.completed ? 'completed' : ''}`} key={todo.id}>
                <button
                  type="button"
                  className="check-button"
                  onClick={() => toggleTodo(todo.id)}
                  aria-label={todo.completed ? 'Mark active' : 'Mark complete'}
                  aria-pressed={todo.completed}
                >
                  {todo.completed && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  )}
                </button>
                <span className="todo-text">{todo.text}</span>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label={`Delete ${todo.text}`}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14" />
                  </svg>
                </button>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </div>
              <h2>{filter === 'completed' ? 'No completed tasks yet' : 'Your list is clear'}</h2>
              <p>
                {filter === 'completed'
                  ? 'Finish a task and it will appear here.'
                  : 'Add a task above to get started.'}
              </p>
            </div>
          )}
        </div>

        <footer>
          <span>{todos.length} total</span>
          <span>{completedCount} completed</span>
        </footer>
      </section>
    </main>
  )
}

export default App
