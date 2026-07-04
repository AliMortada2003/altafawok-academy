import { db } from '../db/database.js'
import { delay } from '../utils/id.js'
import { ROLES, ATTENDANCE_STATUS, TEACHER_STATUS } from '../utils/constants.js'
import { attendanceService } from './attendanceService.js'

export const dashboardService = {
  async adminMetrics() {
    await delay(100)
    const users = db.all('users')
    const students = users.filter((u) => u.role === ROLES.STUDENT)
    const teachers = users.filter((u) => u.role === ROLES.TEACHER)
    const subjects = db.all('subjects')
    const exams = db.all('exams')
    const attempts = db.all('attempts').filter((a) => a.status === 'submitted')
    const attendance = db.all('attendance')
    const pendingTeachers = teachers.filter((t) => t.status === TEACHER_STATUS.PENDING)

    const avgScore = attempts.length
      ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length)
      : 0

    const attendanceStats = attendanceService.stats(attendance)

    // growth by month for last 6 months
    const now = new Date()
    const months = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const label = d.toLocaleDateString('ar-EG', { month: 'short' })
      const newStudents = students.filter((s) => {
        const c = new Date(s.createdAt)
        return c.getFullYear() === d.getFullYear() && c.getMonth() === d.getMonth()
      }).length
      const newExams = exams.filter((e) => {
        const c = new Date(e.createdAt)
        return c.getFullYear() === d.getFullYear() && c.getMonth() === d.getMonth()
      }).length
      months.push({ month: label, students: newStudents, exams: newExams })
    }

    // subject distribution
    const subjectDist = subjects.map((s) => ({
      name: s.name,
      value: students.filter((st) => st.subjectIds?.includes(s.id)).length
    }))

    return {
      totals: {
        users: users.length,
        students: students.length,
        teachers: teachers.filter((t) => t.status === TEACHER_STATUS.APPROVED).length,
        subjects: subjects.length,
        exams: exams.length,
        attempts: attempts.length,
        pendingTeachers: pendingTeachers.length
      },
      avgScore,
      attendance: attendanceStats,
      trend: months,
      subjectDist,
      recentActivity: db.all('activityLogs')
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 8)
    }
  },

  async studentMetrics(studentId) {
    await delay(100)
    const student = db.find('users', studentId)
    if (!student) return null
    const subjects = db.all('subjects').filter((s) => student.subjectIds?.includes(s.id))
    const attempts = db.all('attempts').filter(
      (a) => a.studentId === studentId && a.status === 'submitted'
    )
    const attendance = db.all('attendance').filter((a) => a.studentId === studentId)
    const availableExams = db.all('exams').filter(
      (e) => e.published && student.subjectIds?.includes(e.subjectId)
    )
    const pending = availableExams.filter(
      (e) => !attempts.find((a) => a.examId === e.id)
    )
    const avgScore = attempts.length
      ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length)
      : 0
    const attStats = attendanceService.stats(attendance)

    // progress per subject
    const subjectProgress = subjects.map((s) => {
      const sA = attempts.filter((a) => a.subjectId === s.id)
      const avg = sA.length
        ? Math.round(sA.reduce((acc, a) => acc + a.percentage, 0) / sA.length)
        : 0
      return { name: s.name, value: avg }
    })

    // recent scores chart
    const scoreTrend = attempts
      .slice()
      .sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt))
      .slice(-6)
      .map((a, i) => ({ label: `#${i + 1}`, score: a.percentage }))

    return {
      subjects,
      avgScore,
      totalExams: attempts.length,
      pendingExams: pending.length,
      attendance: attStats,
      subjectProgress,
      scoreTrend,
      upcomingExams: pending.slice(0, 5)
    }
  },

  async teacherMetrics(teacherId) {
    await delay(100)
    const teacher = db.find('users', teacherId)
    if (!teacher) return null
    const subjects = db.all('subjects').filter((s) => teacher.subjectIds?.includes(s.id))
    const exams = db.all('exams').filter((e) => e.teacherId === teacherId)
    const attempts = db.all('attempts').filter((a) =>
      exams.some((e) => e.id === a.examId) && a.status === 'submitted'
    )
    const avgScore = attempts.length
      ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length)
      : 0
    const attendance = db.all('attendance').filter((a) => a.teacherId === teacherId)
    const attStats = attendanceService.stats(attendance)

    // students taught (enrolled in teacher's subjects)
    const students = db.all('users').filter(
      (u) =>
        u.role === ROLES.STUDENT &&
        u.subjectIds?.some((sid) => teacher.subjectIds?.includes(sid))
    )

    const scoreBySubject = subjects.map((s) => {
      const sA = attempts.filter((a) => a.subjectId === s.id)
      const avg = sA.length
        ? Math.round(sA.reduce((acc, a) => acc + a.percentage, 0) / sA.length)
        : 0
      return { name: s.name, avg, count: sA.length }
    })

    return {
      subjects,
      totalExams: exams.length,
      totalAttempts: attempts.length,
      totalStudents: students.length,
      avgScore,
      attendance: attStats,
      scoreBySubject,
      recentAttempts: attempts.slice(-5).reverse()
    }
  }
}
