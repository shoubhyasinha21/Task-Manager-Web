function Stats({ stats }) {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>{stats.total}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{stats.completed}</h3>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h3>{stats.pending}</h3>
        <p>Pending</p>
      </div>

      <div className="stat-card">
        <h3>{stats.overdue}</h3>
        <p>Overdue</p>
      </div>
    </div>
  );
}

export default Stats;