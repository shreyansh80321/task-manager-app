import { useState, useEffect } from "react";
import { useTasks } from "../context/TaskContext";
import { RiExpandUpDownLine } from "react-icons/ri";

export default function Topbar({
  onAddTask,
  search,
  setSearch,
  assigneeFilter,
  setAssigneeFilter,
  onToggleSidebar,
}) {
  const { tasks } = useTasks();
  const [open, setOpen] = useState(false);
  const [assignees, setAssignees] = useState([]);

  useEffect(() => {
    const unique = Array.from(
      new Set(tasks.map((t) => t.assignee).filter(Boolean))
    );
    setAssignees(unique);
  }, [tasks]);

  return (
    <div className="flex items-center justify-between px-4 md:px-6 py-3 border-gray-100 bg-white shadow-sm">
      <div className="flex items-center gap-3 flex-1">
        {/* Mobile hamburger to toggle sidebar */}
        <button
          onClick={onToggleSidebar}
          className="md:hidden p-2 rounded-md hover:bg-gray-100"
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M4 6h16M4 12h16M4 18h16"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="relative flex-1">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M21 21l-4.35-4.35"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="11"
                cy="11"
                r="6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="border rounded-2xl border-white pl-12 pr-4 py-3 text-sm w-full bg-gray-100 focus:ring focus:ring-blue-200 search-small"
          />
        </div>

        {/* small filter pill between search and assignees (placeholder design element) */}
        <div className="hidden sm:inline-block">
          <button className="text-lg border rounded-2xl border-white px-3 py-1 bg-gray-100 shadow-sm text-gray-600">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="inline-block text-gray-400"
            >
              <path
                d="M3 5h18M7 12h10M10 19h4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Assignees dropdown pill */}
        <div className="relative">
          <button
            onClick={() => setOpen((s) => !s)}
            className="text-sm border rounded-2xl border-white px-4 py-2 bg-gray-100 hover:bg-gray-100 flex items-center gap-2"
            aria-expanded={open}
          >
            <RiExpandUpDownLine />
            {assigneeFilter === "All" ? "Assignees" : assigneeFilter}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow z-20">
              <button
                className={`block w-full text-left px-4 py-2 text-sm ${
                  assigneeFilter === "All" ? "bg-gray-100" : ""
                }`}
                onClick={() => {
                  setAssigneeFilter("All");
                  setOpen(false);
                }}
              >
                All
              </button>
              {assignees.map((a) => (
                <button
                  key={a}
                  className={`block w-full text-left px-4 py-2 text-sm ${
                    assigneeFilter === a ? "bg-gray-100" : ""
                  }`}
                  onClick={() => {
                    setAssigneeFilter(a);
                    setOpen(false);
                  }}
                >
                  {a}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
