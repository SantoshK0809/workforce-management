import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  // console.log(userData.employees);

  if (!userData) {
    console.log("Data is Loading");
  }

  return (
    <div
      id="alltask"
      className="bg-white/10 p-5 mt-5 rounded "
    >
      <div className="bg-red-400 mb-2 px-4 py-2 flex justify-between rounded">
        <h2 className="text-xl font-medium w-1/5">Employee Name</h2>
        <h3 className="text-xl font-medium w-1/5">New Task</h3>
        <h5 className="text-xl font-medium w-1/5">Active Task</h5>
        <h5 className="text-xl font-medium w-1/5">Completed</h5>
        <h5 className="text-xl font-medium w-1/5">Failed</h5>
      </div>

      <div id="task" className=" h-[80%]">
        {userData && userData.employees && userData.employees.map(function (e, idx) {
          return (
            <div
              key={idx}
              className="border-2 border-emerald-300 mb-2 px-4 py-2 flex justify-between rounded"
            >
              <h2 className="text-xl font-medium w-1/5">{e.firstName}</h2>
              <h3 className="text-xl font-medium w-1/5 text-blue-400">{e.taskNumbers.newTask}</h3>
              <h5 className="text-xl font-medium w-1/5 text-yellow-300">{e.taskNumbers.active}</h5>
              <h5 className="text-xl font-medium w-1/5 text-green-300">{e.taskNumbers.completed}</h5>
              <h5 className="text-xl font-medium w-1/5 text-red-500">{e.taskNumbers.failed}</h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
