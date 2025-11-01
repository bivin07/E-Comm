import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { subCategoryApi } from "../../Services/allAPI/categoryApi";



// export const fetchSubCategories = createAsyncThunk(
//   "subCategory/fetchAll",
//   async () => {
//     const res = await subCategoryApi.getAll();
//     return res.data;
//   }
// );


// export const fetchByCategory = createAsyncThunk(
//   "subCategory/fetchByCategory",
//   async (categoryId) => {
//     const res = await subCategoryApi.getByCategory(categoryId);
//     return res.data;
//   }
// ); 

export const fetchSubCategories = createAsyncThunk(
  "subCategory/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await subCategoryApi.getAll();
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch subcategories");
    }
  }
);


export const fetchByCategory = createAsyncThunk(
  "subCategory/fetchByCategory",
  async (categoryId, { rejectWithValue }) => {
    try {
      const res = await subCategoryApi.getByCategory(categoryId);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch by category");
    }
  }
);




export const addSubCategory = createAsyncThunk(
  "subCategory/add",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const res = await subCategoryApi.create(data);
      dispatch(fetchByCategory(data.categoryId)); // ✅ refresh related category list
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Add subcategory failed");
    }
  }
);

// ✅ Update subcategory + auto refresh
export const updateSubCategory = createAsyncThunk(
  "subCategory/update",
  async ({ id, data }, { dispatch, rejectWithValue }) => {
    try {
      const res = await subCategoryApi.update(id, data);
      dispatch(fetchByCategory(data.categoryId)); // ✅ refresh related category list
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Update subcategory failed");
    }
  }
);

// ✅ Delete subcategory + auto refresh
export const deleteSubCategory = createAsyncThunk(
  "subCategory/delete",
  async ({ id, categoryId }, { dispatch, rejectWithValue }) => {
    try {
      await subCategoryApi.delete(id);
      dispatch(fetchByCategory(categoryId)); // ✅ refresh related category list
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Delete subcategory failed");
    }
  }
);


const subCategorySlice = createSlice({
  name: "subCategory",
  initialState: {
    subCategories: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchSubCategories.pending, (state) => { state.loading = true; })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.subCategories = action.payload;
      })
      .addCase(fetchSubCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Fetch by category
      .addCase(fetchByCategory.pending, (state) => { state.loading = true; })
      .addCase(fetchByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.subCategories = action.payload;
      })
      .addCase(fetchByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add
      .addCase(addSubCategory.fulfilled, (state, action) => {
        state.subCategories.push(action.payload);
      })

      // Update
      .addCase(updateSubCategory.fulfilled, (state, action) => {
        const index = state.subCategories.findIndex(sc => sc._id === action.payload._id);
        if (index !== -1) state.subCategories[index] = action.payload;
      })

      // Delete
      .addCase(deleteSubCategory.fulfilled, (state, action) => {
        state.subCategories = state.subCategories.filter(sc => sc._id !== action.payload);
      });
  },
});

export default subCategorySlice.reducer;