import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export const Button = ({
  variant = 'primary',
  size = 'md',
  loading,
  icon: Icon,
  children,
  className = '',
  shine = true,
  ...props
}) => {
  const variants = {
    primary: 'btn-primary',
    ghost: 'btn-ghost',
    outline: 'btn-outline',
    danger: 'btn-danger'
  }
  const sizes = {
    sm: 'text-xs px-3 py-2',
    md: 'text-sm',
    lg: 'text-base px-5 py-3'
  }
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`${variants[variant]} ${sizes[size]} ${shine ? 'shine' : ''} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Loader2 className="animate-spin" size={16} /> : Icon ? <Icon size={16} /> : null}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
