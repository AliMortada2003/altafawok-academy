export const Badge = ({ tone = 'default', children, className = '' }) => {
  const tones = {
    default: 'bg-ink-100 text-ink-700',
    brand: 'bg-brand-100 text-brand-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-sky-100 text-sky-700'
  }
  return <span className={`chip ${tones[tone]} ${className}`}>{children}</span>
}
