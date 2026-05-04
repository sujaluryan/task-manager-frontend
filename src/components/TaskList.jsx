import { useEffect, useState } from "react";
import { getTasks, updateTask, deleteTask } from "../services/taskService";
import "../index.css";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const getColor = (status) => {
    if (status === "completed") return "#22c55e";
    if (status === "in-progress") return "#facc15";
    return "#ef4444";
  };

  return (
    <div>
      <h2>📋 Tasks</h2>

      {tasks.map((task) => (
        <div className="card" key={task._id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>

          <p style={{ color: getColor(task.status) }}>
            Status: {task.status}
          </p>

          <select
            value={task.status}
            onChange={(e) =>
              updateTask(task._id, { status: e.target.value }).then(fetchTasks)
            }
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <button onClick={() => deleteTask(task._id).then(fetchTasks)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;