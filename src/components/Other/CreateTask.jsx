import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {

  const [userData, setUserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const [newTask, setNewTask] = useState({});

  const handleTask = (e) => {
    e.preventDefault();

    const newTaskObj = {
      taskTitle,
      taskDate,
      taskDescription,
      assignTo,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    const emp = userData.employees;
    console.log("Lelo tumhara data - ", emp);

    emp.forEach((e) => {
      if (e.firstName == assignTo) {
        e.tasks.push(newTaskObj);
        e.taskNumbers.newTask = e.taskNumbers.newTask + 1;
      }
    });

    setUserData({ ...userData, employees: emp });
    console.log(emp);

    // console.log(emp)
    // localStorage.setItem('employees', JSON.stringify(emp))

    setTaskTitle("");
    setAssignTo("");
    setCategory("");
    setTaskDescription("");
    setTaskDate("");
  };

  return (
    <>
      {/* Form Card */}
      <div className="mt-6 bg-white/10 backdrop-blur-md border border-gray-700 rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Create Task</h2>

        <form
          onSubmit={(e) => {
            
            handleTask(e);
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* LEFT SECTION */}
          <div className="flex flex-col gap-4">
            {/* Task Title */}
            <div>
              <label className="text-sm text-gray-300">Task Title</label>
              <input
                value={taskTitle}
                onChange={(e) => {
                  setTaskTitle(e.target.value);
                }}
                type="text"
                placeholder="Make a UI design"
                className="w-full mt-1 p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none"
              />
            </div>

            {/* Date */}
            <div>
              <label className="text-sm text-gray-300">Date</label>
              <input
                value={taskDate}
                onChange={(e) => {
                  setTaskDate(e.target.value);
                }}
                type="date"
                className="w-full mt-1 p-3 rounded-lg bg-gray-500 text-black border border-gray-600 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none"
              />
            </div>

            {/* Assign To */}
            <div>
              <label className="text-sm text-gray-300">Assign To</label>
              <input
                value={assignTo}
                onChange={(e) => {
                  setAssignTo(e.target.value);
                }}
                type="text"
                placeholder="Enter employee name"
                className="w-full mt-1 p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-sm text-gray-300">Category</label>
              <input
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                }}
                type="text"
                placeholder="Design / Dev / Testing"
                className="w-full mt-1 p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none"
              />
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Description</label>
            <textarea
              value={taskDescription}
              onChange={(e) => {
                setTaskDescription(e.target.value);
              }}
              placeholder="Enter task details..."
              className="w-full h-full min-h-[200px] p-3 rounded-lg bg-gray-800 border border-gray-600 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none resize-none"
            ></textarea>
          </div>

          {/* BUTTON (FULL WIDTH) */}
          <div className="lg:col-span-2">
            <button className="w-1/2 cursor-pointer active:scale-95 p-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 transition font-semibold">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateTask;
