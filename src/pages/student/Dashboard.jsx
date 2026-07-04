import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line, AreaChart, Area
} from 'recharts'
import { useAuth } from '../../context/AuthContext.jsx'
import { dashboardService } from '../../services/dashboardService.js'
import { StatCard } from '../../components/ui/StatCard.jsx'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { SkeletonCard } from '../../components/ui/Skeleton.jsx'
import { ProgressBar } from '../../components/ui/ProgressBar.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { SubjectIcon } from '../../components/ui/SubjectIcon.jsx'
import { Link } from 'react-router-dom'
import { ArrowLeft, FileText, Calendar } from 'lucide-react'
import { formatDate } from '../../utils/date.js'

const COLORS = ['#2f6fff', '#f97316', '#10b981', '#f43f5e', '#8b5cf6', '#06b6d4', '#eab308']

export default function StudentDashboard() {
  const { user } = useAuth()
  const [data, setData] = useState(null)

  useEffect(() => {
    dashboardService.studentMetrics(user.id).then(setData)
  }, [user.id])

  if (!data) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="موادي الدراسية" value={data.subjects.length} icon="BookMarked" tone="brand" />
        <StatCard title="متوسط درجاتي" value={data.avgScore} suffix="%" icon="Trophy" tone="accent" />
        <StatCard title="امتحانات مكتملة" value={data.totalExams} icon="CheckCircle2" tone="emerald" />
        <StatCard title="معدل الحضور" value={data.attendance.rate} suffix="%" icon="CalendarCheck" tone="violet" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader title="تطور درجاتي" subtitle="آخر الامتحانات المسلّمة" />
          {data.scoreTrend.length === 0 ? (
            <EmptyState title="لا توجد درجات بعد" description="ابدأ أول امتحان لك لرؤية البيانات" />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.scoreTrend}>
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2f6fff" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#2f6fff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef1f7" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: 12 }} />
                  <Area type="monotone" dataKey="score" stroke="#2f6fff" fill="url(#g)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="الحضور" subtitle={`من أصل ${data.attendance.total} جلسة`} />
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'حاضر', value: data.attendance.present },
                    { name: 'متأخر', value: data.attendance.late },
                    { name: 'غائب', value: data.attendance.absent }
                  ]}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#f97316" />
                  <Cell fill="#f43f5e" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            <div className="flex justify-between text-sm"><span className="text-emerald-600 font-bold">حاضر</span><span>{data.attendance.present}</span></div>
            <div className="flex justify-between text-sm"><span className="text-accent-600 font-bold">متأخر</span><span>{data.attendance.late}</span></div>
            <div className="flex justify-between text-sm"><span className="text-red-500 font-bold">غائب</span><span>{data.attendance.absent}</span></div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader title="تقدمي في كل مادة" />
          {data.subjectProgress.length === 0 ? (
            <EmptyState title="لا توجد بيانات" />
          ) : (
            <div className="space-y-4">
              {data.subjectProgress.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex justify-between text-sm font-semibold mb-1">
                    <span>{s.name}</span>
                    <span className="text-brand-600">{s.value}%</span>
                  </div>
                  <ProgressBar value={s.value} showLabel={false} />
                </motion.div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader
            title="امتحانات قادمة"
            action={<Link to="/student/exams" className="text-sm font-bold text-brand-600 hover:underline flex items-center gap-1">الكل <ArrowLeft size={14} /></Link>}
          />
          {data.upcomingExams.length === 0 ? (
            <EmptyState icon={FileText} title="لا توجد امتحانات قادمة" description="تم إكمال كل الامتحانات المتاحة" />
          ) : (
            <div className="space-y-2">
              {data.upcomingExams.map((e) => (
                <div key={e.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-ink-50 transition">
                  <div className="flex items-center gap-3">
                    <div className="bg-brand-100 text-brand-600 rounded-xl p-2.5"><FileText size={18} /></div>
                    <div>
                      <p className="font-bold text-ink-800 text-sm">{e.title}</p>
                      <p className="text-xs text-ink-500 flex items-center gap-1 mt-0.5">
                        <Calendar size={12} /> متاح حتى {formatDate(e.availableTo)}
                      </p>
                    </div>
                  </div>
                  <Link to={`/student/exams/${e.id}`} className="btn-outline !py-1.5 !text-xs">ابدأ</Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader title="موادي" />
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {data.subjects.map((s) => (
            <Link key={s.id} to={`/student/subjects/${s.id}`} className="card p-4 hover:-translate-y-1 transition block">
              <div className="flex items-center gap-3">
                <SubjectIcon subject={s} />
                <div>
                  <p className="font-bold text-ink-900">{s.name}</p>
                  <p className="text-xs text-ink-500">{s.code}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  )
}
