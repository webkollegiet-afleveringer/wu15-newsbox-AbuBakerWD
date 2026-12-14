import React from 'react';
import "./button.css";

const Button = ({ variant = 'default', className = '', children, ...props }) => {
  const baseClasses = 'btn';
  const variantClasses = {
    default: 'btn-primary',
    outline: 'btn-outline',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export { Button };