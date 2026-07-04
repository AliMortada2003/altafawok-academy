import { useEffect, useState } from 'react'
import { userRepo } from '../../repositories/index.js'
import { teacherApprovalService } from '../../services/teacherApprovalService.js'
import { db } from '../../db/database.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Table } from '../../components/ui/Table.jsx'
import { Badge } from '../../components/ui/Badge.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Modal } from '../../components/ui/Modal.jsx'
import { Input, Textarea } from '../../components/ui/Input.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { ROLES, TEACHER_STATUS, TEACHER_STATUS_LABEL } from '../../utils/constants.js'
import { Plus, CheckCircle2, XCircle, Trash2, Edit2, UserPlus } from 'lucide-react'
import { StatCard } from '../../components/ui/StatCard.jsx'

export default function TeachersManagement() {
  const { user } = useAuth()
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [subjects, setSubjects] = useState([])
  const [tab, setTab] = useState('all')
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '123456', phone: '', bio: '', subjectIds: [] })

  const load = async () => {
    setRows(await userRepo.list((u) => u.role === ROLES.TEACHER))
    setSubjects(db.all('subjects'))
  }
  useEffect(() => { load() }, [])

  const pending = rows.filter((r) => r.status === TEACHER_STATUS.PENDING)
  const approved = rows.filter((r) => r.status === TEACHER_STATUS.APPROVED)
  const rejected = rows.filter((r) => r.status === TEACHER_STATUS.REJECTED)
  const filtered = tab === 'pending' ? pending : tab === 'approved' ? approved : tab === 'rejected' ? rejected : rows

  const approve = async (id) => {
    await teacherApprovalService.approve(id, user.id)
    toast.success('تم اعتماد المدرس')
    load()
  }
  const reject = async (id) => {
    await teacherApprovalService.reject(id, user.id)
    toast.warning('تم رفض الطلب')
    load()
  }
  const remove = async (id) => {
    if (!confirm('حذف المدرس؟')) return
    await userRepo.remove(id)
    toast.success('تم الحذف')
    load()
  }

  const openAdd = () => {
    setEditing(null)
    setForm({ name: '', email: '', password: '123456', phone: '', bio: '', subjectIds: [] })
    setOpen(true)
  }
  const openEdit = (t) => {
    setEditing(t)
    setForm({ ...t })
    setOpen(true)
  }

  const save = async (e) => {
    e.preventDefault()
    if (editing) {
      await userRepo.update(editing.id, form)
      toast.success('تم التحديث')
    } else {
      await userRepo.create({ ...form, role: ROLES.TEACHER, status: TEACHER_STATUS.APPROVED })
      toast.success('تم إضافة المدرس')
    }
    setOpen(false)
    load()
  }

  const toggleSubject = (id) => setForm((f) => ({
    ...f,
    subjectIds: f.subjectIds.includes(id) ? f.subjectIds.filter((x) => x !== id) : [...f.subjectIds, id]
  }))

  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard title="إجمالي" value={rows.length} icon="UserCog" tone="brand" />
        <StatCard title="معتمدون" value={approved.length} icon="CheckCircle2" tone="emerald" />
        <StatCard title="طلبات" value={pending.length} icon="UserPlus" tone="accent" />
        <StatCard title="مرفوضون" value={rejected.length} icon="XCircle" tone="dark" />
      </div>

      <Card className="!p-0">
        <div className="p-5 border-b border-ink-100 flex items-center justify-between flex-wrap gap-3">
          <div className="flex gap-2 flex-wrap">
            {[
              { k: 'all', l: 'الكل', n: rows.length },
              { k: 'pending', l: 'قيد المراجعة', n: pending.length },
              { k: 'approved', l: 'معتمدون', n: approved.length },
              { k: 'rejected', l: 'مرفوضون', n: rejected.length }
            ].map((t) => (
              <button key={t.k} onClick={() => setTab(t.k)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                  tab === t.k ? 'bg-brand-600 text-white shadow-soft' : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
                }`}>
                {t.l} ({t.n})
              </button>
            ))}
          </div>
          <Button icon={Plus} onClick={openAdd}>مدرس جديد</Button>
        </div>
        <Table
          columns={[
            { key: 'name', title: 'الاسم', render: (r) => <span className="font-bold">{r.name}</span> },
            { key: 'email', title: 'البريد' },
            { key: 'subjects', title: 'المواد', render: (r) => (r.subjectIds || []).map((id) => db.find('subjects', id)?.name).filter(Boolean).join('، ') || '-' },
            { key: 'status', title: 'الحالة', render: (r) => <Badge tone={r.status === 'approved' ? 'success' : r.status === 'pending' ? 'warning' : 'danger'}>{TEACHER_STATUS_LABEL[r.status]}</Badge> },
            {
              key: 'a', title: 'الإجراءات', render: (r) => (
                <div className="flex gap-1">
                  {r.status === TEACHER_STATUS.PENDING && (
                    <>
                      <button onClick={() => approve(r.id)} className="p-2 rounded-lg hover:bg-emerald-50 text-emerald-600" title="اعتماد"><CheckCircle2 size={16} /></button>
                      <button onClick={() => reject(r.id)} className="p-2 rounded-lg hover:bg-amber-50 text-amber-600" title="رفض"><XCircle size={16} /></button>
                    </>
                  )}
                  <button onClick={() => openEdit(r)} className="p-2 rounded-lg hover:bg-brand-50 text-brand-600"><Edit2 size={16} /></button>
                  <button onClick={() => remove(r.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={16} /></button>
                </div>
              )
            }
          ]}
          data={filtered}
          empty="لا يوجد مدرسون"
        />
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'تعديل مدرس' : 'إضافة مدرس'} size="lg">
        <form onSubmit={save} className="grid md:grid-cols-2 gap-4">
          <Input label="الاسم" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="البريد" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="كلمة المرور" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Input label="الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Textarea label="نبذة" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="md:col-span-2" />
          <div className="md:col-span-2">
            <label className="label">المواد</label>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
              {subjects.map((s) => (
                <button key={s.id} type="button" onClick={() => toggleSubject(s.id)}
                  className={`text-right px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition ${
                    (form.subjectIds || []).includes(s.id) ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-ink-100 hover:border-brand-300'
                  }`}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            <Button type="submit">{editing ? 'حفظ' : 'إضافة'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
