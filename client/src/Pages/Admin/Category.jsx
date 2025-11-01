import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import DataTable from "../../components/Admin/DataTable";
import FormModal from "../../components/Admin/FormModel";
import {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../../redux/reducers/categorySlice";

const CategoryPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { categories, loading } = useSelector((state) => state.category);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditData(item);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    dispatch(deleteCategory(id));
  };

  const handleSubmit = (formData) => {
    if (editData) {
      dispatch(updateCategory({ id: editData._id, data: formData }));
    } else {
      dispatch(addCategory(formData));
    }
    setModalOpen(false);
  };

  const handleRowClick = (id) => {
    navigate(`/admin/subcategories/${id}`);
  };

  const categoryFields = [
    { name: "name", label: "Category Name" },
    { name: "description", label: "Description" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Categories</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          + Add Category
        </button>
      </div>

      <DataTable
        data={categories}
        columns={["name", "description"]}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
        onRowClick={handleRowClick}
      />

      {modalOpen && (
        <FormModal
          title={editData ? "Edit Category" : "Add Category"}
          initialData={editData}
          fields={categoryFields}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default CategoryPage;
