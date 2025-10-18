import { createSlice } from '@reduxjs/toolkit';

const expenseSlice = createSlice({
  name: 'expenses',
  initialState: {
    list: [], // saare expenses yaha store honge
  },
  reducers: {
    addExpense: (state, action) => {
      state.list.push(action.payload); // new expense add
    },
    removeExpense: (state, action) => {
      state.list = state.list.filter((item) => item.id !== action.payload);
    },
  },
});

// Actions export
export const { addExpense, removeExpense } = expenseSlice.actions;

// Reducer export
export default expenseSlice.reducer;
