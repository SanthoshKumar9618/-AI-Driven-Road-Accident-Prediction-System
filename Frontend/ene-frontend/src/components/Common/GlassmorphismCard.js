import React from 'react';
import '../../App.module.css'; // Import the global glassmorphism styles

const GlassmorphismCard = ({ children, className = '' }) => {
  return (
    <div className={`glass-card ${className}`}>
      {children}
    </div>
  );
};

export default GlassmorphismCard;