import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("cart_items") || "[]"),
  total: 0,
};

const calcTotal = (items) => items.reduce((s, it) => s + it.price * it.qty, 0);

const cartSlice = createSlice({
  name: "cart",
  initialState: { ...initialState, total: calcTotal(initialState.items) },
  reducers: {
    addItem: (state, action) => {
      // payload = { id, name, price, qty }
      const item = action.payload;
      const existing = state.items.find((it) => it.id === item.id);
      if (existing) existing.qty += item.qty || 1;
      else state.items.push({ ...item, qty: item.qty || 1 });
      state.total = calcTotal(state.items);
      localStorage.setItem("cart_items", JSON.stringify(state.items));
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((it) => it.id !== action.payload);
      state.total = calcTotal(state.items);
      localStorage.setItem("cart_items", JSON.stringify(state.items));
    },
    updateQty: (state, action) => {
      // payload = { id, qty }
      const { id, qty } = action.payload;
      const it = state.items.find((i) => i.id === id);
      if (it) it.qty = qty;
      state.total = calcTotal(state.items);
      localStorage.setItem("cart_items", JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      localStorage.removeItem("cart_items");
    },
  },
});

export const { addItem, removeItem, updateQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

