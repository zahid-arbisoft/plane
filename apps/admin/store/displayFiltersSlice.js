import { createSlice, createSelector } from '@reduxjs/toolkit';
import { userPreferences } from '../services/userPreferences';

const displayFiltersSlice = createSlice({
  name: 'displayFilters',
  initialState: {
    showEstimateTotals: userPreferences.get('showEstimateTotals') || false,
  },
  reducers: {
    toggleShowEstimateTotals: (state) => {
      state.showEstimateTotals = !state.showEstimateTotals;
      userPreferences.set('showEstimateTotals', state.showEstimateTotals);
    },
  },
});

export const { toggleShowEstimateTotals } = displayFiltersSlice.actions;
export default displayFiltersSlice.reducer;
