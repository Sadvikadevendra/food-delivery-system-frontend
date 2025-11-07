import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axios";

export const fetchFoods = createAsyncThunk("food/fetchAll", async () => {
  const res = await API.get("/food/all");
  // assume res.data.items or res.data
  return res.data.items || res.data;
});

const foodSlice = createSlice({
  name: "food",
  initialState: { items: [], status: "idle", error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFoods.pending, (s) => { s.status = "loading"; })
      .addCase(fetchFoods.fulfilled, (s, a) => { s.status = "succeeded"; s.items = a.payload; })
      .addCase(fetchFoods.rejected, (s, a) => { s.status = "failed"; s.error = a.error.message; });
  },
});

export default foodSlice.reducer;
