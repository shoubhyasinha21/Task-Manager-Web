import { useEffect, useState } from "react";
import API from "../api";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Stats from "../components/Stats";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0
  });

  const [loading, setLoading] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const [filters, setFilters] = useState({
    status: "all",
    search: "",
    sort: "newest"
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const query = `?status=${filters.status}&search=${filters.search}&sort=${filters.sort}`;
      const res = await API.get(`/tasks${query}`);

      setTasks(res.data);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await API.get("/tasks/stats");
      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [filters]);

  const addOrUpdateTask = async (form) => {
    try {
      if (editTask) {
        await API.put(`/tasks/${editTask._id}`, form);
        toast.success("Task updated");
        setEditTask(null);
      } else {
        await API.post("/tasks", form);
        toast.success("Task added");
      }

      fetchTasks();
      fetchStats();
    } catch (error) {
      toast.error(error.response?.data?.message || "Action failed");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
      fetchStats();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const toggleTask = async (id) => {
    try {
      await API.patch(`/tasks/${id}/toggle`);
      fetchTasks();
      fetchStats();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  const deleteCompleted = async () => {
    try {
      await API.delete("/tasks/completed/all");
      toast.success("Completed tasks deleted");
      fetchTasks();
      fetchStats();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <>
      <Navbar />

      <main className="dashboard">
        <h1>My Task Dashboard</h1>

        <Stats stats={stats} />

        <TaskForm
          onSubmit={addOrUpdateTask}
          editTask={editTask}
          onCancel={() => setEditTask(null)}
        />

        <div className="filters">
          <input
            type="text"
            placeholder="Search task..."
            value={filters.search}
            onChange={(e) =>
              setFilters({ ...filters, search: e.target.value })
            }
          />

          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value })
            }
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          <select
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Due Date</option>
          </select>

          <button onClick={deleteCompleted}>Delete Completed</button>
        </div>

        {loading ? (
          <h3>Loading tasks...</h3>
        ) : (
          <div className="task-grid">
            {tasks.length === 0 ? (
              <p>No tasks found</p>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onDelete={deleteTask}
                  onToggle={toggleTask}
                  onEdit={setEditTask}
                />
              ))
            )}
          </div>
        )}
      </main>
    </>
  );
}

export default Dashboard;