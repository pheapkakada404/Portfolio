'use client'

import { motion } from 'framer-motion'
import type React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  href?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  href,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-lg shadow-blue-500/20',
    secondary:
      'bg-slate-800 text-white hover:bg-slate-700 focus:ring-slate-500 border border-slate-700',
    outline:
      'border-2 border-blue-500 text-blue-400 hover:bg-blue-950/30 focus:ring-blue-500',
  }
  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg',
  }
  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`
  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClassName}
        whileHover={{
          scale: 1.02,
        }}
        whileTap={{
          scale: 0.98,
        }}
      >
        {children}
      </motion.a>
    )
  }
  return (
    <motion.button
      className={combinedClassName}
      whileHover={{
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
      type={props.type}
      disabled={props.disabled}
      onClick={props.onClick}
      onFocus={props.onFocus}
      onBlur={props.onBlur}
    >
      {children}
    </motion.button>
  )
}
