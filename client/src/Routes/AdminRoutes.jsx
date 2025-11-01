import { Routes, Route } from "react-router-dom";
import AdminLayout from "../Layout/AdminLayout";
import Dashboard from "../Pages/Admin/Dashboard";

import CategoryPage from "../Pages/Admin/Category";
import SubCategoryPage from "../Pages/Admin/SubCategory";

const AdminRoutes = () => (
  <Routes>
    <Route  element={<AdminLayout />}>
      <Route path="Admindashboard" element={<Dashboard/>}/>
      <Route path="categories" element={<CategoryPage/>} />
    <Route path="subcategories/:categoryId" element={<SubCategoryPage />} /> 


    </Route>
  </Routes>
);

export default AdminRoutes;
