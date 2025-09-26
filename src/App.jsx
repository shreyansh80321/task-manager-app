import { useState } from "react";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal.jsx";
import RightRail from "./components/RightRail";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [groupBy, setGroupBy] = useState("assignee");
  const [search, setSearch] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar: hidden on small screens, slide-over when open */}
      <Sidebar
        onAddTask={() => setShowModal(true)}
        setGroupBy={setGroupBy}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col">
        <Topbar
          onAddTask={() => setShowModal(true)}
          search={search}
          setSearch={setSearch}
          assigneeFilter={assigneeFilter}
          setAssigneeFilter={setAssigneeFilter}
          onToggleSidebar={() => setSidebarOpen((s) => !s)}
        />
        <TaskList
          groupBy={groupBy}
          search={search}
          assigneeFilter={assigneeFilter}
        />
      </div>
      <RightRail />
      {showModal && <AddTaskModal close={() => setShowModal(false)} />}

    </div>
  );
}
