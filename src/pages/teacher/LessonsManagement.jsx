import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { lessonRepo } from '../../repositories/index.js'
import { db } from '../../db/database.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Modal } from '../../components/ui/Modal.jsx'
import { Input, Textarea, Select } from '../../components/ui/Input.jsx'
import { Table } from '../../components/ui/Table.jsx'
import { Plus, Edit2, Trash2, BookOpen } from 'lucide-react'
import { formatDate } from '../../utils/date.js'

export default function LessonsManagement() {
  const { user } = useAuth()
  const toast = useToast()
  const [lessons, setLessons] = useState([])
  const [subjects, setSubjects] = useState([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', summary: '', duration: 45, subjectId: '', order: 1 })

  const load = async () => {
    const subs = db.all('subjects').filter((s) => user.subjectIds?.includes(s.id))
    setSubjects(subs)
    const all = await lessonRepo.list((l) => l.teacherId === user.id)
    setLessons(all.sort((a, b) => a.order - b.order))
  }

  useEffect(() => { load() }, [user.id])

  const openAdd = () => {
    setEditing(null)
    setForm({ title: '', summary: '', duration: 45, subjectId: subjects[0]?.id || '', order: lessons.length + 1 })
    setOpen(true)
  }

  const openEdit = (l) => {
    setEditing(l)
    setForm({ title: l.title, summary: l.summary, duration: l.duration, subjectId: l.subjectId, order: l.order })
    setOpen(true)
  }

  const save = async (e) => {
    e.preventDefault()
    if (!form.title || !form.subjectId) return toast.error('الرجاء إكمال البيانات')
    if (editing) {
      await lessonRepo.update(editing.id, form)
      toast.success('تم تعديل الدرس')
    } else {
      await lessonRepo.create({ ...form, teacherId: user.id })
      toast.success('تم إضافة الدرس')
    }
    setOpen(false)
    load()
  }

  const remove = async (id) => {
    if (!confirm('هل أنت متأكد من حذف الدرس؟')) return
    await lessonRepo.remove(id)
    toast.success('تم الحذف')
    load()
  }

  return (
    <div className="space-y-5">
      <Card className="!p-0">
        <div className="p-5 border-b border-ink-100 flex items-center justify-between">
          <CardHeader title="إدارة الدروس" subtitle={`${lessons.length} درس`} />
          <Button icon={Plus} onClick={openAdd}>درس جديد</Button>
        </div>
        <Table
          columns={[
            { key: 'order', title: '#', render: (r) => <span className="font-bold">{r.order}</span> },
            { key: 'title', title: 'العنوان', render: (r) => <span className="font-semibold">{r.title}</span> },
            { key: 'subject', title: 'المادة', render: (r) => db.find('subjects', r.subjectId)?.name },
            { key: 'duration', title: 'المدة', render: (r) => `${r.duration} د` },
            { key: 'date', title: 'التاريخ', render: (r) => formatDate(r.createdAt) },
            {
              key: 'actions', title: 'الإجراءات', render: (r) => (
                <div className="flex gap-1">
                  <button onClick={() => openEdit(r)} className="p-2 rounded-lg hover:bg-brand-50 text-brand-600"><Edit2 size={16} /></button>
                  <button onClick={() => remove(r.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={16} /></button>
                </div>
              )
            }
          ]}
          data={lessons}
          empty="لم تضف أي دروس بعد"
        />
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'تعديل الدرس' : 'إضافة درس جديد'} size="lg">
        <form onSubmit={save} className="grid md:grid-cols-2 gap-4">
          <Input label="عنوان الدرس" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Select
            label="المادة"
            value={form.subjectId}
            onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
            options={subjects.map((s) => ({ value: s.id, label: s.name }))}
          />
          <Input label="المدة (دقائق)" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: +e.target.value })} />
          <Input label="الترتيب" type="number" value={form.order} onChange={(e) => setForm({ ...form, order: +e.target.value })} />
          <Textarea label="ملخص الدرس" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="md:col-span-2" />
          <div className="md:col-span-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            <Button type="submit">{editing ? 'حفظ' : 'إضافة'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
