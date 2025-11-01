import React from "react";
import ProductForm from "../../Components/Seller/ProductForm";

const AddProductPage = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
      <ProductForm />
    </div>
  );
};

export default AddProductPage;
