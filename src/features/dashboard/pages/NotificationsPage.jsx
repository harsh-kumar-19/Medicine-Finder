import { useState } from 'react'
import { Bell, CheckCheck, Info, CheckCircle2 } from 'lucide-react'

const initialNotifications = [
  {
    id: 1,
    title: 'Medicine availability update',
    message: 'Paracetamol 500mg is available at 4 nearby pharmacies.',
    date: '18 Dec 2026',
    read: false,
  },
  {
    id: 2,
    title: 'Search completed',
    message: 'Your search for Vitamin C 500mg has been completed.',
    date: '14 Dec 2026',
    read: false,
  },
  {
    id: 3,
    title: 'Welcome to Medicine Finder',
    message: 'You can now search medicines and explore pharmacies.',
    date: '12 Dec 2026',
    read: true,
  },
]

function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications)

  const markAllRead = () => {
    setNotifications((current) =>
      current.map((item) => ({ ...item, read: true }))
    )
  }

  const unreadCount = notifications.filter((item) => !item.read).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
          <p className="mt-1 text-sm text-slate-500">
            You have {unreadCount} unread notifications.
          </p>
        </div>

        <button
          onClick={markAllRead}
          disabled={unreadCount === 0}
          className="flex items-center gap-2 self-start rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={16} />
          Mark all as read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`flex gap-4 rounded-2xl border p-5 ${
              notification.read
                ? 'border-slate-200 bg-white'
                : 'border-teal-100 bg-teal-50/50'
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-teal-700">
              {notification.read ? <Info size={20} /> : <Bell size={20} />}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-slate-900">
                  {notification.title}
                </h3>
                {!notification.read && (
                  <span className="h-2 w-2 rounded-full bg-teal-600" />
                )}
              </div>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                {notification.message}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {notification.date}
              </p>
            </div>

            {!notification.read && (
              <CheckCircle2 size={18} className="shrink-0 text-teal-600" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotificationsPage