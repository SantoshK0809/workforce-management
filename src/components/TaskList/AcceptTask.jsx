// import React from "react";

// const AcceptTask = ({data}) => {
//   console.log(data.taskTitle)
//   return (
//     <div className="min-w-[200px] sm:min-w-[250px] bg-gray-800 border border-gray-700 rounded-2xl p-5 flex-shrink-0 hover:bg-gray-700 transition">
//       <div className="flex justify-between items-center">
//         <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs">
//           {data.category}
//         </span>
//         <span className="text-gray-400 text-xs">{data.taskDate}</span>
//       </div>
//       <h3 className="text-lg font-semibold mt-4">{data?.taskTitle}</h3>
//       <p className="text-sm text-gray-400 mt-2">
//         {data.taskDescription}
//       </p>
//       <button className="mt-4 w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-sm font-medium transition">
//         Mark as Completed
//       </button>
//       <button className="mt-4 w-full py-2 rounded-lg bg-red-500 hover:bg-red-600 text-sm font-medium transition">
//         Mark as Failed
//       </button>
//     </div>
//   );
// };

// export default AcceptTask;


import React from "react";

const AcceptTask = ({ data }) => {
  return (
    <div className="w-[280px] h-[320px] shrink-0 bg-gray-800 border border-gray-700 rounded-2xl p-5 flex flex-col justify-between hover:bg-gray-700 transition">

      {/* Top Section */}
      <div>
        <div className="flex justify-between items-center">
          <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs">
            {data.category}
          </span>
          <span className="text-gray-400 text-xs">
            {data.taskDate}
          </span>
        </div>

        <h3 className="text-lg font-semibold mt-4 line-clamp-2">
          {data?.taskTitle}
        </h3>

        <p className="text-sm text-gray-400 mt-2 line-clamp-3">
          {data.taskDescription}
        </p>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-2 mt-4">
        <button className="w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-sm font-medium transition">
          Mark as Completed
        </button>
        <button className="w-full py-2 rounded-lg bg-red-500 hover:bg-red-600 text-sm font-medium transition">
          Mark as Failed
        </button>
      </div>

    </div>
  );
};

export default AcceptTask;