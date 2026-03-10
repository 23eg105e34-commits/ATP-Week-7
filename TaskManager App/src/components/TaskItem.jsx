function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div className="task-card">
      <div>
        <h4 className={task.completed ? "completed" : ""}>
          {task.title}
        </h4>
        <small>Priority: {task.priority}</small>
      </div>

      <div>
        <button onClick={() => toggleTask(task.id)}className="complete-btn">
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => deleteTask(task.id)}className="delete-btn" style={{marginLeft:"6px"}} >
          Delete
        </button>
      </div>
    </div>
  );
}
export default TaskItem;