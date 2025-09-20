import React from 'react'

const Card = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-dark-surface border border-dark-border rounded-lg shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card