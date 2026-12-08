const STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export default function TaskFilter({
  filter,
  onFilterChange,
  priorityFilter,
  onPriorityChange,
  query,
  onQueryChange,
  counts,
}) {
  return (
    <section className="filters" aria-label="Filter tasks">
      <div className="segmented" role="group" aria-label="Status">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={filter === opt.value ? "active" : ""}
            aria-pressed={filter === opt.value}
            onClick={() => onFilterChange(opt.value)}
          >
            {opt.label} <span className="count">{counts[opt.value]}</span>
          </button>
        ))}
      </div>

      <div className="filter-row">
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search tasks"
          aria-label="Search tasks"
        />
        <select
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value)}
          aria-label="Filter by priority"
        >
          <option value="any">Any priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </section>
  );
}
