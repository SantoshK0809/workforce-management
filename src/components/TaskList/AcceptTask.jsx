import React from "react";

const AcceptTask = () => {
  return (
    <div className="min-w-[200px] sm:min-w-[250px] bg-gray-800 border border-gray-700 rounded-2xl p-5 flex-shrink-0 hover:bg-gray-700 transition">
      <div className="flex justify-between items-center">
        <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs">
          Medium
        </span>
        <span className="text-gray-400 text-xs">2 April 2026</span>
      </div>
      <h3 className="text-lg font-semibold mt-4">Build Login UI</h3>
      <p className="text-sm text-gray-400 mt-2">
        Create a responsive login page with validation and UX improvements.
      </p>
      <button className="mt-4 w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-sm font-medium transition">
        Mark as Completed
      </button>
      <button className="mt-4 w-full py-2 rounded-lg bg-red-500 hover:bg-red-600 text-sm font-medium transition">
        Mark as Failed
      </button>
    </div>
  );
};

export default AcceptTask;
