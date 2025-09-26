import { Plus } from "lucide-react";

export default function Sidebar({ onAddTask, setGroupBy, open, onClose }) {
  const navItem = (label, count, icon) => (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3 text-sm text-gray-700 hover:text-black cursor-pointer">
        <span className="w-5 h-5 flex items-center justify-center text-gray-400">
          {icon}
        </span>
        <span>{label}</span>
      </div>
      {count !== undefined && (
        <div className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
          {count}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-72 bg-gray shadow p-4 flex-col border-r border-gray-300">
        {/* Top traffic lights and avatar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <img
              src="https://i.pravatar.cc/150?u=me"
              alt="me"
              className="h-8 w-8 rounded-full"
            />
            <button
              onClick={onAddTask}
              className="w-8 h-8 rounded-md bg-white text-black flex items-center justify-center border border-gray-400"
              title="Add task"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <nav className="mb-4">
          {navItem("Inbox", "1 5", "📥")}
          {navItem("Tasks", 5, "✅")}
          {navItem("Calendars", undefined, "📆")}
          {navItem("Drafts", undefined, "📝")}
          {navItem("Sent", undefined, "✉️")}
          <div className="text-xs text-gray-400 mt-2">All</div>
          <div className="text-xs text-gray-400 mt-2">Pin to sidebar</div>
        </nav>

       

        <div className="mb-3">
          <div className="text-xs text-gray-500 uppercase mb-2">
            Team spaces
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
              <span className="w-6 h-6 rounded-full flex items-center justify-center bg-red-100 text-red-600">
                🏷️
              </span>
              <span>Conference Badge</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
              <span className="w-6 h-6 rounded-full flex items-center justify-center bg-gray-100 text-gray-600">
                🛟
              </span>
              <span>Support</span>
              <div className="ml-auto text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                1
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
              <span className="w-6 h-6 rounded-full flex items-center justify-center bg-green-100 text-green-600">
                💼
              </span>
              <span>Sales</span>
              <div className="ml-auto text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                3
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
              <span className="w-6 h-6 rounded-full flex items-center justify-center bg-indigo-100 text-indigo-600">
                🎨
              </span>
              <span>Design</span>
            </div>
          </div>
        </div>

       

        <div className="mb-3">
          <div className="text-xs text-gray-500 uppercase mb-2">Labels</div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
              <span className="w-3 h-3 rounded-full bg-blue-400" />
              <span>CES 2025</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
              <span className="w-3 h-3 rounded-full bg-purple-400" />
              <span>SXSW 2025</span>
            </div>
          </div>
        </div>

       

        <div className="mb-3">
          <div className="text-xs text-gray-500 uppercase mb-2">
            Conversations
          </div>
          <div className="flex flex-col gap-2 text-gray-600">
            <div className="text-sm">Partnership inquiry</div>
            <div className="text-sm">CES 2025 design insp…</div>
          </div>
        </div>

      

        <div className="mb-3">
          <div className="text-xs text-gray-500 uppercase mb-2">Chatrooms</div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/40?u=etienne"
                className="h-8 w-8 rounded-full"
              />
              <span className="text-sm text-gray-700">Etienne</span>
            </div>
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/40?u=rafael"
                className="h-8 w-8 rounded-full"
              />
              <span className="text-sm text-gray-700">Rafael</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile slide-over */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black opacity-30"
            onClick={onClose}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow p-4 overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded hover:bg-gray-100"
              >
                Close
              </button>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/150?u=me"
                  alt="me"
                  className="h-8 w-8 rounded-full"
                />
                <div>
                  <div className="text-sm font-semibold">You</div>
                  <div className="text-xs text-gray-500">5</div>
                </div>
              </div>
              <button
                onClick={onAddTask}
                className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center"
              >
                +
              </button>
            </div>

            {/* reuse same sections for mobile */}
            <nav className="mb-4">
              {navItem("Inbox", "1 5", "📥")}
              {navItem("Tasks", 5, "✅")}
              {navItem("Calendars", undefined, "📆")}
              {navItem("Drafts", undefined, "📝")}
              {navItem("Sent", undefined, "✉️")}
            </nav>

            <div className="border-t my-3" />
            <div className="mb-4">
              <div className="text-xs text-gray-500 uppercase mb-2">
                Team spaces
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center bg-red-100 text-red-600">
                    🏷️
                  </span>
                  <span>Conference Badge</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 cursor-pointer">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center bg-gray-100 text-gray-600">
                    🛟
                  </span>
                  <span>Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
