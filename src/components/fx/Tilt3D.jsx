import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export const Tilt3D = ({
  children,
  className = '',
  max = 14,
  scale = 1.02,
  glare = true,
  perspective = 1000
}) => {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 180, damping: 18 })
  const springY = useSpring(y, { stiffness: 180, damping: 18 })

  const rotateX = useTransform(springY, [-0.5, 0.5], [max, -max])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-max, max])
  const glareBg = useTransform(
    [springX, springY],
    ([gx, gy]) => `radial-gradient(circle at ${(gx + 0.5) * 100}% ${(gy + 0.5) * 100}%, rgba(255,255,255,0.4), transparent 55%)`
  )

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale }}
      style={{
        perspective,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d'
      }}
      className={`relative ${className}`}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: glareBg, mixBlendMode: 'overlay' }}
        />
      )}
    </motion.div>
  )
}
