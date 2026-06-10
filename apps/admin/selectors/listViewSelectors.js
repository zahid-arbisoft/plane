import { createSelector } from 'reselect';

const getGroups = (state) => state.listView.groups;
const getShowEstimateTotals = (state) => state.displayFilters.showEstimateTotals;

export const getGroupsWithTotals = createSelector(
  [getGroups, getShowEstimateTotals],
  (groups, showEstimateTotals) => {
    if (!showEstimateTotals) return groups;

    return groups.map((group) => ({
      ...group,
      estimateTotal: group.items.reduce((sum, item) => {
        const estimate = item.estimate || 0;
        return typeof estimate === 'number' ? sum + estimate : sum;
      }, 0),
    }));
  }
);
