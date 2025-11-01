

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { productApi } from "../../Services/allAPI/productApi";

// FETCH ALL PRODUCTS
export const fetchProducts = createAsyncThunk(
  "product/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await productApi.getAll();
      return res.data.products;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);



export const fetchSellerProducts = createAsyncThunk(
  "seller/fetchMyProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await productApi.getSellerProduct(); // calls `/my-products`
      return res.data.products;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


export const fetchByProductId = createAsyncThunk(
  "product/fetchByProductId",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await productApi.getByProductID(productId);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch by category");
    }
  }
);


// ADD PRODUCT
export const addProduct = createAsyncThunk(
  "product/add",
  async (formData, { rejectWithValue, dispatch }) => {
    try {
      const res = await productApi.create(formData);
      // Optional: Refresh product list after add
      dispatch(fetchProducts());
      return res.data.product;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// UPDATE PRODUCT
export const updateProduct = createAsyncThunk(
  "product/update",
  async ({ id, data }, { rejectWithValue, dispatch }) => {
    try {
      const res = await productApi.update(id, data);
      // Optional: Refresh after update
      dispatch(fetchProducts());
      return res.data.product;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// DELETE PRODUCT
export const deleteProduct = createAsyncThunk(
  "product/delete",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      await productApi.delete(id);
      // Optional: Refresh after delete
      dispatch(fetchProducts());
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH ALL
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


            // FETCH ALL
      .addCase(fetchSellerProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSellerProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchSellerProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })





      // ADD
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateProduct.fulfilled, (state, action) => {
        const i = state.products.findIndex((p) => p._id === action.payload._id);
        if (i !== -1) state.products[i] = action.payload;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.error = action.payload;
      })

      // DELETE
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p._id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
