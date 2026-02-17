function TaskSummary({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="summary">
      <div className="summary-card">
        <h3>{total}</h3>
        <p>Total</p>
      </div>
      <div className="summary-card green">
        <h3>{completed}</h3>
        <p>Completed</p>
      </div>
      <div className="summary-card orange">
        <h3>{pending}</h3>
        <p>Pending</p>
      </div>
    </div>
  );
}

export default TaskSummary;