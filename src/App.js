import React, { useEffect, useState } from "react";

// ⭐ Animation Styles
const fadeStyles = `
@keyframes fadeIn {
  0% { opacity: 0; transform: scale(0.8) translateY(20px); }
  60% { opacity: 0.7; transform: scale(1.05) translateY(5px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
`;

const API_URL = "https://tasks-app-deploy.onrender.com";

function App() {
  // ⭐ States
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [tasks, setTasks] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  // ⭐ Fetch tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_URL}/task`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  // ⭐ Add Task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !category.trim()) return;

    try {
      const res = await fetch(`${API_URL}/task`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category }),
      });

      const newTask = await res.json();
      setTasks((prev) => [...prev, newTask]);
      setTitle("");
      setCategory("");
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // ⭐ Edit Click
  const handleEditClick = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
    setEditCategory(task.category);
  };

  // ⭐ Mark Completed
  const handleMarkCompleted = async (id) => {
    try {
      const res = await fetch(`${API_URL}/task/complete/${id}`, { method: "PUT" });
      const updated = await res.json();

      setTasks((prev) =>
        prev.map((task) => (task._id === id ? updated : task))
      );
    } catch (err) {
      console.error("Error marking completed:", err);
    }
  };

  // ⭐ Save Edited
  const handleSaveEdit = async (id) => {
    try {
      const res = await fetch(`${API_URL}/task/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          category: editCategory,
        }),
      });

      const updated = await res.json();

      setTasks((prev) =>
        prev.map((t) => (t._id === id ? updated : t))
      );

      setEditId(null);
      setEditTitle("");
      setEditCategory("");
    } catch (err) {
      console.error("Error saving edit:", err);
    }
  };

  // ⭐ Delete Task
  const handleDeleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await fetch(`${API_URL}/task/${id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  // ⭐ Summary
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  // ⭐ Filtered (Search)
  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Animation inject */}
      <style>{fadeStyles}</style>

      {/* Background Theme */}
      <style>
        {`
          body {
            background-color: ${dark ? "#000" : "#fff"};
            transition: 0.4s ease;
          }
        `}
      </style>

      <div
        style={{
          maxWidth: "760px",
          margin: "40px auto",
          fontFamily: "sans-serif",
          backgroundColor: dark ? "#111" : "#f5f5f5",
          color: dark ? "white" : "black",
          padding: "35px",
          borderRadius: "15px",
          boxShadow: dark
            ? "0px 0px 20px rgba(255,255,255,0.1)"
            : "0px 0px 20px rgba(0,0,0,0.1)",
        }}
      >
        {/* ⭐ Title Stylish */}
        <h1
          style={{
            textAlign: "center",
            fontSize: "48px",
            fontFamily: "'Playfair Display', serif",
            letterSpacing: "2px",
            textShadow: dark
              ? "0px 0px 12px rgba(255,255,255,0.5)"
              : "0px 2px 4px rgba(0,0,0,0.2)",
            marginBottom: "30px",
          }}
        >
          ✨ <i>Sadaf’s Tasks App</i> ✨
        </h1>

        {/* ⭐ Theme Toggle */}
        <button
          onClick={() => setDark(!dark)}
          style={{
            padding: "10px 20px",
            borderRadius: "25px",
            backgroundColor: dark ? "#333" : "#ddd",
            color: dark ? "white" : "black",
            fontWeight: "bold",
            float: "right",
            border: "none",
            cursor: "pointer",
            marginBottom: "25px",
          }}
        >
          {dark ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>

        {/* ⭐ ADD TASK SECTION */}
        <h3>Add a Task:</h3>

        <form
          onSubmit={handleAddTask}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "25px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              padding: "12px",
              width: "32%",
              borderRadius: "10px",
              border: dark ? "1px solid #444" : "1px solid #ccc",
              backgroundColor: dark ? "#333" : "white",
              color: dark ? "white" : "black",
            }}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              padding: "12px",
              width: "32%",
              borderRadius: "10px",
              border: dark ? "1px solid #444" : "1px solid #ccc",
              backgroundColor: dark ? "#333" : "white",
              color: dark ? "white" : "black",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "12px 26px",
              borderRadius: "25px",
              background: dark
                ? "linear-gradient(135deg, #66bb6a, #43a047)"
                : "linear-gradient(135deg, #4CAF50, #2E7D32)",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              whiteSpace: "nowrap",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            ➕ Add Task
          </button>
        </form>

        {/* ⭐ Search Bar */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            marginBottom: "20px",
            backgroundColor: dark ? "#333" : "white",
            color: dark ? "white" : "black",
            border: dark ? "1px solid #444" : "1px solid #ccc",
          }}
        />

        {/* ⭐ Summary */}
        <h3>All Tasks:</h3>
        <div
          style={{
            backgroundColor: dark ? "#222" : "white",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          Total: {total} | Completed: {completed} | Pending: {pending}
        </div>

        {/* ⭐ TASK LIST */}
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            style={{
              padding: "15px",
              backgroundColor: dark ? "#222" : "white",
              marginBottom: "15px",
              borderRadius: "10px",
              animation: "fadeIn 0.7s ease",
            }}
          >
            <strong>{task.title}</strong> — {task.category} —{" "}
            {task.completed ? "Completed ✅" : "Not Completed ❌"}

            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => handleMarkCompleted(task._id)}
                disabled={task.completed}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#2196F3",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  marginRight: "10px",
                }}
              >
                {task.completed ? "Already Completed" : "Mark Completed"}
              </button>

              <button
                onClick={() => handleDeleteTask(task._id)}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#E57373",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                }}
              >
                Delete
              </button>
            </div>

            {/* ⭐ EDIT FORM */}
            {editId === task._id && (
              <div style={{ marginTop: "12px" }}>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  style={{
                    padding: "8px",
                    marginRight: "10px",
                    width: "40%",
                    borderRadius: "8px",
                    backgroundColor: dark ? "#333" : "white",
                    color: dark ? "white" : "black",
                  }}
                />

                <input
                  type="text"
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  style={{
                    padding: "8px",
                    marginRight: "10px",
                    width: "40%",
                    borderRadius: "8px",
                    backgroundColor: dark ? "#333" : "white",
                    color: dark ? "white" : "black",
                  }}
                />

                <button
                  onClick={() => handleSaveEdit(task._id)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                  }}
                >
                  Save
                </button>

                <button
                  onClick={() => setEditId(null)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#757575",
                    color: "white",
                    marginLeft: "10px",
                    border: "none",
                    borderRadius: "6px",
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
