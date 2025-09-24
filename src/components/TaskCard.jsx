export default function TaskCard({ task }) {
  return (
    <div className="bg-white shadow rounded-lg p-4 border hover:shadow-md transition">
      <h3 className="font-semibold text-md">{task.title}</h3>
      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
      <p className="text-xs text-gray-500 mt-2">
        <span className="font-medium">Due:</span> {task.dueDate}
      </p>
      <div className="flex flex-wrap gap-2 mt-3">
        {task.labels.map((label, i) => (
          <span
            key={i}
            className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
