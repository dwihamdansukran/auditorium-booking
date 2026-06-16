import React from 'react';

const sizeMap = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-10 w-10 border-[3px]',
  xl: 'h-12 w-12 border-4',
};

const Spinner = ({ size = 'md', className = '' }) => {
  return (
    <div
      className={`animate-spin rounded-full border-primary-200 border-t-primary-600 ${sizeMap[size]} ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
};

export default Spinner;
