import { useEffect, useState } from 'react'
import { examService } from '../../services/examService.js'
import { db } from '../../db/database.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Table } from '../../components/ui/Table.jsx'
import { Badge } from '../../components/ui/Badge.jsx'
import { Modal } from '../../components/ui/Modal.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { StatCard } from '../../components/ui/StatCard.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Eye, Trash2, FileText } from 'lucide-react'
import { formatDate } from '../../utils/date.js'

export default function AdminExamsManagement() {
  const toast = useToast()
  const [exams, setExams] = useState([])
  const [viewing, setViewing] = useState(null)

  const load = async () => {
    const list = await examService.listAll()
    setExams(list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
  }
  useEffect(() => { load() }, [])

  const remove = async (id) => {
    if (!confirm('حذف الامتحان وكل محاولاته؟')) return
    await examService.removeExam(id)
    toast.success('تم الحذف')
    load()
  }

  const attempts = db.all('attempts').filter((a) => a.status === 'submitted')
  const avg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length) : 0

  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard title="الامتحانات" value={exams.length} icon="FileText" tone="brand" />
        <StatCard title="منشورة" value={exams.filter((e) => e.published).length} icon="CheckCircle2" tone="emerald" />
        <StatCard title="المحاولات" value={attempts.length} icon="Activity" tone="accent" />
        <StatCard title="متوسط النتائج" value={avg} suffix="%" icon="Trophy" tone="violet" />
      </div>

      <Card className="!p-0">
        <div className="p-5 border-b border-ink-100"><CardHeader title="جميع الامتحانات" /></div>
        <Table
          columns={[
            { key: 'title', title: 'العنوان', render: (r) => <span className="font-bold">{r.title}</span> },
            { key: 'subject', title: 'المادة', render: (r) => db.find('subjects', r.subjectId)?.name },
            { key: 'teacher', title: 'المدرس', render: (r) => db.find('users', r.teacherId)?.name },
            { key: 'q', title: 'الأسئلة', render: (r) => r.questionIds.length },
            { key: 'score', title: 'الدرجة', render: (r) => r.totalScore },
            { key: 'published', title: 'الحالة', render: (r) => r.published ? <Badge tone="success">منشور</Badge> : <Badge tone="warning">مسودة</Badge> },
            { key: 'date', title: 'التاريخ', render: (r) => formatDate(r.createdAt) },
            {
              key: 'a', title: 'الإجراءات', render: (r) => (
                <div className="flex gap-1">
                  <button onClick={() => setViewing(r)} className="p-2 rounded-lg hover:bg-ink-100"><Eye size={16} /></button>
                  <button onClick={() => remove(r.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={16} /></button>
                </div>
              )
            }
          ]}
          data={exams}
        />
      </Card>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="تفاصيل الامتحان والمحاولات" size="lg">
        {viewing && <ExamDetails exam={viewing} />}
      </Modal>
    </div>
  )
}

function ExamDetails({ exam }) {
  const [state, setState] = useState(null)
  useEffect(() => {
    examService.getWithQuestions(exam.id).then(async (full) => {
      const list = await examService.listAttemptsForExam(exam.id)
      setState({
        full,
        attempts: list.filter((a) => a.status === 'submitted').map((a) => ({
          ...a, student: db.find('users', a.studentId)
        }))
      })
    })
  }, [exam.id])
  if (!state) return <div className="skeleton h-48" />
  const { full, attempts } = state
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="card p-3 !shadow-none"><p className="text-xs text-ink-500">الأسئلة</p><p className="text-xl font-extrabold">{full.questions.length}</p></div>
        <div className="card p-3 !shadow-none"><p className="text-xs text-ink-500">الدرجة</p><p className="text-xl font-extrabold">{full.totalScore}</p></div>
        <div className="card p-3 !shadow-none"><p className="text-xs text-ink-500">المحاولات</p><p className="text-xl font-extrabold">{attempts.length}</p></div>
      </div>
      <div>
        <h4 className="font-bold mb-2">المحاولات</h4>
        {attempts.length === 0 ? (
          <div className="text-center py-6 text-ink-500"><FileText className="mx-auto mb-2" /> لا توجد محاولات</div>
        ) : (
          <Table
            columns={[
              { key: 'student', title: 'الطالب', render: (r) => r.student?.name || '-' },
              { key: 'score', title: 'الدرجة', render: (r) => `${r.score}/${r.totalScore}` },
              { key: 'p', title: 'النسبة', render: (r) => <Badge tone={r.percentage >= 80 ? 'success' : r.percentage >= 50 ? 'warning' : 'danger'}>{r.percentage}%</Badge> },
              { key: 'd', title: 'التاريخ', render: (r) => formatDate(r.submittedAt) }
            ]}
            data={attempts}
          />
        )}
      </div>
    </div>
  )
}
