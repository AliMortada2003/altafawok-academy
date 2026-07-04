import { motion } from 'framer-motion'

export const FloatingOrbs = ({ count = 6, className = '' }) => {
  const orbs = Array.from({ length: count }).map((_, i) => ({
    size: 12 + (i * 7) % 30,
    x: (i * 17) % 100,
    y: (i * 23) % 100,
    delay: i * 0.3,
    color: i % 3 === 0 ? '#3b64ff' : i % 3 === 1 ? '#c547f0' : '#10b981'
  }))
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden>
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-sm"
          style={{
            width: o.size,
            height: o.size,
            top: `${o.y}%`,
            left: `${o.x}%`,
            background: `radial-gradient(circle, ${o.color}, transparent 70%)`,
            boxShadow: `0 0 20px ${o.color}`
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 14, -14, 0],
            opacity: [0.3, 0.9, 0.3]
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: o.delay
          }}
        />
      ))}
    </div>
  )
}
