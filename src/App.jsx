import { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskSummary from "./components/TaskSummary";
import TaskInput from "./components/TaskInput";
import TaskItem from "./components/TaskItem";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    console.log("Tasks updated:", tasks);
  }, [tasks]);

  useEffect(() => {
    console.log("Theme changed — Dark mode:", darkMode);
  }, [darkMode]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="container">
        <Header darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />
        <TaskSummary tasks={tasks} />
        <TaskInput onAdd={addTask} />

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet! Add one above 👆</p>
          ) : (
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;