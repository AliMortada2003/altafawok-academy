import { db } from '../db/database.js'
import { userRepo, activityRepo } from '../repositories/index.js'
import { notificationService } from './notificationService.js'
import { TEACHER_STATUS, ROLES } from '../utils/constants.js'
import { delay } from '../utils/id.js'

export const teacherApprovalService = {
  async listPending() {
    await delay(80)
    return db.all('users').filter(
      (u) => u.role === ROLES.TEACHER && u.status === TEACHER_STATUS.PENDING
    )
  },

  async approve(userId, adminId) {
    await delay(100)
    const updated = await userRepo.update(userId, { status: TEACHER_STATUS.APPROVED })
    activityRepo.create({ userId: adminId, action: `اعتماد مدرس: ${updated.name}` })
    notificationService.sendToUser(userId, {
      title: 'تم اعتماد حسابك',
      body: 'يمكنك الآن تسجيل الدخول واستخدام منصة الأكاديمية.',
      type: 'success'
    })
    return updated
  },

  async reject(userId, adminId) {
    await delay(100)
    const updated = await userRepo.update(userId, { status: TEACHER_STATUS.REJECTED })
    activityRepo.create({ userId: adminId, action: `رفض طلب مدرس: ${updated.name}` })
    notificationService.sendToUser(userId, {
      title: 'تم رفض طلب الانضمام',
      body: 'تم رفض طلبك. يمكنك التواصل مع الإدارة للمزيد من التفاصيل.',
      type: 'warning'
    })
    return updated
  }
}
