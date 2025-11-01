import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../Services/axiosInstance";

// 🔹 Helper for clean API error messages
const getErrorMessage = (err, fallback = "Something went wrong") => {
  return err?.response?.data?.message || err?.message || fallback;
};

// 🔹 Login User
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password, role }, { rejectWithValue }) => {
    try {
      const res = await api.post("/login", { email, password, role });
      return res.data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Login failed"));
    }
  }
);

// 🔹 Register User
export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ name, email, password, role }, { rejectWithValue }) => {
    try {
      const res = await api.post("/register", { name, email, password, role });
      return res.data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Registration failed"));
    }
  }
);

// 🔹 Safe localStorage parse
const safeParse = (key) => {
  try {
    const value = localStorage.getItem(key);
    if (!value || value === "undefined" || value === "null") return null;
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const initialState = {
  user: safeParse("user"),
  token: safeParse("token"),
  loading: false,
  error: null,
  isAuthenticated: !!safeParse("token"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      // 🔹 LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // ✅ rejectWithValue caught here
      })

      // 🔹 REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token || null;
        state.isAuthenticated = false; // login required after registration
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        if (action.payload.token) {
          localStorage.setItem("token", action.payload.token);
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // ✅ rejectWithValue caught here
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;


















// import { createSlice } from '@reduxjs/toolkit';



// const authSlice=createSlice({

//     name:"auth",
//     initialState:{
//   user: JSON.parse(localStorage.getItem("user")) || null,
// token: localStorage.getItem("token") || null,

//  },

//  reducers:{

// setUser:(state,action)=>{
//   state.user = action.payload.user;
//       state.token = action.payload.token;
      
//       localStorage.setItem("user", JSON.stringify(action.payload.user));
//       localStorage.setItem("token", action.payload.token);


// },
//  }

// })


// export const {setUser}= authSlice.actions

// export default authSlice.reducer


