import { createSlice } from "@reduxjs/toolkit";
import { getWishlist, addToWishlist, removeFromWishlist } from "../../Services/commonApi";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    setWishlist: (state, action) => { state.items = action.payload; },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError: (state, action) => { state.error = action.payload; },
  },
});

export const { setWishlist, setLoading, setError } = wishlistSlice.actions;


export const fetchWishlist = (userId) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await getWishlist(userId);
    dispatch(setWishlist(res.data));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const addWishlistItem = (userId, productId) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await addToWishlist(userId, productId);
    dispatch(setWishlist(res.data.wishlist));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false)); 
  }
};

export const removeWishlistItem = (userId, productId) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await removeFromWishlist(userId, productId);
    dispatch(setWishlist(res.data.wishlist));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export default wishlistSlice.reducer;
