function EmptyState({ filter }) {
  const completed = filter === 'completed'
  return (
    <div className="empty-state">
      <div className="empty-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg></div>
      <h2>{completed ? 'No completed tasks yet' : 'Your list is clear'}</h2>
      <p>{completed ? 'Finish a task and it will appear here.' : 'Add a task above to get started.'}</p>
    </div>
  )
}

export default EmptyState
