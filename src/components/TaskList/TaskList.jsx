// import React from 'react'

// const TaskList = () => {
//   return (
//     <div id='tasklist' className='h-[45%] w-full overflow-x-auto flex items-center justify-start gap-5 flex-nowrap  mt-10'>
//         <div className="h-full flex-shrink-0 w-[300px] bg-red-400 rounded-xl p-5">
//             <div className='flex justify-between items-center'>
//                 <h3 className='bg-red-600 px-3 py-1 rounded-xl text-sm'>High</h3>
//                 <h4 className='text-sm'>30 March 2026</h4>
//             </div>

//             <h2 className='text-2xl mt-5 font-semibold'>Make MongoDB Schema</h2>
//             <p className='text-sm mt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio, ullam!</p>
//         </div>

//     </div>

//   )
// }

// export default TaskList

import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ data }) => {
  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold text-white mb-4">Your Tasks</h2>

      <div id="tasklist" className="flex gap-5 overflow-x-auto pb-2">
        {/* Card */}

        {data.tasks.map((e, idx) => {
          if (e.active) {
            return <AcceptTask key={idx} />;
          }
          if (e.newTask) {
            return <NewTask key={idx} />;
          }
          if (e.completed) {
            return <CompleteTask key={idx} />;
          }
          if (e.failed) {
            return <FailedTask key={idx} />;
          }
        })}

        {/* <AcceptTask />
        <NewTask />
        <CompleteTask />
        <FailedTask /> */}
      </div>
    </div>
  );
};

export default TaskList;
