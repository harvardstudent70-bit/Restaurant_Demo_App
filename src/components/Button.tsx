import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  fullWidth?: boolean
  icon?: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  icon,
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-3 px-6 rounded-xl font-bold transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
  
  const variants = {
    primary: "bg-gradient-to-r from-pub-copper to-pub-brick text-white shadow-lg hover:shadow-2xl transform hover:scale-105",
    secondary: "bg-pub-surface text-pub-cream border-2 border-pub-copper/40 hover:bg-pub-copper hover:border-pub-copper",
    outline: "border-2 border-pub-copper text-pub-copper bg-transparent hover:bg-pub-copper/10",
    ghost: "bg-transparent text-pub-cream hover:bg-pub-surface/50",
  }

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  )
}
