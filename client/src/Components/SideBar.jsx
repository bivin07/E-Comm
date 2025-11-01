// src/Components/Layout/Sidebar.jsx
import { NavLink } from "react-router-dom";

const Sidebar = ({ role }) => {
  const menus = {
    admin: [
      { path: "/admin/dashboard", label: "Seller Management" },
      { path: "/admin/categories", label: "Categories Management" },
    ],
    seller: [
    
      { path: "/seller/products", label: "Products" },
      { path: "/seller/orders", label: "Orders" },
    ],
    user: [
      { path: "/dashboard", label: "My Dashboard" },
      { path: "/orders", label: "My Orders" },
      { path: "/profile", label: "Profile" },
    ],
  };

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col p-4">
      <h2 className="text-lg font-semibold mb-6 capitalize">{role} Menu</h2>
      {menus[role]?.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `p-2 rounded hover:bg-gray-800 ${
              isActive ? "bg-gray-800" : ""
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
