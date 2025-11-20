import React, { useEffect, useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    const load = async () => {
      await fetchTasks();
    };
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!title) return;
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const del = async (id) => {
    if (!window.confirm("Delete?")) return;
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggle = async (t) => {
    await API.put(`/tasks/${t._id}`, { done: !t.done });
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6">
      <div className="max-w-3xl mx-auto flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Hi, {user?.name || "User"}
        </h2>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 cursor-pointer"
        >
          Logout
        </button>
      </div>

      <div className="max-w-3xl mx-auto bg-white shadow-md p-6 rounded-xl mb-6">
        <form onSubmit={add} className="flex gap-3">
          <input
            type="text"
            placeholder="New task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Add
          </button>
        </form>
      </div>

      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-4">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No tasks added yet.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {tasks.map((t) => (
              <li
                key={t._id}
                className="flex items-center justify-between py-3"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggle(t)}
                    className="w-5 h-5"
                  />

                  <span
                    className={`text-lg ${
                      t.done ? "line-through text-gray-400" : "text-gray-800"
                    }`}
                  >
                    {t.title}
                  </span>
                </div>

                <button
                  onClick={() => del(t._id)}
                  className="text-red-500 hover:text-red-700 cursor-pointer"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
