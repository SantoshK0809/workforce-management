const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-31",
        taskTitle: "Fix login bug",
        taskDescription: "Resolve authentication issue in login module",
        category: "Development",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-28",
        taskTitle: "Update UI",
        taskDescription: "Improve dashboard UI responsiveness",
        category: "UI/UX",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskDate: "2026-03-25",
        taskTitle: "API Integration",
        taskDescription: "Integrate third-party API",
        category: "Backend",
        assignedTo: "employee1@example.com",
      },
    ],
  },
  {
    id: 2,
    firstName: "Vihaan",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-31",
        taskTitle: "Fix login bug",
        taskDescription: "Resolve authentication issue in login module",
        category: "Development",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-28",
        taskTitle: "Update UI",
        taskDescription: "Improve dashboard UI responsiveness",
        category: "UI/UX",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskDate: "2026-03-25",
        taskTitle: "API Integration",
        taskDescription: "Integrate third-party API",
        category: "Backend",
        assignedTo: "employee1@example.com",
      },
    ],
  },
  {
    id: 3,
    firstName: "Arjun",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: true,
        failed: true,
        taskDate: "2026-03-31",
        taskTitle: "Fix login bug",
        taskDescription: "Resolve authentication issue in login module",
        category: "Development",
        assignedTo: "employee1@example.com",
      },
      {
        active: true,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-28",
        taskTitle: "Update UI",
        taskDescription: "Improve dashboard UI responsiveness",
        category: "UI/UX",
        assignedTo: "employee1@example.com",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: true,
        taskDate: "2026-03-25",
        taskTitle: "API Integration",
        taskDescription: "Integrate third-party API",
        category: "Backend",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-31",
        taskTitle: "Fix login bug",
        taskDescription: "Resolve authentication issue in login module",
        category: "Development",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-28",
        taskTitle: "Update UI",
        taskDescription: "Improve dashboard UI responsiveness",
        category: "UI/UX",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskDate: "2026-03-25",
        taskTitle: "API Integration",
        taskDescription: "Integrate third-party API",
        category: "Backend",
        assignedTo: "employee1@example.com",
      },
    ],
  },
  {
    id: 4,
    firstName: "Krishna",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-31",
        taskTitle: "Fix login bug",
        taskDescription: "Resolve authentication issue in login module",
        category: "Development",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-28",
        taskTitle: "Update UI",
        taskDescription: "Improve dashboard UI responsiveness",
        category: "UI/UX",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskDate: "2026-03-25",
        taskTitle: "API Integration",
        taskDescription: "Integrate third-party API",
        category: "Backend",
        assignedTo: "employee1@example.com",
      },
    ],
  },
  {
    id: 5,
    firstName: "Rohan",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-31",
        taskTitle: "Fix login bug",
        taskDescription: "Resolve authentication issue in login module",
        category: "Development",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskDate: "2026-03-28",
        taskTitle: "Update UI",
        taskDescription: "Improve dashboard UI responsiveness",
        category: "UI/UX",
        assignedTo: "employee1@example.com",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskDate: "2026-03-25",
        taskTitle: "API Integration",
        taskDescription: "Integrate third-party API",
        category: "Backend",
        assignedTo: "employee1@example.com",
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    firstName: "Santosh",
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  //console.log(employees, admin);

  return { employees, admin };
};

// export const getLocalStorage = () => {
//   let employees = JSON.parse(localStorage.getItem("employees"));
//   let admin = JSON.parse(localStorage.getItem("admin"));

//   if (!employees || !admin) {
//     setLocalStorage();
//     employees = JSON.parse(localStorage.getItem("employees"));
//     admin = JSON.parse(localStorage.getItem("admin"));
//   }

//   // console.log(employees, admin);

//   return { employees, admin };
// };
