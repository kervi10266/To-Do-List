function FilterBar({ filter, onFilter, completedCount, onClearCompleted }) {
  return (
    <div className="toolbar">
      <div className="filters" aria-label="Filter tasks">
        {['all', 'active', 'completed'].map((value) => (
          <button type="button" key={value} className={filter === value ? 'active' : ''} onClick={() => onFilter(value)}>{value}</button>
        ))}
      </div>
      {completedCount > 0 && <button className="clear-button" type="button" onClick={onClearCompleted}>Clear completed</button>}
    </div>
  )
}

export default FilterBar
