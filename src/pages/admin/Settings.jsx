import { useEffect, useState } from 'react'
import { db } from '../../db/database.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Input } from '../../components/ui/Input.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Save, RotateCcw, Database } from 'lucide-react'

export default function Settings() {
  const toast = useToast()
  const [settings, setSettings] = useState({
    academyName: '',
    tagline: '',
    allowRegistration: true,
    autoApproveTeachers: false
  })

  useEffect(() => {
    const s = db.raw().settings
    if (s) setSettings({
      academyName: s.academyName || '',
      tagline: s.tagline || '',
      allowRegistration: !!s.allowRegistration,
      autoApproveTeachers: !!s.autoApproveTeachers
    })
  }, [])

  const save = (e) => {
    e.preventDefault()
    Object.entries(settings).forEach(([k, v]) => db.setting(k, v))
    toast.success('تم حفظ الإعدادات')
  }

  const resetDb = () => {
    if (!confirm('سيتم حذف جميع البيانات وإعادة تهيئة النظام. متأكد؟')) return
    db.reset()
    toast.warning('تمت إعادة تهيئة قاعدة البيانات. سيتم تحديث الصفحة.')
    setTimeout(() => window.location.reload(), 1000)
  }

  const totals = {
    users: db.all('users').length,
    subjects: db.all('subjects').length,
    exams: db.all('exams').length,
    questions: db.all('questions').length,
    attempts: db.all('attempts').length,
    attendance: db.all('attendance').length,
    notifications: db.all('notifications').length
  }

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <Card className="lg:col-span-2">
        <CardHeader title="الإعدادات العامة" subtitle="معلومات الأكاديمية وسياسات النظام" />
        <form onSubmit={save} className="grid md:grid-cols-2 gap-4">
          <Input label="اسم الأكاديمية" value={settings.academyName} onChange={(e) => setSettings({ ...settings, academyName: e.target.value })} />
          <Input label="الشعار" value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} />

          <label className="md:col-span-2 flex items-center justify-between p-4 rounded-2xl bg-ink-50 cursor-pointer">
            <div>
              <p className="font-bold">السماح بالتسجيل</p>
              <p className="text-xs text-ink-500">تفعيل صفحة تسجيل الطلاب والمدرسين</p>
            </div>
            <input type="checkbox" checked={settings.allowRegistration} onChange={(e) => setSettings({ ...settings, allowRegistration: e.target.checked })} className="w-5 h-5" />
          </label>

          <label className="md:col-span-2 flex items-center justify-between p-4 rounded-2xl bg-ink-50 cursor-pointer">
            <div>
              <p className="font-bold">اعتماد المدرسين تلقائياً</p>
              <p className="text-xs text-ink-500">عند التفعيل تُقبل طلبات المدرسين دون مراجعة</p>
            </div>
            <input type="checkbox" checked={settings.autoApproveTeachers} onChange={(e) => setSettings({ ...settings, autoApproveTeachers: e.target.checked })} className="w-5 h-5" />
          </label>

          <Button type="submit" icon={Save} className="md:col-span-2">حفظ الإعدادات</Button>
        </form>
      </Card>

      <div className="space-y-5">
        <Card>
          <CardHeader title="إحصائيات التخزين" />
          <div className="space-y-2 text-sm">
            {Object.entries(totals).map(([k, v]) => (
              <div key={k} className="flex justify-between p-2.5 rounded-xl bg-ink-50">
                <span className="text-ink-500">{k}</span>
                <span className="font-bold">{v}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-amber-50 border-red-100">
          <CardHeader title="منطقة الخطر" subtitle="إعادة ضبط قاعدة البيانات المحلية بالكامل" />
          <Button variant="danger" icon={RotateCcw} className="w-full" onClick={resetDb}>
            إعادة تهيئة النظام
          </Button>
          <p className="text-xs text-ink-500 mt-3 flex items-start gap-2">
            <Database size={14} className="mt-0.5 shrink-0" />
            سيتم حذف جميع المستخدمين، المواد، الامتحانات، والسجلات المحفوظة في localStorage.
          </p>
        </Card>
      </div>
    </div>
  )
}
