import TaskCard from "./TaskCard";

export default function TaskColumn({ title, tasks }) {
  return (
    <div className="bg-gray-50 rounded-lg shadow p-4">
      <h2 className="font-bold text-lg mb-4">{title}</h2>
      <div className="flex flex-col gap-4">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
