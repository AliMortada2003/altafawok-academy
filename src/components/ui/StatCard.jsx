import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Counter } from './Counter.jsx'

export const StatCard = ({ title, value, icon = 'Activity', tone = 'brand', suffix = '', delta, hint }) => {
  const Icon = Icons[icon] || Icons.Activity
  const tones = {
    brand: { grad: 'from-brand-600 to-brand-400', glow: 'rgba(59,100,255,0.35)', bubble: 'bg-brand-100' },
    accent: { grad: 'from-accent-500 to-accent-400', glow: 'rgba(197,71,240,0.35)', bubble: 'bg-accent-100' },
    emerald: { grad: 'from-mint-500 to-mint-400', glow: 'rgba(16,185,129,0.35)', bubble: 'bg-mint-100' },
    violet: { grad: 'from-violet-500 to-fuchsia-500', glow: 'rgba(168,85,247,0.35)', bubble: 'bg-violet-100' },
    gold: { grad: 'from-gold-500 to-gold-400', glow: 'rgba(245,158,11,0.35)', bubble: 'bg-gold-100' },
    dark: { grad: 'from-ink-800 to-ink-700', glow: 'rgba(36,45,69,0.35)', bubble: 'bg-ink-100' }
  }
  const t = tones[tone] || tones.brand
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
      transition={{ type: 'spring', stiffness: 180, damping: 16 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className="card p-5 overflow-hidden relative group"
    >
      <div
        className="absolute -top-16 -right-10 w-40 h-40 rounded-full opacity-30 group-hover:opacity-60 blur-3xl transition-opacity duration-500"
        style={{ background: t.glow }}
      />
      <div className="relative flex items-start justify-between" style={{ transform: 'translateZ(30px)' }}>
        <div>
          <p className="text-sm font-semibold text-ink-500">{title}</p>
          <div className="flex items-baseline gap-2 mt-2">
            <Counter value={value} className="text-3xl font-extrabold text-ink-900" />
            {suffix && <span className="text-sm text-ink-500 font-semibold">{suffix}</span>}
          </div>
          {hint && <p className="text-xs text-ink-400 mt-1">{hint}</p>}
          {delta !== undefined && (
            <p className={`text-xs font-bold mt-1 ${delta >= 0 ? 'text-mint-600' : 'text-red-500'}`}>
              {delta >= 0 ? '▲' : '▼'} {Math.abs(delta)}%
            </p>
          )}
        </div>
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
          className={`bg-gradient-to-br ${t.grad} text-white rounded-2xl p-3 shadow-neon`}
        >
          <Icon size={22} />
        </motion.div>
      </div>
      <div className={`absolute -bottom-10 -left-10 w-28 h-28 rounded-full ${t.bubble} opacity-0 group-hover:opacity-80 transition-opacity duration-500 blur-2xl`} />
    </motion.div>
  )
}
