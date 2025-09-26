import { useTasks } from "../context/TaskContext";
import TaskRow from "./TaskRow";

export default function TaskList({
  groupBy,
  search = "",
  assigneeFilter = "All",
}) {
  const { tasks } = useTasks();

  // Apply search filtering
  const filtered = tasks.filter((t) => {
    if (assigneeFilter && assigneeFilter !== "All") {
      if (t.assignee !== assigneeFilter) return false;
    }
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      (t.description || "").toLowerCase().includes(q) ||
      (t.assignee || "").toLowerCase().includes(q) ||
      (t.labels || []).join(" ").toLowerCase().includes(q)
    );
  });

  // Group tasks
  const grouped = filtered.reduce((acc, task) => {
    if (groupBy === "assignee") {
      const key = task.assignee || "Unassigned";
      if (!acc[key]) acc[key] = [];
      acc[key].push(task);
    } else {
      // when grouping by label, create a group per label
      const labels =
        task.labels && task.labels.length ? task.labels : ["No Label"];
      labels.forEach((label) => {
        if (!acc[label]) acc[label] = [];
        acc[label].push(task);
      });
    }
    return acc;
  }, {});

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {Object.keys(grouped).map((group) => (
          <div key={group} className="border-gray-100">
            <h2 className="px-6 py-3 font-semibold text-gray-700 flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <span className="text-gray-600">{group}</span>
                <span className="text-gray-400 text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                  {grouped[group].length}
                </span>
              </div>
              <div className="text-gray-400">{/* controls placeholder */}</div>
            </h2>
            <div>
              {grouped[group].map((task) => (
                <TaskRow key={task.id} task={task} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
