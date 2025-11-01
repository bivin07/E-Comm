import { api } from "../axiosInstance";



export const productApi = {
  getAll: () => api.get("/getallProducts"),
  create: (data) => api.post("/product", data),
  getByProductID: (productId) => api.get(`/getProductsbyId/${productId}`),
  getSellerProduct : (productId) => api.get(productId),
  update: (id, data) => api.put(`/updateProduct/${id}`, data),
  delete: (id) => api.delete(`/deleteProduct/${id}`),
};