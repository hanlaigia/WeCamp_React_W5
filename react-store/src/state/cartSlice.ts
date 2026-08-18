import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "../types";
import { loadCart } from "../storage/persist";

// const initialState: CartItem[] = [];
const initialState: CartItem[] = loadCart();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<string>) => {
      const existing = state.find((item) => item.productId === action.payload);
      if (existing) {
        existing.quantity += 1;
        return;
      }
      state.push({ productId: action.payload, quantity: 1 });
    },
    removeItem: (state, action: PayloadAction<string>) => {
      return state.filter((item) => item.productId !== action.payload);
    },
    increase: (state, action: PayloadAction<string>) => {
      const existing = state.find((item) => item.productId === action.payload);
      if (existing) {
        existing.quantity += 1;
      }
    },
    decrease: (state, action: PayloadAction<string>) => {
      const index = state.findIndex(
        (item) => item.productId === action.payload
      );
      if (index === -1) {
        return;
      }
      if (state[index].quantity <= 1) {
        state.splice(index, 1);
        return;
      }
      state[index].quantity -= 1;
    },
    clear: () => {
      return [];
    },
  },
});

export const { addItem, removeItem, increase, decrease, clear } =
  cartSlice.actions;
export const cartReducer = cartSlice.reducer;
