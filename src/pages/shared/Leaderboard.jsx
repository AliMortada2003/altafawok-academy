import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { leaderboardService } from '../../services/leaderboardService.js'
import { db } from '../../db/database.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Select } from '../../components/ui/Input.jsx'
import { Badge } from '../../components/ui/Badge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { Trophy, Medal } from 'lucide-react'
import { EmptyState } from '../../components/ui/EmptyState.jsx'

export default function Leaderboard() {
  const { user } = useAuth()
  const [rows, setRows] = useState([])
  const [subjectId, setSubjectId] = useState('')
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setSubjects([{ value: '', label: 'كل المواد' }, ...db.all('subjects').map((s) => ({ value: s.id, label: s.name }))])
  }, [])

  useEffect(() => {
    setLoading(true)
    leaderboardService.compute({ subjectId: subjectId || undefined }).then((r) => {
      setRows(r)
      setLoading(false)
    })
  }, [subjectId])

  const top3 = rows.slice(0, 3)
  const rest = rows.slice(3)
  const myRank = rows.find((r) => r.student.id === user?.id)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-ink-900">ترتيب المتصدرين</h2>
          <p className="text-sm text-ink-500">ترتيب ديناميكي من الدرجات والحضور والمشاركة</p>
        </div>
        <Select options={subjects} value={subjectId} onChange={(e) => setSubjectId(e.target.value)} />
      </div>

      {myRank && (
        <div className="card p-5 bg-gradient-to-l from-brand-600 to-brand-500 text-white">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-2xl p-3"><Trophy size={22} /></div>
              <div>
                <p className="text-sm text-white/80">ترتيبك الحالي</p>
                <p className="text-2xl font-extrabold">#{myRank.rank}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div><p className="text-xs text-white/70">النقاط</p><p className="font-extrabold text-lg">{myRank.points}</p></div>
              <div><p className="text-xs text-white/70">الامتحانات</p><p className="font-extrabold text-lg">{myRank.avgExam}%</p></div>
              <div><p className="text-xs text-white/70">الحضور</p><p className="font-extrabold text-lg">{myRank.attendanceRate}%</p></div>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="skeleton h-48" />
      ) : rows.length === 0 ? (
        <EmptyState icon={Trophy} title="لا توجد بيانات كافية" description="تحتاج الأكاديمية إلى نتائج ومحاولات لحساب الترتيب" />
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-4">
            {top3.map((r, i) => {
              const medal = leaderboardService.medal(r.rank)
              return (
                <motion.div
                  key={r.student.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`card p-6 text-center relative overflow-hidden ${i === 0 ? 'md:order-2 md:scale-105' : i === 1 ? 'md:order-1' : 'md:order-3'}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${medal.color} opacity-20`} />
                  <div className="relative">
                    <div className={`mx-auto w-20 h-20 rounded-full bg-gradient-to-br ${medal.color} text-white flex items-center justify-center text-3xl shadow-soft`}>
                      {medal.icon}
                    </div>
                    <p className="text-xs text-ink-500 mt-3">المركز {r.rank}</p>
                    <p className="text-lg font-extrabold mt-1">{r.student.name}</p>
                    <p className="text-sm text-ink-500">{r.student.grade || '-'}</p>
                    <div className="flex justify-center gap-4 mt-4 text-sm">
                      <div><p className="text-xs text-ink-500">نقاط</p><p className="font-extrabold">{r.points}</p></div>
                      <div><p className="text-xs text-ink-500">اختبارات</p><p className="font-extrabold">{r.avgExam}%</p></div>
                      <div><p className="text-xs text-ink-500">حضور</p><p className="font-extrabold">{r.attendanceRate}%</p></div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {rest.length > 0 && (
            <Card className="!p-0">
              <div className="p-5 border-b border-ink-100"><h3 className="font-bold">باقي الترتيب</h3></div>
              <div>
                {rest.map((r, i) => (
                  <motion.div
                    key={r.student.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className={`flex items-center gap-4 p-4 border-t border-ink-100 hover:bg-ink-50 transition ${r.student.id === user?.id ? 'bg-brand-50/60' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-ink-100 text-ink-700 font-bold flex items-center justify-center">{r.rank}</div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white font-bold flex items-center justify-center">
                      {r.student.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold truncate">{r.student.name}</p>
                      <p className="text-xs text-ink-500">{r.student.grade || '-'}</p>
                    </div>
                    <div className="hidden md:flex gap-4 text-sm">
                      <span className="chip bg-brand-50 text-brand-700">{r.avgExam}% اختبارات</span>
                      <span className="chip bg-emerald-50 text-emerald-700">{r.attendanceRate}% حضور</span>
                    </div>
                    <div className="font-extrabold text-lg text-brand-600 min-w-[60px] text-center">{r.points}</div>
                  </motion.div>
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
