import { Bell, Menu, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { notificationService } from '../../services/notificationService.js'
import { ROLES } from '../../utils/constants.js'

const notifPath = {
  [ROLES.STUDENT]: '/student/notifications',
  [ROLES.TEACHER]: '/teacher/announcements',
  [ROLES.ADMIN]: '/admin/notifications'
}

export const Topbar = ({ onToggleSidebar, title }) => {
  const { user } = useAuth()
  const [unread, setUnread] = useState(0)

  useEffect(() => {
    if (!user?.id) return

    let cancel = false

    const load = async () => {
      try {
        const count = await notificationService.unreadCount(user.id)
        if (!cancel) setUnread(count)
      } catch {
        if (!cancel) setUnread(0)
      }
    }

    load()

    const intervalId = setInterval(load, 3000)

    return () => {
      cancel = true
      clearInterval(intervalId)
    }
  }, [user?.id])

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-5">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 lg:hidden"
          aria-label="فتح القائمة"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-extrabold text-slate-950">
            {title}
          </h1>

          <p className="truncate text-xs font-semibold text-slate-500">
            أهلاً {user?.name || 'بك'} 👋
          </p>
        </div>

        <div className="flex-1" />

        <div className="relative hidden md:block">
          <Search
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={16}
          />

          <input
            type="text"
            placeholder="ابحث..."
            className="w-64 rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-9 text-sm font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100"
          />
        </div>

        <Link
          to={notifPath[user?.role] || '/'}
          className="relative rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-cyan-700"
          aria-label="الإشعارات"
        >
          <Bell size={20} />

          {unread > 0 && (
            <span className="absolute -left-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
              {unread}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}