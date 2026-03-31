// import React from "react";
// import Header from "../Other/Header";

// const AdminDashboard = () => {
//   return (
//     <div className="h-screen w-full p-10">
//       <Header />
//       <div>
//         <form className="flex w-full flex-wrap bg-red-300 items-start justify-between">
//           <div className="w-1/2">
//             <div>
//               <h3>Task Title</h3>
//               <input
//                 className="border-2 rounded-xl border-emerald-300"
//                 type="text"
//                 placeholder="Make a UI design"
//               />
//             </div>
//             <div>
//               <h3>Date</h3>
//               <input type="date" />
//             </div>
//             <div>
//               <h3>Assign to</h3>
//               <input type="text" placeholder="Enter employee name" />
//             </div>
//             <div>
//               <h3>Category</h3>
//               <input type="text" placeholder="Enter category of work" />
//             </div>
//           </div>

//           <div className="w-1/2">
//             <h3>Description</h3>
//             <textarea
//               className="border-2 rounded-xl"
//               name=""
//               id=""
//               cols="30"
//               rows="10"
//             ></textarea>
//           </div>

//           <button>Create task</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;


import React from "react";
import Header from "../Other/Header";
import CreateTask from "../Other/CreateTask";
import AllTask from "../Other/AllTask";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen w-full bg-gray-900 text-white p-4 sm:p-6 md:p-10">
      <Header />
      <CreateTask/>   
      <AllTask/>   
    </div>
  );
};

export default AdminDashboard;