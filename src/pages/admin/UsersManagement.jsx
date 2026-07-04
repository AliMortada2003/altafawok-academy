import { useEffect, useState } from 'react'
import { userRepo } from '../../repositories/index.js'
import { Card, CardHeader } from '../../components/ui/Card.jsx'
import { Table } from '../../components/ui/Table.jsx'
import { Badge } from '../../components/ui/Badge.jsx'
import { Input, Select } from '../../components/ui/Input.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Modal } from '../../components/ui/Modal.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { ROLE_LABELS, TEACHER_STATUS_LABEL } from '../../utils/constants.js'
import { Search, Edit2, Trash2, Eye } from 'lucide-react'
import { formatDate } from '../../utils/date.js'

export default function UsersManagement() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('all')
  const [viewing, setViewing] = useState(null)

  const load = async () => setRows(await userRepo.list())
  useEffect(() => { load() }, [])

  const filtered = rows.filter((u) => {
    if (role !== 'all' && u.role !== role) return false
    if (search && !(u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))) return false
    return true
  })

  const remove = async (id) => {
    if (!confirm('حذف المستخدم؟')) return
    await userRepo.remove(id)
    toast.success('تم الحذف')
    load()
  }

  return (
    <div className="space-y-5">
      <Card className="!p-0">
        <div className="p-5 border-b border-ink-100">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <CardHeader title="قائمة المستخدمين" subtitle={`${filtered.length} مستخدم`} />
            <div className="flex gap-2 flex-wrap">
              <div className="relative">
                <Search className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-400" size={16} />
                <input className="input !py-2 !pr-9 w-64" placeholder="ابحث..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <select className="input !py-2 w-40" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="all">كل الأدوار</option>
                <option value="student">طالب</option>
                <option value="teacher">مدرس</option>
                <option value="admin">أدمن</option>
              </select>
            </div>
          </div>
        </div>
        <Table
          columns={[
            {
              key: 'name', title: 'الاسم', render: (r) => (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-white flex items-center justify-center font-bold text-xs">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{r.name}</p>
                    <p className="text-xs text-ink-400">{r.email}</p>
                  </div>
                </div>
              )
            },
            { key: 'role', title: 'الدور', render: (r) => <Badge tone={r.role === 'admin' ? 'brand' : r.role === 'teacher' ? 'warning' : 'success'}>{ROLE_LABELS[r.role]}</Badge> },
            { key: 'status', title: 'الحالة', render: (r) => <Badge tone={r.status === 'approved' || r.status === 'active' ? 'success' : r.status === 'pending' ? 'warning' : 'danger'}>{TEACHER_STATUS_LABEL[r.status] || r.status}</Badge> },
            { key: 'createdAt', title: 'منذ', render: (r) => formatDate(r.createdAt) },
            {
              key: 'a', title: 'الإجراءات', render: (r) => (
                <div className="flex gap-1">
                  <button onClick={() => setViewing(r)} className="p-2 rounded-lg hover:bg-ink-100"><Eye size={16} /></button>
                  <button onClick={() => remove(r.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={16} /></button>
                </div>
              )
            }
          ]}
          data={filtered}
        />
      </Card>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="تفاصيل المستخدم">
        {viewing && (
          <div className="space-y-2 text-sm">
            {Object.entries({
              'الاسم': viewing.name,
              'البريد': viewing.email,
              'الدور': ROLE_LABELS[viewing.role],
              'الحالة': TEACHER_STATUS_LABEL[viewing.status] || viewing.status,
              'الهاتف': viewing.phone || '-',
              'المدينة': viewing.city || '-',
              'تاريخ التسجيل': formatDate(viewing.createdAt)
            }).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-ink-100 py-2">
                <span className="text-ink-500">{k}</span>
                <span className="font-bold">{v}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  )
}
