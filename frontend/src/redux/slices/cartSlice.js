import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { cartItems: [], restaurant: {}, loading: false, error: null },
  reducers: {
    cartRequest: (state) => { state.loading = true; },
    cartSuccess: (state, action) => {
      state.loading = false;
      state.cartItems = action.payload.items || [];
      state.restaurant = action.payload.restaurant || {};
    },
    cartFail: (state, action) => { state.loading = false; state.error = action.payload; },
    clearCart: (state) => { state.cartItems = []; state.restaurant = {}; },
  },
});

export const { cartRequest, cartSuccess, cartFail, clearCart } = cartSlice.actions;
export default cartSlice.reducer;