import { configureStore } from '@reduxjs/toolkit';
import authReducer from'../redux/reducers/authSlice'
 import categoryReducer from '../redux/reducers/categorySlice'
 import subCategoryReducer from '../redux/reducers/subCategorySlice'
import { toastMiddleware } from './Middleware/toastMiddleware';

// import wishlistReducer from '../redux/reducers/wishListSlice'

export const store = configureStore({
  reducer: {
 auth:authReducer,
  category :categoryReducer,
   subCategory :subCategoryReducer,


//  wishlist: wishlistReducer,
  
  

  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(toastMiddleware),

})