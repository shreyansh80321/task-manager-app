import React from "react";

export default function RightRail() {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:items-center lg:justify-start lg:pr-4 lg:pl-4">
      <div className="flex flex-col gap-3 sticky top-20">
        <button className="w-10 h-10 rounded-full bg-white border shadow-sm flex items-center justify-center">
          🗂️
        </button>
        <button className="w-10 h-10 rounded-full bg-white border shadow-sm flex items-center justify-center">
          ✅
        </button>
        <button className="w-10 h-10 rounded-full bg-white border shadow-sm flex items-center justify-center">
          📎
        </button>
        <button className="w-10 h-10 rounded-full bg-white border shadow-sm flex items-center justify-center">
          ⋯
        </button>
      </div>
    </aside>
  );
}

