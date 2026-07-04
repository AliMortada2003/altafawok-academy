import { motion } from 'framer-motion'

const variants = {
  up:    { hidden: { opacity: 0, y: 40 },     show: { opacity: 1, y: 0 } },
  down:  { hidden: { opacity: 0, y: -40 },    show: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: 40 },     show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: -40 },    show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  blur:  { hidden: { opacity: 0, filter: 'blur(12px)' }, show: { opacity: 1, filter: 'blur(0px)' } },
  flip:  { hidden: { opacity: 0, rotateX: 30, y: 30 }, show: { opacity: 1, rotateX: 0, y: 0 } }
}

export const Reveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.2,
  className = '',
  as = 'div',
  stagger = 0
}) => {
  const v = variants[direction] || variants.up
  const Component = motion[as] || motion.div
  return (
    <Component
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={v}
      transition={{
        duration,
        delay,
        ease: [0.19, 1, 0.22, 1],
        staggerChildren: stagger
      }}
      className={className}
    >
      {children}
    </Component>
  )
}

export const RevealGroup = ({ children, stagger = 0.08, className = '', delay = 0 }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.15 }}
    variants={{
      hidden: {},
      show: { transition: { staggerChildren: stagger, delayChildren: delay } }
    }}
    className={className}
  >
    {children}
  </motion.div>
)

export const RevealItem = ({ children, direction = 'up', className = '' }) => {
  const v = variants[direction] || variants.up
  return (
    <motion.div
      variants={{
        hidden: v.hidden,
        show: { ...v.show, transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
