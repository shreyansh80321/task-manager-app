import { useTasks } from "../context/TaskContext";

export default function TaskRow({ task }) {
  const { toggleComplete } = useTasks();

  const getDueDateStatus = () => {
    const today = new Date().toISOString().split("T")[0];
    if (task.dueDate === today)
      return { text: "Today", color: "bg-yellow-100 text-yellow-700" };
    if (task.dueDate < today)
      return { text: "Yesterday", color: "bg-red-100 text-red-600" };
    return { text: task.dueDate, color: "bg-gray-100 text-gray-700" };
  };

  const status = getDueDateStatus();

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-6 py-3 hover:bg-gray-50 border-t transition ${
        task.completed ? "opacity-60 line-through" : ""
      }`}
    >
      {/* Left section */}
      <div className="flex items-start sm:items-center gap-3">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={!!task.completed}
            onChange={() => toggleComplete(task.id)}
            className="h-6 w-6 rounded border-gray-300 cursor-pointer"
          />
        </label>
        <img
          src={`https://i.pravatar.cc/150?u=${task.assignee}`}
          alt={task.assignee}
          className="h-9 w-9 rounded-full"
        />
        <div className="min-w-0">
          <p className="font-medium text-gray-800 truncate">{task.title}</p>
          <p className="text-sm text-gray-500 truncate w-full md:w-80">
            {task.description}
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="mt-3 sm:mt-0 flex items-center gap-3 flex-wrap">
        <span className={`px-3 py-1 text-xs rounded-full ${status.color}`}>
          {status.text}
        </span>
        <div className="flex gap-2 flex-wrap">
          {(task.labels || []).map((label, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600"
            >
              {label}
            </span>
          ))}
        </div>
        <button
          className="ml-2 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100"
          aria-label="details"
          title="Details"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M12 5v14M5 12h14"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
