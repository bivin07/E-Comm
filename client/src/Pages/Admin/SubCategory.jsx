import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";


import FormModal from "../../components/Admin/FormModel";
import {
  fetchSubCategories,
  addSubCategory,
  updateSubCategory,
  deleteSubCategory,
  fetchByCategory,
} from "../../redux/reducers/subCategorySlice";
import DataTable from "../../components/Admin/DataTable";

const SubCategoryPage = () => {
  const { categoryId } = useParams();

  console.log(categoryId)
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { subCategories, loading } = useSelector((state) => state.subCategory);

  console.log(subCategories)
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    dispatch(fetchByCategory(categoryId));
  }, [dispatch]);

  const filteredSubCategories = subCategories.filter(
    (sc) => sc.categoryId === categoryId
  );

  const handleAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditData(item);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    dispatch(deleteSubCategory(id));
  };

  const handleSubmit = (formData) => {
    const data = { ...formData, categoryId };
    if (editData)
      dispatch(updateSubCategory({ id: editData._id, data }));
    else
      dispatch(addSubCategory(data));
    setModalOpen(false);
  };

  const subCategoryFields = [
    { name: "name", label: "SubCategory Name" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/admin/categories")}
            className="text-blue-600 hover:underline"
          >
            ← Back
          </button>
          <h2 className="text-2xl font-semibold">Subcategories</h2>
        </div>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          + Add SubCategory
        </button>
      </div>

      <DataTable
        data={filteredSubCategories}
        columns={["name"]}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      {modalOpen && (
        <FormModal
          title={editData ? "Edit SubCategory" : "Add SubCategory"}
          initialData={editData}
          fields={subCategoryFields}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default SubCategoryPage;
