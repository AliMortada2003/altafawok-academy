import { Inbox } from 'lucide-react'

export const EmptyState = ({ icon: Icon = Inbox, title = 'لا توجد بيانات', description, action }) => (
  <div className="text-center py-12 px-6">
    <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center text-brand-500 mb-4">
      <Icon size={28} />
    </div>
    <h3 className="text-lg font-bold text-ink-800 mb-1">{title}</h3>
    {description && <p className="text-sm text-ink-500 max-w-md mx-auto">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
)
