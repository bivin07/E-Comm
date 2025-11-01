import { useState, useEffect } from "react";
import Input from "../Input";



const FormModal = ({ title, initialData, onClose, onSubmit, fields }) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (initialData) setFormData(initialData);
    else {
      // initialize empty fields
      const emptyFields = {}; 
      fields.forEach((f) => (emptyFields[f.name] = ""));
      setFormData(emptyFields);
    }
  }, [initialData, fields]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[400px] shadow-lg">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        <form className="space-y-3" onSubmit={handleSubmit}>
          {fields.map((f) => (
            <Input
              key={f.name}
              label={f.label}
              name={f.name}
              value={formData[f.name]||""}
              onChange={handleChange}
              type={f.type || "text"}
              options={f.options} // optional for select dropdown
            />
          ))}

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormModal;
