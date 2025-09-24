import { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function AddTaskModal({ close }) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("");
  const [labels, setLabels] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask({
      title,
      description,
      assignee,
      labels: labels.split(",").map((l) => l.trim()),
      dueDate,
    });
    close();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl w-96 shadow-lg"
      >
        <h2 className="font-bold text-xl mb-4">Add Task</h2>
        <input
          type="text"
          placeholder="Title"
          className="border p-2 w-full mb-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-3 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Assignee"
          className="border p-2 w-full mb-3 rounded"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Labels (comma separated)"
          className="border p-2 w-full mb-3 rounded"
          value={labels}
          onChange={(e) => setLabels(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 w-full mb-4 rounded"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={close}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
