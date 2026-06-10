import React from 'react';

const GroupHeader = ({ count, estimateTotal }) => {
  return (
    <div className="group-header">
      <span>{count} items</span>
      {estimateTotal !== undefined && <span className="estimate-total">• {estimateTotal} pts</span>}
    </div>
  );
};

export default GroupHeader;
