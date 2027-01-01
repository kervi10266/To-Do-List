import { useState } from 'react'

function formatDueDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${value}T00:00:00`))
}

function TaskItem({ todo, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo)

  function startEditing() {
    setDraft(todo)
    setEditing(true)
  }

  function save(event) {
    event.preventDefault()
    const text = draft.text.trim()
    if (!text) return
    onUpdate(todo.id, { ...draft, text, notes: draft.notes.trim() })
    setEditing(false)
  }

  if (editing) {
    return (
      <form className="todo-item edit-item" onSubmit={save}>
        <input className="edit-text" value={draft.text} onChange={(event) => setDraft({ ...draft, text: event.target.value })} aria-label="Task name" autoFocus />
        <select value={draft.priority} onChange={(event) => setDraft({ ...draft, priority: event.target.value })} aria-label="Priority"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
        <input type="date" value={draft.dueDate} onChange={(event) => setDraft({ ...draft, dueDate: event.target.value })} aria-label="Due date" />
        <textarea value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} aria-label="Notes" placeholder="Notes" />
        <div className="edit-actions"><button type="submit">Save</button><button type="button" onClick={() => setEditing(false)}>Cancel</button></div>
      </form>
    )
  }

  return (
    <article className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button type="button" className="check-button" onClick={() => onToggle(todo.id)} aria-label={todo.completed ? 'Mark active' : 'Mark complete'} aria-pressed={todo.completed}>
        {todo.completed && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>}
      </button>
      <div className="todo-content">
        <span className="todo-text">{todo.text}</span>
        <div className="todo-meta"><span className={`priority priority-${todo.priority}`}>{todo.priority}</span>{todo.dueDate && <span>Due {formatDueDate(todo.dueDate)}</span>}</div>
        {todo.notes && <p className="todo-notes">{todo.notes}</p>}
      </div>
      <button type="button" className="edit-button" onClick={startEditing} aria-label={`Edit ${todo.text}`}>Edit</button>
      <button type="button" className="delete-button" onClick={() => onDelete(todo.id)} aria-label={`Delete ${todo.text}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg></button>
    </article>
  )
}

export default TaskItem
