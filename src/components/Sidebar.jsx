export default function Sidebar({ onAddTask, setGroupBy, open, onClose }) {
  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-64 bg-white shadow p-5 flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/150?u=me"
              alt="me"
              className="h-10 w-10 rounded-full"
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

        <h3 className="mt-2 font-semibold text-gray-700">Group By</h3>
        <button
          onClick={() => setGroupBy("assignee")}
          className="text-left mt-3 text-sm text-gray-600 hover:text-blue-500"
        >
          Assignee
        </button>
        <button
          onClick={() => setGroupBy("label")}
          className="text-left mt-2 text-sm text-gray-600 hover:text-blue-500"
        >
          Label
        </button>
      </div>

      {/* Mobile slide-over */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black opacity-30"
            onClick={onClose}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow p-5">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/150?u=me"
                  alt="me"
                  className="h-10 w-10 rounded-full"
                />
                <div>
                  <div className="text-sm font-semibold">You</div>
                  <div className="text-xs text-gray-500">5</div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded hover:bg-gray-100"
              >
                Close
              </button>
            </div>

            <h3 className="mt-2 font-semibold text-gray-700">Group By</h3>
            <button
              onClick={() => setGroupBy("assignee")}
              className="text-left mt-3 text-sm text-gray-600 hover:text-blue-500"
            >
              Assignee
            </button>
            <button
              onClick={() => setGroupBy("label")}
              className="text-left mt-2 text-sm text-gray-600 hover:text-blue-500"
            >
              Label
            </button>
            <div className="mt-6">
              <button
                onClick={onAddTask}
                className="w-full rounded-md bg-blue-500 text-white py-2"
              >
                + New Task
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
