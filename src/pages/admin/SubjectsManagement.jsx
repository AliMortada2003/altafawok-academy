import { useEffect, useState } from 'react'
import { subjectRepo } from '../../repositories/index.js'
import { db } from '../../db/database.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Modal } from '../../components/ui/Modal.jsx'
import { Input, Textarea, Select } from '../../components/ui/Input.jsx'
import { SubjectIcon } from '../../components/ui/SubjectIcon.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'

const COLORS = [
  { value: 'from-emerald-500 to-emerald-400', label: 'أخضر' },
  { value: 'from-indigo-500 to-blue-500', label: 'أزرق' },
  { value: 'from-fuchsia-500 to-pink-500', label: 'زهري' },
  { value: 'from-lime-500 to-green-500', label: 'ليموني' },
  { value: 'from-sky-500 to-cyan-500', label: 'سماوي' },
  { value: 'from-amber-500 to-orange-500', label: 'برتقالي' },
  { value: 'from-rose-500 to-red-500', label: 'أحمر' }
]

const ICONS = ['BookOpenText', 'Atom', 'FlaskConical', 'Leaf', 'Code2', 'Mountain', 'Languages', 'Calculator', 'Globe']

export default function SubjectsManagement() {
  const toast = useToast()
  const [subjects, setSubjects] = useState([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', code: '', description: '', color: COLORS[0].value, icon: 'BookOpenText', active: true })

  const load = async () => setSubjects(await subjectRepo.list())
  useEffect(() => { load() }, [])

  const openAdd = () => {
    setEditing(null)
    setForm({ name: '', code: '', description: '', color: COLORS[0].value, icon: 'BookOpenText', active: true })
    setOpen(true)
  }

  const openEdit = (s) => {
    setEditing(s)
    setForm({ ...s })
    setOpen(true)
  }

  const save = async (e) => {
    e.preventDefault()
    if (!form.name || !form.code) return toast.error('أكمل البيانات')
    if (editing) {
      await subjectRepo.update(editing.id, form)
      toast.success('تم التحديث')
    } else {
      await subjectRepo.create(form)
      toast.success('تم إضافة المادة')
    }
    setOpen(false)
    load()
  }

  const remove = async (id) => {
    if (!confirm('حذف المادة؟ سيؤثر على الدروس والامتحانات المرتبطة.')) return
    await subjectRepo.remove(id)
    toast.success('تم الحذف')
    load()
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <CardHeader title="إدارة المواد الدراسية" subtitle={`${subjects.length} مادة`} />
        <Button icon={Plus} onClick={openAdd}>مادة جديدة</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((s, i) => {
          const lessons = db.all('lessons').filter((l) => l.subjectId === s.id).length
          const exams = db.all('exams').filter((e) => e.subjectId === s.id).length
          const students = db.all('users').filter((u) => u.role === 'student' && u.subjectIds?.includes(s.id)).length
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card hover className="!p-0 overflow-hidden">
                <div className={`bg-gradient-to-br ${s.color} p-5 text-white flex items-center justify-between`}>
                  <SubjectIcon subject={s} className="!bg-white/20" />
                  <span className="chip bg-white/20 text-white">{s.code}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold">{s.name}</h3>
                  <p className="text-sm text-ink-500 mt-1 line-clamp-2">{s.description}</p>
                  <div className="grid grid-cols-3 gap-2 mt-3 text-center text-xs">
                    <div className="bg-ink-50 rounded-xl p-2"><p className="text-ink-500">دروس</p><p className="font-bold">{lessons}</p></div>
                    <div className="bg-ink-50 rounded-xl p-2"><p className="text-ink-500">امتحانات</p><p className="font-bold">{exams}</p></div>
                    <div className="bg-ink-50 rounded-xl p-2"><p className="text-ink-500">طلاب</p><p className="font-bold">{students}</p></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <Button variant="outline" size="sm" icon={Edit2} onClick={() => openEdit(s)}>تعديل</Button>
                    <Button variant="danger" size="sm" icon={Trash2} onClick={() => remove(s.id)}>حذف</Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'تعديل المادة' : 'إضافة مادة جديدة'} size="lg">
        <form onSubmit={save} className="grid md:grid-cols-2 gap-4">
          <Input label="اسم المادة" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="الرمز" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
          <Select label="اللون" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} options={COLORS} />
          <Select label="الأيقونة" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} options={ICONS.map((i) => ({ value: i, label: i }))} />
          <Textarea label="الوصف" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="md:col-span-2" />
          <div className="md:col-span-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
            <Button type="submit">{editing ? 'حفظ' : 'إضافة'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
