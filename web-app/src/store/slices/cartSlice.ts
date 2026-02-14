import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  itemId: string;
  itemName: string;
  unitPrice: number;
  quantity: number;
  restaurantId: string;
  restaurantName?: string;
}

interface CartState {
  items: CartItem[];
  restaurantId: string | null;
}

const initialState: CartState = {
  items: [],
  restaurantId: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (
      state,
      action: PayloadAction<{
        itemId: string;
        itemName: string;
        unitPrice: number;
        quantity?: number;
        restaurantId: string;
        restaurantName?: string;
      }>
    ) => {
      const { itemId, itemName, unitPrice, restaurantId, restaurantName, quantity = 1 } = action.payload;
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        state.items = [];
        state.restaurantId = restaurantId;
      } else if (!state.restaurantId) {
        state.restaurantId = restaurantId;
      }
      const existing = state.items.find((i) => i.itemId === itemId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          itemId,
          itemName,
          unitPrice,
          quantity,
          restaurantId,
          restaurantName,
        });
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.itemId !== action.payload);
      if (state.items.length === 0) state.restaurantId = null;
    },
    updateQuantity: (state, action: PayloadAction<{ itemId: string; quantity: number }>) => {
      const item = state.items.find((i) => i.itemId === action.payload.itemId);
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter((i) => i.itemId !== action.payload.itemId);
          if (state.items.length === 0) state.restaurantId = null;
        } else {
          item.quantity = action.payload.quantity;
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.restaurantId = null;
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
