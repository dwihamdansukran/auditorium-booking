import React from 'react';
import Spinner from '../ui/Spinner';

const LoadingState = ({
  message = 'Memuat...',
  variant = 'spinner',
  className = '',
}) => {
  if (variant === 'skeleton') {
    return (
      <div className={`space-y-4 p-6 ${className}`}>
        <div className="skeleton h-8 w-2/3" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-[400px] flex items-center justify-center ${className}`}>
      <div className="flex flex-col items-center gap-3">
        <Spinner size="lg" />
        <p className="text-sm text-surface-500 animate-pulse">{message}</p>
      </div>
    </div>
  );
};

export default LoadingState;
