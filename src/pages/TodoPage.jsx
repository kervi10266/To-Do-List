import { useEffect, useMemo, useState } from 'react'
import EmptyState from '../components/EmptyState.jsx'
import FilterBar from '../components/FilterBar.jsx'
import TaskForm from '../components/TaskForm.jsx'
import TaskItem from '../components/TaskItem.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'

const STORAGE_KEY = 'daylist-todos'
const starterTodos = [
  { id: 1, text: 'Review the weekly plan', completed: true, priority: 'medium', dueDate: '', notes: '' },
  { id: 2, text: 'Reply to important messages', completed: false, priority: 'high', dueDate: '', notes: '' },
  { id: 3, text: 'Take a 15 minute walk', completed: false, priority: 'low', dueDate: '', notes: '' },
]

function normalizeTodo(todo) {
  return {
    id: todo.id ?? crypto.randomUUID(),
    text: todo.text ?? '',
    completed: Boolean(todo.completed),
    priority: ['low', 'medium', 'high'].includes(todo.priority) ? todo.priority : 'medium',
    dueDate: todo.dueDate ?? '',
    notes: todo.notes ?? '',
  }
}

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved.map(normalizeTodo) : starterTodos
  } catch (error) {
    console.error('Could not load saved tasks.', error)
    return starterTodos
  }
}

function loadTheme() {
  try {
    const saved = localStorage.getItem('daylist-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch (error) {
    console.error('Could not load the saved theme.', error)
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function TodoPage() {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('all')
  const [theme, setTheme] = useState(loadTheme)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch (error) {
      console.error('Could not save tasks.', error)
    }
  }, [todos])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('daylist-theme', theme)
    } catch (error) {
      console.error('Could not save the theme.', error)
    }
  }, [theme])

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [todos, filter])

  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount
  const progress = todos.length ? (completedCount / todos.length) * 100 : 0

  function addTodo(task) {
    setTodos((current) => [{ id: crypto.randomUUID(), ...task, completed: false }, ...current])
  }

  function toggleTodo(id) {
    setTodos((current) => current.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  function updateTodo(id, changes) {
    setTodos((current) => current.map((todo) => todo.id === id ? { ...todo, ...changes } : todo))
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos((current) => current.filter((todo) => !todo.completed))
  }

  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="brand-mark">D</p>
          <p className="brand-name">Daylist</p>
          <p className="brand-copy">A calm place for everything you need to do.</p>
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="active" href="/tasks">My tasks</a>
        </nav>
        <div className="side-summary">
          <span>Progress</span>
          <strong>{Math.round(progress)}%</strong>
          <div className="side-progress"><span style={{ width: `${progress}%` }} /></div>
          <small>{completedCount} of {todos.length} tasks completed</small>
        </div>
        <ThemeToggle theme={theme} onToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
      </aside>

      <section className="todo-card" aria-label="Todo list">
        <header className="header">
          <div><p className="eyebrow">{today}</p><h1>My tasks</h1><p className="subtitle">{activeCount ? `${activeCount} ${activeCount === 1 ? 'task' : 'tasks'} left` : 'Everything is done'}</p></div>
          <div className="header-actions">
            <div className="date-badge" aria-hidden="true">{new Date().getDate()}</div>
          </div>
        </header>
        <div className="progress-track" aria-label={`${Math.round(progress)}% complete`}><span style={{ width: `${progress}%` }} /></div>
        <TaskForm onAdd={addTodo} />
        <FilterBar filter={filter} onFilter={setFilter} completedCount={completedCount} onClearCompleted={clearCompleted} />
        <div className="todo-list">
          {visibleTodos.length ? visibleTodos.map((todo) => <TaskItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} onUpdate={updateTodo} />) : <EmptyState filter={filter} />}
        </div>
        <footer><span>{todos.length} total</span><span>{completedCount} completed</span></footer>
      </section>
    </main>
  )
}

export default TodoPage
