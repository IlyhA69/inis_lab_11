import { createSlice } from '@reduxjs/toolkit';

// Фильтр ленты: какой тег выбран. null — показывать все статьи.
const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    activeTag: null,
  },
  reducers: {
    setTag(state, action) {
      state.activeTag = action.payload;
    },
    resetTag(state) {
      state.activeTag = null;
    },
  },
});

export const { setTag, resetTag } = filtersSlice.actions;
export const selectActiveTag = (state) => state.filters.activeTag;
export default filtersSlice.reducer;
