import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  return (
    <div className="flex w-full h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Topbar />
        <TaskList />
      </div>
    </div>
  );
}
