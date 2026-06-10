import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleShowEstimateTotals } from './displayFiltersSlice';

const DisplayFilters = () => {
  const dispatch = useDispatch();
  const showEstimateTotals = useSelector((state) => state.displayFilters.showEstimateTotals);

  return (
    <div className="display-filters">
      <div className="extra-options">
        <label className="toggle">
          <input
            type="checkbox"
            checked={showEstimateTotals}
            onChange={() => dispatch(toggleShowEstimateTotals())}
            aria-label="Show estimate totals"
          />
          <span className="toggle-slider" />
          <span className="toggle-label">Show estimate totals</span>
        </label>
      </div>
    </div>
  );
};

export default DisplayFilters;
