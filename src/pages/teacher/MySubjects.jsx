import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { db } from '../../db/database.js'
import { SubjectIcon } from '../../components/ui/SubjectIcon.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { BookOpen, FileText, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function TeacherSubjects() {
  const { user } = useAuth()
  const [subjects, setSubjects] = useState([])

  useEffect(() => {
    const subs = db.all('subjects').filter((s) => user.subjectIds?.includes(s.id))
    setSubjects(subs.map((s) => ({
      ...s,
      lessons: db.all('lessons').filter((l) => l.subjectId === s.id && l.teacherId === user.id).length,
      exams: db.all('exams').filter((e) => e.subjectId === s.id && e.teacherId === user.id).length,
      students: db.all('users').filter((u) => u.role === 'student' && u.subjectIds?.includes(s.id)).length
    })))
  }, [user.id, user.subjectIds])

  if (!subjects.length) return <EmptyState title="لا توجد مواد معينة لك" />

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {subjects.map((s, i) => (
        <motion.div key={s.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
          <Card hover className="!p-0 overflow-hidden">
            <div className={`bg-gradient-to-br ${s.color} p-6 text-white`}>
              <SubjectIcon subject={s} className="!bg-white/20" />
              <h3 className="text-xl font-extrabold mt-3">{s.name}</h3>
              <p className="text-white/80 text-sm">{s.code}</p>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="bg-ink-50 rounded-xl p-3">
                  <BookOpen className="mx-auto text-brand-500 mb-1" size={16} />
                  <p className="text-xs text-ink-500">دروس</p>
                  <p className="font-bold">{s.lessons}</p>
                </div>
                <div className="bg-ink-50 rounded-xl p-3">
                  <FileText className="mx-auto text-accent-500 mb-1" size={16} />
                  <p className="text-xs text-ink-500">امتحانات</p>
                  <p className="font-bold">{s.exams}</p>
                </div>
                <div className="bg-ink-50 rounded-xl p-3">
                  <Users className="mx-auto text-emerald-500 mb-1" size={16} />
                  <p className="text-xs text-ink-500">طلاب</p>
                  <p className="font-bold">{s.students}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <Link to="/teacher/lessons" className="btn-outline justify-center !text-xs">إدارة الدروس</Link>
                <Link to="/teacher/exams" className="btn-primary justify-center !text-xs">إدارة الامتحانات</Link>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
