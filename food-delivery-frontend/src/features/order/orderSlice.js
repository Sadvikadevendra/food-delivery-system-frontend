import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axios";

export const fetchUserOrders = createAsyncThunk("order/fetchUserOrders", async () => {
  const res = await API.get("/order/user"); // backend should infer user from token OR use /order/user/:id
  return res.data;
});

export const fetchOrderById = createAsyncThunk("order/fetchById", async (id) => {
  const res = await API.get(`/order/${id}`);
  return res.data;
});

const orderSlice = createSlice({
  name: "order",
  initialState: { orders: [], current: null, status: "idle", trackingUpdates: {} },
  reducers: {
    setTrackingUpdate: (state, action) => {
      // action.payload = { orderId, status, timestamp }
      const { orderId, ...rest } = action.payload;
      state.trackingUpdates[orderId] = rest; // store latest update
      // also update orders array if present
      const idx = state.orders.findIndex(o => o.id === orderId);
      if (idx >= 0) state.orders[idx] = { ...state.orders[idx], ...action.payload };
      if (state.current && state.current.id === orderId) state.current = { ...state.current, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOrders.fulfilled, (s,a) => { s.orders = a.payload; })
      .addCase(fetchOrderById.fulfilled, (s,a) => { s.current = a.payload; });
  },
});

export const { setTrackingUpdate } = orderSlice.actions;
export default orderSlice.reducer;
