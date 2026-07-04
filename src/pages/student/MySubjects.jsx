import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { db } from '../../db/database.js'
import { SubjectIcon } from '../../components/ui/SubjectIcon.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { ProgressBar } from '../../components/ui/ProgressBar.jsx'
import { BookOpen, FileText, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import { EmptyState } from '../../components/ui/EmptyState.jsx'

export default function MySubjects() {
  const { user } = useAuth()
  const [subjects, setSubjects] = useState([])

  useEffect(() => {
    const subs = db.all('subjects').filter((s) => user.subjectIds?.includes(s.id))
    const lessons = db.all('lessons')
    const exams = db.all('exams')
    const attempts = db.all('attempts').filter((a) => a.studentId === user.id)
    setSubjects(subs.map((s) => {
      const myAttempts = attempts.filter((a) => a.subjectId === s.id && a.status === 'submitted')
      const avg = myAttempts.length
        ? Math.round(myAttempts.reduce((acc, a) => acc + a.percentage, 0) / myAttempts.length)
        : 0
      return {
        ...s,
        lessonsCount: lessons.filter((l) => l.subjectId === s.id).length,
        examsCount: exams.filter((e) => e.subjectId === s.id).length,
        avg
      }
    }))
  }, [user.id, user.subjectIds])

  if (!subjects.length) {
    return <EmptyState title="لا توجد مواد" description="لم يتم تسجيلك في أي مادة بعد" />
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {subjects.map((s, i) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <Card hover className="!p-0 overflow-hidden">
            <div className={`bg-gradient-to-br ${s.color} p-6 text-white relative`}>
              <SubjectIcon subject={s} className="!bg-white/20" />
              <h3 className="text-xl font-extrabold mt-4">{s.name}</h3>
              <p className="text-white/80 text-sm mt-1">{s.code}</p>
            </div>
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-ink-50 rounded-xl p-3">
                  <p className="text-ink-500 text-xs">الدروس</p>
                  <p className="font-bold text-lg">{s.lessonsCount}</p>
                </div>
                <div className="bg-ink-50 rounded-xl p-3">
                  <p className="text-ink-500 text-xs">الاختبارات</p>
                  <p className="font-bold text-lg">{s.examsCount}</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-ink-500">متوسط درجاتي</span>
                  <span className="text-brand-600">{s.avg}%</span>
                </div>
                <ProgressBar value={s.avg} showLabel={false} />
              </div>
              <Link to={`/student/subjects/${s.id}`} className="btn-primary w-full justify-center">
                دخول المادة <ArrowLeft size={16} />
              </Link>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
