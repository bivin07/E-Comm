// src/Components/Layout/Header.jsx
import React from "react";
import { useDispatch } from "react-redux";
// import { logout } from "../../redux/reducers/au";

const Header = ({ role, name }) => {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/"; 
  };

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold capitalize">
        {role} Panel
      </h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-600">Welcome, {name || "User"}</span>
        <button
          // onClick={handleLogout}
          className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
