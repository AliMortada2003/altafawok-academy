import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Input, Textarea } from '../../components/ui/Input.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Mail, Phone, MapPin, User, Lock } from 'lucide-react'
import { ROLE_LABELS } from '../../utils/constants.js'
import { authService } from '../../services/authService.js'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const toast = useToast()
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    city: user.city || '',
    bio: user.bio || ''
  })
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [loading, setLoading] = useState(false)

  const save = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await updateUser(form)
      toast.success('تم حفظ التغييرات')
    } catch (e) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  const changePw = async (e) => {
    e.preventDefault()
    if (pw.next.length < 6) return toast.error('كلمة المرور 6 أحرف على الأقل')
    if (pw.next !== pw.confirm) return toast.error('كلمات المرور غير متطابقة')
    try {
      await authService.changePassword(user.id, pw.current, pw.next)
      toast.success('تم تغيير كلمة المرور')
      setPw({ current: '', next: '', confirm: '' })
    } catch (e) {
      toast.error(e.message)
    }
  }

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <Card className="text-center">
        <div className="mx-auto w-24 h-24 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white text-3xl font-extrabold flex items-center justify-center shadow-soft">
          {user.name.charAt(0)}
        </div>
        <h2 className="text-xl font-extrabold mt-4">{user.name}</h2>
        <p className="text-ink-500 text-sm">{ROLE_LABELS[user.role]}</p>
        <div className="mt-5 space-y-2 text-right">
          <div className="flex items-center gap-2 text-sm text-ink-600"><Mail size={14} className="text-brand-500" /> {user.email}</div>
          {user.phone && <div className="flex items-center gap-2 text-sm text-ink-600"><Phone size={14} className="text-brand-500" /> {user.phone}</div>}
          {user.city && <div className="flex items-center gap-2 text-sm text-ink-600"><MapPin size={14} className="text-brand-500" /> {user.city}</div>}
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader title="البيانات الشخصية" />
        <form onSubmit={save} className="grid md:grid-cols-2 gap-4">
          <Input label="الاسم" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="البريد الإلكتروني" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input label="المدينة" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <Textarea label="نبذة عنك" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="md:col-span-2" />
          <Button loading={loading} type="submit" className="md:col-span-2" icon={User}>حفظ التغييرات</Button>
        </form>
      </Card>

      <Card className="lg:col-span-3">
        <CardHeader title="تغيير كلمة المرور" />
        <form onSubmit={changePw} className="grid md:grid-cols-3 gap-4">
          <Input label="كلمة المرور الحالية" type="password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} />
          <Input label="كلمة المرور الجديدة" type="password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />
          <Input label="تأكيد كلمة المرور" type="password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />
          <Button type="submit" icon={Lock} className="md:col-span-3">تحديث كلمة المرور</Button>
        </form>
      </Card>
    </div>
  )
}
