// import React from 'react'
// import Header from '../Other/Header'
// import TaskListNumber from '../Other/TaskListNumber'
// import TaskList from '../TaskList/TaskList'

// const EmployeeDashboard = () => {
//   return (
//     <div className='p-10 bg-[#1C1C1C] h-screen'>
//         <Header/>
//         <TaskListNumber/>
//         <TaskList/>
//     </div>
//   )
// }

// export default EmployeeDashboard

import React from "react";
import Header from "../Other/Header";
import TaskListNumber from "../Other/TaskListNumber";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = ({ data }) => {
  console.log(data);
  return (
    <div className="min-h-screen bg-[#1C1C1C] text-white">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <Header data={data} />

        {/* Stats Section */}
        <div className="mt-6">
          <TaskListNumber data={data} />
        </div>

        {/* Task List Section */}
        <div className="mt-8">
          <TaskList data={data} />
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
