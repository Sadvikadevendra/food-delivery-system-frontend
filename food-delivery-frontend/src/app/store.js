import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/Cart/CartSlice";

import foodReducer from "../features/food/foodSlice";
import orderReducer from "../features/order/orderSlice";
import authReducer from "../features/auth/authSlice"; // if you have it

export const store = configureStore({
  reducer: {
    auth: authReducer, // keep if you already have auth slice
    cart: cartReducer,
    food: foodReducer,
    order: orderReducer,
  },
});
