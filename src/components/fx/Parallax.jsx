import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export const Parallax = ({ children, offset = 80, className = '' }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

export const ParallaxLayer = ({ children, speed = 0.3, className = '' }) => {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, (v) => v * speed * -1)
  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}
