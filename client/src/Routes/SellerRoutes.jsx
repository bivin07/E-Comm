// src/Routes/SellerRoutes.jsx
import { Routes, Route } from "react-router-dom";


import AppLayout from "../Layout/AdminLayout";
import AddProductPage from "../Pages/Seller/AddProductPage";

const SellerRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
     
      <Route path="products" element={<AddProductPage />} />
      {/* <Route path="orders" element={<Orders />} /> */}
    </Route>
  </Routes>
);

export default SellerRoutes;
