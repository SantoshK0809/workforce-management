import React, { useState, useEffect } from "react";

const Header = ({ data }) => {
  const [username, setUsername] = useState("");

  console.log(data);

  useEffect(() => {
    if (!data) {
      setUsername("Admin");
    } else {
      setUsername(data.firstName);
    }
  }, [data]);

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium">
        Hello <br />{" "}
        <span className="text-3xl font-semibold">{username} 👋</span>{" "}
      </h1>
      <button className="bg-red-600 cursor-pointer active:scale-95 text-lg font-medium text-white px-5 py-2 rounded-sm">
        Logout
      </button>
    </div>
  );
};

export default Header;

