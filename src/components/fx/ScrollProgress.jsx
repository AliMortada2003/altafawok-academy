import { motion, useScroll, useSpring } from 'framer-motion'

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 22, mass: 0.3 })
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] scroll-track"
      style={{ scaleX, transformOrigin: 'right' }}
    />
  )
}
