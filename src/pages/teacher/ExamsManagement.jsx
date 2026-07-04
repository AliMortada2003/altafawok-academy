import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { examService } from '../../services/examService.js'
import { db } from '../../db/database.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Modal } from '../../components/ui/Modal.jsx'
import { Input, Textarea, Select } from '../../components/ui/Input.jsx'
import { Table } from '../../components/ui/Table.jsx'
import { Badge } from '../../components/ui/Badge.jsx'
import { Plus, Edit2, Trash2, Eye, X, FileText } from 'lucide-react'
import { formatDate } from '../../utils/date.js'
import { motion } from 'framer-motion'

const emptyQ = () => ({ text: '', choices: ['', '', '', ''], correctIndex: 0, points: 5 })

export default function TeacherExams() {
  const { user } = useAuth()
  const toast = useToast()
  const [exams, setExams] = useState([])
  const [subjects, setSubjects] = useState([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(null)
  const [viewing, setViewing] = useState(null)

  const load = async () => {
    const subs = db.all('subjects').filter((s) => user.subjectIds?.includes(s.id))
    setSubjects(subs)
    const list = await examService.listForTeacher(user.id)
    setExams(list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
  }

  useEffect(() => { load() }, [user.id])

  const openAdd = () => {
    setEditing(null)
    setForm({
      title: '', description: '', subjectId: subjects[0]?.id || '',
      duration: 30, published: true,
      availableFrom: new Date().toISOString().slice(0, 10),
      availableTo: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
      questions: [emptyQ()]
    })
    setOpen(true)
  }

  const openEdit = async (ex) => {
    const full = await examService.getWithQuestions(ex.id)
    setEditing(ex)
    setForm({
      title: full.title,
      description: full.description,
      subjectId: full.subjectId,
      duration: full.duration,
      published: full.published,
      availableFrom: full.availableFrom.slice(0, 10),
      availableTo: full.availableTo.slice(0, 10),
      questions: full.questions.map((q) => ({
        text: q.text, choices: [...q.choices], correctIndex: q.correctIndex, points: q.points
      }))
    })
    setOpen(true)
  }

  const addQuestion = () => setForm((f) => ({ ...f, questions: [...f.questions, emptyQ()] }))
  const removeQuestion = (i) => setForm((f) => ({ ...f, questions: f.questions.filter((_, idx) => idx !== i) }))
  const updateQuestion = (i, patch) => {
    setForm((f) => ({
      ...f,
      questions: f.questions.map((q, idx) => idx === i ? { ...q, ...patch } : q)
    }))
  }
  const updateChoice = (qi, ci, val) => {
    setForm((f) => ({
      ...f,
      questions: f.questions.map((q, idx) => idx === qi ? { ...q, choices: q.choices.map((c, k) => k === ci ? val : c) } : q)
    }))
  }

  const save = async (e) => {
    e.preventDefault()
    if (!form.title || !form.subjectId) return toast.error('أكمل البيانات الأساسية')
    if (form.questions.length === 0) return toast.error('أضف سؤالاً واحداً على الأقل')
    for (const q of form.questions) {
      if (!q.text || q.choices.some((c) => !c)) return toast.error('أكمل جميع الأسئلة والخيارات')
    }
    const payload = {
      ...form,
      availableFrom: new Date(form.availableFrom).toISOString(),
      availableTo: new Date(form.availableTo).toISOString(),
      teacherId: user.id
    }
    try {
      if (editing) {
        await examService.updateExam(editing.id, payload)
        toast.success('تم تعديل الامتحان')
      } else {
        await examService.createExam(payload)
        toast.success('تم نشر الامتحان وإشعار الطلاب')
      }
      setOpen(false)
      load()
    } catch (e) {
      toast.error(e.message)
    }
  }

  const remove = async (id) => {
    if (!confirm('سيتم حذف الامتحان وكل محاولاته. متأكد؟')) return
    await examService.removeExam(id)
    toast.success('تم الحذف')
    load()
  }

  return (
    <div className="space-y-5">
      <Card className="!p-0">
        <div className="p-5 border-b border-ink-100 flex items-center justify-between">
          <CardHeader title="إدارة الامتحانات" subtitle={`${exams.length} امتحان`} />
          <Button icon={Plus} onClick={openAdd}>امتحان جديد</Button>
        </div>
        <Table
          columns={[
            { key: 'title', title: 'العنوان', render: (r) => <span className="font-semibold">{r.title}</span> },
            { key: 'subject', title: 'المادة', render: (r) => db.find('subjects', r.subjectId)?.name },
            { key: 'q', title: 'الأسئلة', render: (r) => r.questionIds.length },
            { key: 'score', title: 'الدرجة', render: (r) => r.totalScore },
            { key: 'duration', title: 'المدة', render: (r) => `${r.duration} د` },
            { key: 'published', title: 'الحالة', render: (r) => r.published ? <Badge tone="success">منشور</Badge> : <Badge tone="warning">مسودة</Badge> },
            { key: 'date', title: 'التاريخ', render: (r) => formatDate(r.createdAt) },
            {
              key: 'a', title: 'الإجراءات', render: (r) => (
                <div className="flex gap-1">
                  <button onClick={() => setViewing(r)} className="p-2 rounded-lg hover:bg-ink-100 text-ink-500"><Eye size={16} /></button>
                  <button onClick={() => openEdit(r)} className="p-2 rounded-lg hover:bg-brand-50 text-brand-600"><Edit2 size={16} /></button>
                  <button onClick={() => remove(r.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={16} /></button>
                </div>
              )
            }
          ]}
          data={exams}
          empty="لم تنشر أي امتحان بعد"
        />
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'تعديل الامتحان' : 'إنشاء امتحان جديد'} size="xl">
        {form && (
          <form onSubmit={save} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <Input label="عنوان الامتحان" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <Select label="المادة" value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })} options={subjects.map((s) => ({ value: s.id, label: s.name }))} />
              <Input label="المدة (دقائق)" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: +e.target.value })} />
              <Select label="الحالة" value={form.published ? 'true' : 'false'} onChange={(e) => setForm({ ...form, published: e.target.value === 'true' })}
                options={[{ value: 'true', label: 'منشور' }, { value: 'false', label: 'مسودة' }]} />
              <Input label="متاح من" type="date" value={form.availableFrom} onChange={(e) => setForm({ ...form, availableFrom: e.target.value })} />
              <Input label="متاح إلى" type="date" value={form.availableTo} onChange={(e) => setForm({ ...form, availableTo: e.target.value })} />
              <Textarea label="الوصف" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="md:col-span-2" />
            </div>

            <div className="border-t border-ink-100 pt-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold">الأسئلة ({form.questions.length})</h3>
                <Button type="button" size="sm" variant="outline" icon={Plus} onClick={addQuestion}>سؤال جديد</Button>
              </div>
              <div className="space-y-3">
                {form.questions.map((q, qi) => (
                  <motion.div
                    key={qi}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card p-4 !shadow-none border-2 border-ink-100"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span className="bg-brand-600 text-white font-bold w-8 h-8 rounded-xl flex items-center justify-center shrink-0">{qi + 1}</span>
                      <Input
                        placeholder="نص السؤال"
                        value={q.text}
                        onChange={(e) => updateQuestion(qi, { text: e.target.value })}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        placeholder="الدرجة"
                        value={q.points}
                        onChange={(e) => updateQuestion(qi, { points: +e.target.value })}
                        className="w-24"
                      />
                      <button type="button" onClick={() => removeQuestion(qi)} className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                        <X size={16} />
                      </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-2 pr-11">
                      {q.choices.map((c, ci) => (
                        <label key={ci} className={`flex items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition ${
                          q.correctIndex === ci ? 'border-emerald-500 bg-emerald-50' : 'border-ink-100 hover:border-brand-300'
                        }`}>
                          <input
                            type="radio"
                            name={`q-${qi}`}
                            checked={q.correctIndex === ci}
                            onChange={() => updateQuestion(qi, { correctIndex: ci })}
                          />
                          <input
                            value={c}
                            onChange={(e) => updateChoice(qi, ci, e.target.value)}
                            placeholder={`الخيار ${ci + 1}`}
                            className="bg-transparent outline-none flex-1 text-sm"
                          />
                        </label>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
              <Button type="submit">{editing ? 'حفظ التغييرات' : 'نشر الامتحان'}</Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="تفاصيل المحاولات" size="lg">
        {viewing && <ViewAttempts exam={viewing} />}
      </Modal>
    </div>
  )
}

function ViewAttempts({ exam }) {
  const [attempts, setAttempts] = useState([])
  useEffect(() => {
    examService.listAttemptsForExam(exam.id).then((list) => {
      setAttempts(list.filter((a) => a.status === 'submitted').map((a) => ({
        ...a,
        student: db.find('users', a.studentId)
      })))
    })
  }, [exam.id])

  if (attempts.length === 0) {
    return <div className="text-center py-8 text-ink-500"><FileText className="mx-auto mb-2" /> لا توجد محاولات مسلّمة</div>
  }

  return (
    <Table
      columns={[
        { key: 'student', title: 'الطالب', render: (r) => r.student?.name || '-' },
        { key: 'score', title: 'الدرجة', render: (r) => `${r.score}/${r.totalScore}` },
        { key: 'p', title: 'النسبة', render: (r) => <Badge tone={r.percentage >= 80 ? 'success' : r.percentage >= 50 ? 'warning' : 'danger'}>{r.percentage}%</Badge> },
        { key: 'd', title: 'تاريخ التسليم', render: (r) => formatDate(r.submittedAt) }
      ]}
      data={attempts}
    />
  )
}
