import React from 'react';

const variantClasses = {
  default: 'card',
  glass: 'glass-card',
  stat: 'stat-card',
};

const Card = ({
  children,
  variant = 'default',
  className = '',
  padding = 'p-6',
  ...props
}) => {
  return (
    <div
      className={`${variantClasses[variant]} ${variant !== 'stat' ? padding : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
