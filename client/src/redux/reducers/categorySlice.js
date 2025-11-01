import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { categoryApi } from "../../Services/allAPI/categoryApi";



export const fetchCategories = createAsyncThunk("category/fetchAll", async () => {
  const res = await categoryApi.getAll();
  return res.data.categories;
});



// export const addCategory = createAsyncThunk("category/add", async (data) => {
//   const res = await categoryApi.create(data);
//   return res.data;
// }); 

export const addCategory = createAsyncThunk(
  "category/add",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const res = await categoryApi.create(data);
      // Trigger re-fetch after success
      dispatch(fetchCategories());
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Add failed");
    }
  }
);


export const deleteCategory = createAsyncThunk(
  "category/delete",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await categoryApi.delete(id);
      dispatch(fetchCategories());
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Delete failed");
    }
  }
);



export const updateCategory = createAsyncThunk(
  "category/update",
  async ({ id, data }, { dispatch, rejectWithValue }) => {
    try {
      const res = await categoryApi.update(id, data);
      dispatch(fetchCategories());
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Update failed");
    }
  }
);




const categorySlice = createSlice({
  name: "category",
  initialState: { categories: [], loading: false, error: null,success: null  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => { state.loading = true; })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
  
//add
       .addCase(addCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })

       .addCase(addCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories.push(action.payload);
        state.success = "Category added successfully";
      }) 

      .addCase(addCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      }) 



//delete
   .addCase(deleteCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })

  .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = state.categories.filter(cat => cat._id !== action.payload);
        state.success = "Category deleted successfully";
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
         .addCase(updateCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.categories.findIndex(cat => cat._id === action.payload._id);
        if (index !== -1) state.categories[index] = action.payload;
        state.success = "Category updated successfully";
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

   
      
  },
});

export default categorySlice.reducer;


