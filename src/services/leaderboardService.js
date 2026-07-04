import { db } from '../db/database.js'
import { delay } from '../utils/id.js'
import { ROLES, ATTENDANCE_STATUS } from '../utils/constants.js'

export const leaderboardService = {
  async compute(filter = {}) {
    await delay(100)
    const settings = db.raw().settings || {}
    const weights = settings.leaderboardWeights || { exams: 0.6, attendance: 0.25, participation: 0.15 }
    const students = db.all('users').filter((u) => u.role === ROLES.STUDENT)
    const attempts = db.all('attempts')
    const attendance = db.all('attendance')

    const rows = students.map((s) => {
      const myAttempts = attempts.filter(
        (a) => a.studentId === s.id && a.status === 'submitted' &&
          (!filter.subjectId || a.subjectId === filter.subjectId)
      )
      const myAttendance = attendance.filter(
        (a) => a.studentId === s.id && (!filter.subjectId || a.subjectId === filter.subjectId)
      )

      const avgExam = myAttempts.length
        ? myAttempts.reduce((acc, a) => acc + a.percentage, 0) / myAttempts.length
        : 0
      const attTotal = myAttendance.length
      const attRate = attTotal
        ? (myAttendance.filter((a) => a.status === ATTENDANCE_STATUS.PRESENT).length +
            myAttendance.filter((a) => a.status === ATTENDANCE_STATUS.LATE).length * 0.5) /
            attTotal * 100
        : 0
      // participation proxy: number of completed exams scaled
      const participationScore = Math.min(100, myAttempts.length * 20)

      const total =
        avgExam * weights.exams + attRate * weights.attendance + participationScore * weights.participation

      return {
        student: s,
        examsCount: myAttempts.length,
        avgExam: Math.round(avgExam),
        attendanceRate: Math.round(attRate),
        participation: Math.round(participationScore),
        points: Math.round(total)
      }
    })

    const sorted = rows
      .filter((r) => r.points > 0)
      .sort((a, b) => b.points - a.points)
      .map((row, i) => ({ ...row, rank: i + 1 }))

    return sorted
  },

  medal(rank) {
    if (rank === 1) return { label: 'ذهبية', color: 'from-amber-400 to-yellow-500', icon: '🥇' }
    if (rank === 2) return { label: 'فضية', color: 'from-slate-300 to-slate-500', icon: '🥈' }
    if (rank === 3) return { label: 'برونزية', color: 'from-orange-400 to-amber-700', icon: '🥉' }
    return null
  }
}
