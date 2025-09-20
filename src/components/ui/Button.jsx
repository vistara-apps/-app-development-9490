import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  disabled = false, 
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-surface'
  
  const variants = {
    primary: 'bg-accent hover:bg-accent/90 text-white focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed',
    secondary: 'bg-dark-border hover:bg-dark-border/80 text-white focus:ring-dark-border disabled:opacity-50 disabled:cursor-not-allowed',
    destructive: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-600 disabled:opacity-50 disabled:cursor-not-allowed'
  }

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button