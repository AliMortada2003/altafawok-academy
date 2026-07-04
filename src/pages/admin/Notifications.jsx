import { useEffect, useState } from 'react'
import { notificationService } from '../../services/notificationService.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Input, Textarea, Select } from '../../components/ui/Input.jsx'
import { Table } from '../../components/ui/Table.jsx'
import { Badge } from '../../components/ui/Badge.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Send, Bell } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { relativeTime } from '../../utils/date.js'
import { EmptyState } from '../../components/ui/EmptyState.jsx'

export default function AdminNotifications() {
  const toast = useToast()
  const { user } = useAuth()
  const [form, setForm] = useState({ role: 'all', title: '', body: '', type: 'info' })
  const [mine, setMine] = useState([])
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setMine(await notificationService.listForUser(user.id))
  }
  useEffect(() => { load() }, [user.id])

  const send = async (e) => {
    e.preventDefault()
    if (!form.title || !form.body) return toast.error('أكمل البيانات')
    setLoading(true)
    try {
      const n = await notificationService.sendToRole(form.role, { title: form.title, body: form.body, type: form.type })
      toast.success(`تم إرسال الإشعار إلى ${n} مستخدم`)
      setForm({ ...form, title: '', body: '' })
      load()
    } finally { setLoading(false) }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <Card>
        <CardHeader title="إرسال إشعار جماعي" subtitle="إرسال إشعار لمجموعة من المستخدمين" />
        <form onSubmit={send} className="space-y-4">
          <Select label="المستلمون" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
            options={[
              { value: 'all', label: 'الجميع' },
              { value: 'student', label: 'الطلاب' },
              { value: 'teacher', label: 'المدرسون' },
              { value: 'admin', label: 'الأدمن' }
            ]} />
          <Select label="النوع" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
            options={[
              { value: 'info', label: 'معلومات' },
              { value: 'success', label: 'نجاح' },
              { value: 'warning', label: 'تحذير' }
            ]} />
          <Input label="العنوان" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea label="النص" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <Button type="submit" loading={loading} icon={Send} className="w-full">إرسال</Button>
        </form>
      </Card>

      <Card className="!p-0">
        <div className="p-5 border-b border-ink-100"><CardHeader title="إشعاراتي" /></div>
        {mine.length === 0 ? (
          <EmptyState icon={Bell} title="لا توجد إشعارات" />
        ) : (
          <div className="divide-y divide-ink-100 max-h-[500px] overflow-y-auto">
            {mine.map((n) => (
              <div key={n.id} className="p-4">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-sm">{n.title}</p>
                  <Badge tone={n.type === 'success' ? 'success' : n.type === 'warning' ? 'warning' : 'info'}>{n.type}</Badge>
                </div>
                <p className="text-sm text-ink-500 mt-1">{n.body}</p>
                <p className="text-xs text-ink-400 mt-1">{relativeTime(n.createdAt)}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
