import { motion } from 'framer-motion'

export const ProgressBar = ({ value = 0, tone = 'brand', showLabel = true, className = '' }) => {
  const tones = {
    brand: 'from-brand-600 to-brand-400',
    accent: 'from-accent-500 to-accent-400',
    emerald: 'from-emerald-500 to-emerald-400',
    danger: 'from-red-500 to-red-400'
  }
  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-xs font-semibold text-ink-500 mb-1.5">
          <span>{value}%</span>
        </div>
      )}
      <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-l ${tones[tone]}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, value)}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
