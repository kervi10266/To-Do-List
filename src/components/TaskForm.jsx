import { useState } from 'react'

const emptyTask = { text: '', priority: 'medium', dueDate: '', notes: '' }

function TaskForm({ onAdd }) {
  const [task, setTask] = useState(emptyTask)

  function update(field, value) {
    setTask((current) => ({ ...current, [field]: value }))
  }

  function submit(event) {
    event.preventDefault()
    const text = task.text.trim()
    if (!text) return
    onAdd({ ...task, text, notes: task.notes.trim() })
    setTask(emptyTask)
  }

  return (
    <form className="add-form" onSubmit={submit}>
      <div className="add-main-row">
        <label htmlFor="new-todo" className="sr-only">Add a task</label>
        <input id="new-todo" value={task.text} onChange={(event) => update('text', event.target.value)} placeholder="What needs to be done?" autoComplete="off" />
        <button type="submit" aria-label="Add task">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </button>
      </div>
      <div className="add-options">
        <label>Priority<select value={task.priority} onChange={(event) => update('priority', event.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
        <label>Due date<input type="date" value={task.dueDate} onChange={(event) => update('dueDate', event.target.value)} /></label>
        <label className="notes-field">Notes<input value={task.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Optional details" /></label>
      </div>
    </form>
  )
}

export default TaskForm
