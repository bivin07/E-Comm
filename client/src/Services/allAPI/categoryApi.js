import {api} from "../axiosInstance";

export const categoryApi = {
  getAll: () => api.get("/categories"),
  create: (data) => api.post("/category", data),
  update: (id, data) => api.put(`/updatecategories/${id}`, data),
  delete: (id) => api.delete(`/category/${id}`),
};


export const subCategoryApi = {
  getAll: () => api.get("/subcategories"),
  create: (data) => api.post("/subcategory", data),
  getByCategory: (categoryId) => api.get(`/subcategories/${categoryId}`),

    update: (id, data) => api.put(`/updatesubcategory/${id}`, data),
  delete: (id) => api.delete(`/subcategory/${id}`),
};