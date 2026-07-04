import { motion } from 'framer-motion'

export const AnimatedBackground = ({ intensity = 'normal', className = '' }) => {
  const blobs = [
    { color: 'rgba(59,100,255,0.55)', size: 460, top: '-10%', left: '-8%', delay: 0 },
    { color: 'rgba(197,71,240,0.5)',  size: 380, top: '10%',  right: '-12%', delay: 1.5 },
    { color: 'rgba(16,185,129,0.45)', size: 420, bottom: '-12%', left: '30%', delay: 3 }
  ]
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden>
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="aurora-blob"
          style={{
            background: b.color,
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            right: b.right,
            bottom: b.bottom
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.12, 0.92, 1]
          }}
          transition={{
            duration: intensity === 'calm' ? 18 : 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: b.delay
          }}
        />
      ))}
      <div className="absolute inset-0 bg-grid-light bg-[size:28px_28px] opacity-50" />
      <div className="noise" />
    </div>
  )
}
