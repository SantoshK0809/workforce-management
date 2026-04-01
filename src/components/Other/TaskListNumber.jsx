// import React from 'react'

// const TaskListNumber = () => {
//   return (
//     <div className='flex mt-10 justify-between screen gap-5'>
//         <div className="rounded-xl w-[45%] px-9 py-6 bg-red-400">
//             <h2 className='text-3xl font-semibold'>0</h2>
//             <h3 className='text-xl font-medium'>New Task</h3>
//         </div>
//         <div className="rounded-xl w-[45%] px-9 py-6 bg-blue-400">
//             <h2 className='text-3xl font-semibold'>0</h2>
//             <h3 className='text-xl font-medium'>New Task</h3>
//         </div>
//         <div className="rounded-xl w-[45%] px-9 py-6 bg-green-400">
//             <h2 className='text-3xl font-semibold'>0</h2>
//             <h3 className='text-xl font-medium'>New Task</h3>
//         </div>
//         <div className="rounded-xl w-[45%] px-9 py-6 bg-yellow-400">
//             <h2 className='text-3xl font-semibold'>0</h2>
//             <h3 className='text-xl font-medium'>New Task</h3>
//         </div>
//     </div>
//   )
// }

// export default TaskListNumber

import React from "react";

const TaskListNumber = ({ data }) => {
  return (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {/* Card */}
      <div className="rounded-2xl p-6 bg-gradient-to-br from-red-500/20 to-red-500/10 border border-red-500/30 backdrop-blur-md">
        <h2 className="text-3xl sm:text-4xl font-bold text-red-400">
          {data.taskNumbers.newTask}
        </h2>
        <p className="text-gray-300 mt-1">New Tasks</p>
      </div>

      <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-500/20 to-blue-500/10 border border-blue-500/30 backdrop-blur-md">
        <h2 className="text-3xl sm:text-4xl font-bold text-blue-400">
          {data.taskNumbers.active}
        </h2>
        <p className="text-gray-300 mt-1">In Progress Tasks</p>
      </div>

      <div className="rounded-2xl p-6 bg-gradient-to-br from-green-500/20 to-green-500/10 border border-green-500/30 backdrop-blur-md">
        <h2 className="text-3xl sm:text-4xl font-bold text-green-400">
          {data.taskNumbers.completed}
        </h2>
        <p className="text-gray-300 mt-1">Completed Tasks</p>
      </div>

      <div className="rounded-2xl p-6 bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 border border-yellow-500/30 backdrop-blur-md">
        <h2 className="text-3xl sm:text-4xl font-bold text-yellow-400">
          {data.taskNumbers.failed}
        </h2>
        <p className="text-gray-300 mt-1">Failed Tasks</p>
      </div>
    </div>
  );
};

export default TaskListNumber;
