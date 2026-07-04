import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { db } from '../../db/database.js'
import { SubjectIcon } from '../../components/ui/SubjectIcon.jsx'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { BookOpen, FileText, Megaphone, Clock, ArrowLeft } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { formatDate, relativeTime } from '../../utils/date.js'

export default function SubjectDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const [state, setState] = useState(null)

  useEffect(() => {
    const subject = db.find('subjects', id)
    const lessons = db.all('lessons').filter((l) => l.subjectId === id).sort((a, b) => a.order - b.order)
    const exams = db.all('exams').filter((e) => e.subjectId === id && e.published)
    const attempts = db.all('attempts').filter((a) => a.studentId === user.id && a.subjectId === id)
    const announcements = db.all('announcements').filter((a) => a.subjectId === id)
    const teachers = db.all('users').filter((u) =>
      u.role === 'teacher' && u.subjectIds?.includes(id)
    )
    setState({ subject, lessons, exams, attempts, announcements, teachers })
  }, [id, user.id])

  if (!state) return <div className="skeleton h-96" />
  const { subject, lessons, exams, attempts, announcements, teachers } = state
  if (!subject) return <EmptyState title="المادة غير موجودة" />

  return (
    <div className="space-y-6">
      <div className={`card !p-8 relative overflow-hidden`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-10`} />
        <div className="relative flex items-center gap-5">
          <SubjectIcon subject={subject} size={32} className="!p-4" />
          <div>
            <h1 className="text-3xl font-extrabold text-ink-900">{subject.name}</h1>
            <p className="text-ink-500 mt-1">{subject.description}</p>
            <div className="flex gap-4 mt-3 text-sm">
              <span className="chip bg-brand-50 text-brand-700">{lessons.length} دروس</span>
              <span className="chip bg-accent-50 text-accent-700">{exams.length} امتحانات</span>
              <span className="chip bg-emerald-50 text-emerald-700">{teachers.length} مدرسين</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader title="الدروس" subtitle={`${lessons.length} درس متاح`} />
          {lessons.length === 0 ? (
            <EmptyState icon={BookOpen} title="لا توجد دروس" />
          ) : (
            <div className="space-y-2">
              {lessons.map((l, i) => (
                <div key={l.id} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-ink-50 transition">
                  <div className="bg-gradient-to-br from-brand-500 to-brand-400 text-white rounded-2xl w-11 h-11 flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-ink-900">{l.title}</p>
                    <p className="text-sm text-ink-500 truncate">{l.summary}</p>
                  </div>
                  <span className="chip bg-ink-100 text-ink-600"><Clock size={12} /> {l.duration} د</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader title="الاختبارات" />
            {exams.length === 0 ? (
              <EmptyState icon={FileText} title="لا توجد اختبارات" />
            ) : (
              <div className="space-y-2">
                {exams.map((e) => {
                  const att = attempts.find((a) => a.examId === e.id)
                  return (
                    <div key={e.id} className="card p-4">
                      <p className="font-bold text-sm">{e.title}</p>
                      <p className="text-xs text-ink-500 mt-1">{e.duration} دقيقة · {e.totalScore} درجة</p>
                      {att ? (
                        <p className="mt-2 chip bg-emerald-100 text-emerald-700">مكتمل: {att.percentage}%</p>
                      ) : (
                        <Link to={`/student/exams/${e.id}`} className="btn-primary w-full mt-3 !py-2 !text-xs justify-center">
                          بدء الامتحان <ArrowLeft size={14} />
                        </Link>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </Card>

          <Card>
            <CardHeader title="الإعلانات" />
            {announcements.length === 0 ? (
              <EmptyState icon={Megaphone} title="لا توجد إعلانات" />
            ) : (
              <div className="space-y-3">
                {announcements.map((a) => (
                  <div key={a.id} className="p-3 rounded-xl bg-ink-50">
                    <p className="font-bold text-sm">{a.title}</p>
                    <p className="text-xs text-ink-500 mt-1">{a.body}</p>
                    <p className="text-[10px] text-ink-400 mt-2">{relativeTime(a.createdAt)}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
