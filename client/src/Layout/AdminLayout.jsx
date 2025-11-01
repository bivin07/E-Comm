// src/Layout/AppLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/SideBar";
import Header from "../Components/PageHeader";
import { useSelector } from "react-redux";

const AppLayout = () => {
  const { user } = useSelector((state) => state.auth);
  const role = user?.role || "user";

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar role={role} />
      <div className="flex flex-col flex-1">
        <Header role={role} name={user?.name} />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
