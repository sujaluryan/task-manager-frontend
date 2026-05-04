import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    project: "",
  });

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // 🔥 FETCH DATA
  useEffect(() => {
    fetchDashboard();
    fetchTasks();
    fetchUsers();
    fetchProjects();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 CREATE TASK
  const createTask = async () => {
    try {
      await API.post("/tasks", form);
      fetchTasks();
      setForm({ title: "", description: "", assignedTo: "", project: "" });
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 DELETE TASK
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/tasks/${id}`, { status });
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 LOGOUT
  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <h1>🚀 Dashboard ({role})</h1>

      {/* STATS */}
      <div style={styles.stats}>
        <p>Total: {stats.total || 0}</p>
        <p>Completed: {stats.completed || 0}</p>
        <p>Pending: {stats.pending || 0}</p>
        <p>Overdue: {stats.overdue || 0}</p>
      </div>

      <button onClick={logout} style={styles.logout}>
        Logout
      </button>

      {/* ADMIN CREATE TASK */}
      {role === "admin" && (
        <div style={styles.card}>
          <h3>Create Task</h3>

          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            style={styles.input}
          />

          <select
            name="assignedTo"
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select User</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name} ({u.email})
              </option>
            ))}
          </select>

          <select
            name="project"
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Project</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title}
              </option>
            ))}
          </select>

          <button onClick={createTask} style={styles.button}>
            Create Task
          </button>
        </div>
      )}

      {/* TASK LIST */}
      <h2>📋 Tasks</h2>

      {tasks.map((t) => (
        <div key={t._id} style={styles.task}>
          <h4>{t.title}</h4>
          <p>{t.description}</p>

          <select
            value={t.status}
            onChange={(e) => updateStatus(t._id, e.target.value)}
            style={styles.input}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {role === "admin" && (
            <button onClick={() => deleteTask(t._id)} style={styles.delete}>
              Delete
            </button>
          )}
        </div>
      ))}

      {/* 🔥 KANBAN BOARD */}
      <h2>📊 Kanban Board</h2>

      <div style={styles.kanban}>
        <div style={styles.column}>
          <h3>🕒 Pending</h3>
          {tasks
            .filter((t) => t.status === "pending")
            .map((t) => (
              <div key={t._id} style={styles.cardMini}>
                {t.title}
              </div>
            ))}
        </div>

        <div style={styles.column}>
          <h3>⚡ In Progress</h3>
          {tasks
            .filter((t) => t.status === "in-progress")
            .map((t) => (
              <div key={t._id} style={styles.cardMini}>
                {t.title}
              </div>
            ))}
        </div>

        <div style={styles.column}>
          <h3>✅ Completed</h3>
          {tasks
            .filter((t) => t.status === "completed")
            .map((t) => (
              <div key={t._id} style={styles.cardMini}>
                {t.title}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// 🎨 STYLES
const styles = {
  container: {
    padding: "20px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white",
  },

  stats: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },

  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
  },

  input: {
    display: "block",
    marginBottom: "10px",
    padding: "10px",
    width: "100%",
  },

  button: {
    padding: "10px",
    background: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },

  logout: {
    background: "red",
    padding: "8px",
    marginBottom: "20px",
  },

  task: {
    background: "#1e293b",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px",
  },

  delete: {
    background: "red",
    marginTop: "10px",
    padding: "5px",
  },

  kanban: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
  },

  column: {
    flex: 1,
    background: "#1e293b",
    padding: "15px",
    borderRadius: "10px",
  },

  cardMini: {
    background: "#334155",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "5px",
  },
};