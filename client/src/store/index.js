import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './filtersSlice.js';

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
  },
});
