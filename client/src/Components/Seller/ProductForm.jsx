import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";


import { addProduct } from "../../redux/reducers/productSlice";
import { fetchCategories } from "../../redux/reducers/categorySlice";
import { fetchSubCategories } from "../../redux/reducers/subCategorySlice";



const ProductForm = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);
  const { subcategories } = useSelector((state) => state.subCategory);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    subcategory: "",
    variants: [],
    images: [],
  });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;
    setForm({ ...form, category: categoryId, subcategory: "" });
    dispatch(fetchSubCategories(categoryId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addProduct(form)); 
  };
   

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Product fields */}
      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Product Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border px-3 py-2 rounded"
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border px-3 py-2 rounded"
        />
      </div>

      <textarea
        name="description"
        placeholder="Description"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="border px-3 py-2 rounded w-full"
      />

      {/* Category & Subcategory dropdowns */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-medium">Category</label>
          <select
            value={form.category}
            onChange={handleCategoryChange}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Subcategory</label>
          <select
            value={form.subcategory}
            onChange={(e) =>
              setForm({ ...form, subcategory: e.target.value })
            }
            className="border rounded px-3 py-2 w-full"
            disabled={!form.category}
          >
            <option value="">Select Subcategory</option>
            {subcategories.map((sub) => (
              <option key={sub._id} value={sub._id}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save Product
      </button>
    </form>
  );
};

export default ProductForm;
