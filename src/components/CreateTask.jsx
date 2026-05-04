import { useState } from "react";
import { createTask } from "../services/taskService";
import "../index.css";

function CreateTask({ refresh }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    project: "",
    assignedTo: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTask(form);
    refresh();
    setForm({ title: "", description: "", project: "", assignedTo: "" });
  };

  return (
    <div className="card">
      <h2>➕ Create Task</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          placeholder="Project ID"
          value={form.project}
          onChange={(e) =>
            setForm({ ...form, project: e.target.value })
          }
        />

        <input
          placeholder="Assigned User ID"
          value={form.assignedTo}
          onChange={(e) =>
            setForm({ ...form, assignedTo: e.target.value })
          }
        />

        <button type="submit">Create Task</button>
      </form>
    </div>
  );
}

export default CreateTask;