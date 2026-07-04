import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { dashboardService } from '../../services/dashboardService.js'
import { StatCard } from '../../components/ui/StatCard.jsx'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { SkeletonCard } from '../../components/ui/Skeleton.jsx'
import { SubjectIcon } from '../../components/ui/SubjectIcon.jsx'
import { db } from '../../db/database.js'
import { formatDate } from '../../utils/date.js'
import { EmptyState } from '../../components/ui/EmptyState.jsx'

export default function TeacherDashboard() {
  const { user } = useAuth()
  const [data, setData] = useState(null)

  useEffect(() => {
    dashboardService.teacherMetrics(user.id).then(setData)
  }, [user.id])

  if (!data) {
    return <div className="grid md:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</div>
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="الامتحانات" value={data.totalExams} icon="FileText" tone="brand" />
        <StatCard title="المحاولات" value={data.totalAttempts} icon="CheckCircle2" tone="accent" />
        <StatCard title="الطلاب" value={data.totalStudents} icon="Users" tone="emerald" />
        <StatCard title="متوسط النتائج" value={data.avgScore} suffix="%" icon="Trophy" tone="violet" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader title="متوسط النتائج حسب المادة" />
          {data.scoreBySubject.length === 0 ? (
            <EmptyState title="لا توجد بيانات" />
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.scoreBySubject}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef1f7" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: 12 }} />
                  <Bar dataKey="avg" fill="#2f6fff" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="ملخص الحضور" />
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'حاضر', value: data.attendance.present },
                    { name: 'متأخر', value: data.attendance.late },
                    { name: 'غائب', value: data.attendance.absent }
                  ]}
                  innerRadius={48} outerRadius={70} dataKey="value" paddingAngle={4}
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#f97316" />
                  <Cell fill="#f43f5e" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-sm mt-2">معدل الحضور: <span className="font-extrabold text-emerald-600">{data.attendance.rate}%</span></p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Card>
          <CardHeader title="موادي" />
          <div className="grid gap-3">
            {data.subjects.map((s) => (
              <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-ink-50">
                <SubjectIcon subject={s} />
                <div className="flex-1">
                  <p className="font-bold">{s.name}</p>
                  <p className="text-xs text-ink-500">{s.code}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="آخر المحاولات" />
          {data.recentAttempts.length === 0 ? (
            <EmptyState title="لا توجد محاولات" />
          ) : (
            <div className="space-y-2">
              {data.recentAttempts.map((a) => {
                const student = db.find('users', a.studentId)
                const exam = db.find('exams', a.examId)
                return (
                  <div key={a.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-ink-50">
                    <div>
                      <p className="text-sm font-bold">{student?.name}</p>
                      <p className="text-xs text-ink-500">{exam?.title}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-extrabold text-brand-600">{a.percentage}%</p>
                      <p className="text-[10px] text-ink-400">{formatDate(a.submittedAt)}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
