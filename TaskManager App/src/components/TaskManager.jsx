import { useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
function TaskManager() {
  const [tasks, setTasks] = useState([]);

  const addTask = (taskObj) => {
    const newTask = {
      ...taskObj,
      id: Date.now(),
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>task.id === id ? { ...task, completed: !task.completed } : task)
    );
  };
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="task-manager">
      <h1>Task Manager</h1>
      <AddTaskForm addTask={addTask} />

      <h3>
        Total Tasks: {tasks.length} | Completed: {completedCount}
      </h3>

      <TaskList tasks={tasks} deleteTask={deleteTask}toggleTask={toggleTask}/>
    </div>
  );
}
export default TaskManager;