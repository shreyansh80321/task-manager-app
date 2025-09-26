export default function TaskItem({ title, assignee, due, tags, avatar }) {
  return (
    <div className="flex items-center justify-between py-2 px-3 border-gray-100 hover:bg-gray-50">
      <div className="flex items-center gap-3">
        <input type="checkbox" className="w-4 h-4" />
        <div>
          <p className="font-medium text-sm">
            <span className="font-semibold">{assignee}</span> • {title}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
          {due}
        </span>
        {tags.map((t, idx) => (
          <span
            key={idx}
            className="text-xs bg-gray-100 px-2 py-1 rounded-full"
          >
            {t}
          </span>
        ))}
        <img src={avatar} alt={assignee} className="w-6 h-6 rounded-full" />
      </div>
    </div>
  );
}
