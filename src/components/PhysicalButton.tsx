import React from 'react';
import './PhysicalButton.css';

interface Props {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const PhysicalButton: React.FC<Props> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button' 
}) => {
  return (
    <button 
      className={`physical-button ${variant}`} 
      onClick={onClick}
      type={type}
    >
      <span className="btn-top">
        {children}
      </span>
    </button>
  );
};

export default PhysicalButton;
