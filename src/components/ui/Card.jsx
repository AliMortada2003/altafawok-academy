import { motion } from 'framer-motion'

export const Card = ({ className = '', children, hover = false, glow = false, ...props }) => (
  <motion.div
    whileHover={hover ? { y: -4, rotateX: 2, rotateY: -2 } : undefined}
    transition={{ type: 'spring', stiffness: 200, damping: 18 }}
    style={hover ? { transformStyle: 'preserve-3d', perspective: 1000 } : undefined}
    className={`card p-5 relative ${hover ? 'transition-all hover:shadow-card3d cursor-pointer' : ''} ${glow ? 'hover:shadow-neon' : ''} ${className}`}
    {...props}
  >
    {children}
  </motion.div>
)

export const CardHeader = ({ title, subtitle, action }) => (
  <div className="flex items-start justify-between gap-3 mb-4">
    <div>
      <h3 className="text-lg font-bold text-ink-900">{title}</h3>
      {subtitle && <p className="text-sm text-ink-500 mt-0.5">{subtitle}</p>}
    </div>
    {action}
  </div>
)
