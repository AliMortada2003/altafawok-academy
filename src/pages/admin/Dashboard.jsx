import { useEffect, useState } from 'react'
import { dashboardService } from '../../services/dashboardService.js'
import { StatCard } from '../../components/ui/StatCard.jsx'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { SkeletonCard } from '../../components/ui/Skeleton.jsx'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts'
import * as Icons from 'lucide-react'
import { ArrowLeft, Activity } from 'lucide-react'
import { db } from '../../db/database.js'
import { relativeTime } from '../../utils/date.js'

const COLORS = ['#2f6fff', '#f97316', '#10b981', '#f43f5e', '#8b5cf6', '#06b6d4', '#eab308']

export default function AdminDashboard() {
  const [data, setData] = useState(null)

  useEffect(() => { dashboardService.adminMetrics().then(setData) }, [])

  if (!data) return <div className="grid md:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</div>

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="إجمالي الطلاب" value={data.totals.students} icon="GraduationCap" tone="brand" />
        <StatCard title="المدرسون" value={data.totals.teachers} icon="UserCog" tone="accent" />
        <StatCard title="المواد" value={data.totals.subjects} icon="Library" tone="emerald" />
        <StatCard title="الامتحانات" value={data.totals.exams} icon="FileText" tone="violet" />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="المحاولات المسلّمة" value={data.totals.attempts} icon="CheckCircle2" tone="brand" />
        <StatCard title="متوسط النتائج" value={data.avgScore} suffix="%" icon="Trophy" tone="accent" />
        <StatCard title="معدل الحضور" value={data.attendance.rate} suffix="%" icon="CalendarCheck" tone="emerald" />
        <StatCard title="طلبات مدرسين" value={data.totals.pendingTeachers} icon="UserPlus" tone="dark" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader title="نمو الأكاديمية" subtitle="آخر 6 أشهر" />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef1f7" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Legend />
                <Line name="طلاب جدد" type="monotone" dataKey="students" stroke="#2f6fff" strokeWidth={3} dot={{ r: 4 }} />
                <Line name="امتحانات" type="monotone" dataKey="exams" stroke="#f97316" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHeader title="توزيع الطلاب على المواد" />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.subjectDist} dataKey="value" nameKey="name" outerRadius={90} innerRadius={40} paddingAngle={2}>
                  {data.subjectDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2 !p-0">
          <div className="p-5 border-b border-ink-100 flex items-center justify-between">
            <h3 className="font-bold">آخر الأنشطة</h3>
            <Activity size={18} className="text-ink-400" />
          </div>
          <div>
            {data.recentActivity.map((log) => {
              const user = db.find('users', log.userId)
              return (
                <div key={log.id} className="flex items-center gap-3 p-4 border-t border-ink-100">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white font-bold flex items-center justify-center">
                    {user?.name?.charAt(0) || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm"><span className="font-bold">{user?.name || 'غير معروف'}</span> — {log.action}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{relativeTime(log.createdAt)}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
        <Card>
          <CardHeader
            title="روابط سريعة"
            action={<Link to="/admin/teachers" className="text-xs font-bold text-brand-600 flex items-center gap-1">طلبات <ArrowLeft size={12} /></Link>}
          />
          <div className="space-y-2">
            {[
              { to: '/admin/students', title: 'إدارة الطلاب', sub: `${data.totals.students} طالب`, icon: 'GraduationCap', tone: 'from-brand-500 to-brand-400' },
              { to: '/admin/teachers', title: 'إدارة المدرسين', sub: `${data.totals.pendingTeachers} طلب معلّق`, icon: 'UserCog', tone: 'from-accent-500 to-accent-400' },
              { to: '/admin/exams', title: 'الامتحانات', sub: `${data.totals.exams} امتحان`, icon: 'FileText', tone: 'from-emerald-500 to-emerald-400' },
              { to: '/admin/attendance', title: 'تحليلات الحضور', sub: `${data.attendance.rate}% معدل`, icon: 'BarChart3', tone: 'from-violet-500 to-fuchsia-500' }
            ].map((l) => {
              const Icon = Icons[l.icon] || Icons.Circle
              return (
                <Link key={l.to} to={l.to} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-ink-50 transition">
                  <div className={`bg-gradient-to-br ${l.tone} text-white rounded-xl p-2.5`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">{l.title}</p>
                    <p className="text-xs text-ink-500">{l.sub}</p>
                  </div>
                  <ArrowLeft size={16} className="text-ink-400" />
                </Link>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}
