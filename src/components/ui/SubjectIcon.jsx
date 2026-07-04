import * as Icons from 'lucide-react'

export const SubjectIcon = ({ subject, size = 22, className = '' }) => {
  if (!subject) return null
  const Icon = Icons[subject.icon] || Icons.BookOpen
  return (
    <div className={`bg-gradient-to-br ${subject.color} text-white rounded-2xl p-3 shadow-soft ${className}`}>
      <Icon size={size} />
    </div>
  )
}
