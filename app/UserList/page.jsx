
'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import {
    Search,
    Plus,
    Users,
    UserCheck,
    UserX,
    ShieldCheck,
    MoreHorizontal,
    Pencil,
    Trash2,
    Eye,
    Download,
    Upload,
    Filter,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    X,
    Check,
    CheckCircle2,
    AlertCircle,
    Mail,
    Phone,
    CalendarDays,
    MapPin,
    Shield,
    Crown,
    BriefcaseBusiness,
    CircleUserRound,
    LockKeyhole,
    Ban,
    RefreshCw,
    SlidersHorizontal,
    ArrowUpRight,
    ArrowDownRight,
    UserPlus,
    Activity,
    Clock3,
    Copy,
    Ellipsis,
    Sparkles,
    MoreVertical,
    CheckCheck,
    LayoutGrid,
    ListFilter,
    SearchX,
    ExternalLink
} from 'lucide-react'

const INITIAL_USERS = [
    {
        id: 1,
        name: 'Olivia Rhye',
        email: 'olivia@example.com',
        phone: '+1 202 555 0134',
        role: 'Admin',
        status: 'Active',
        location: 'New York, USA',
        company: 'NOVA Studio',
        joined: '2026-11-12',
        lastActive: 'Just now',
        initials: 'OR',
        color: '#8B75D7'
    },
    {
        id: 2,
        name: 'Phoenix Baker',
        email: 'phoenix@example.com',
        phone: '+1 202 555 0185',
        role: 'Editor',
        status: 'Active',
        location: 'London, UK',
        company: 'Creative Labs',
        joined: '2026-10-08',
        lastActive: '12 min ago',
        initials: 'PB',
        color: '#D6A66A'
    },
    {
        id: 3,
        name: 'Lana Steiner',
        email: 'lana@example.com',
        phone: '+1 202 555 0148',
        role: 'User',
        status: 'Active',
        location: 'Berlin, Germany',
        company: 'Freelancer',
        joined: '2026-09-22',
        lastActive: '1 hour ago',
        initials: 'LS',
        color: '#72A99A'
    },
    {
        id: 4,
        name: 'Demi Wilkinson',
        email: 'demi@example.com',
        phone: '+1 202 555 0192',
        role: 'User',
        status: 'Inactive',
        location: 'Toronto, Canada',
        company: 'Pixel House',
        joined: '2026-08-15',
        lastActive: '3 days ago',
        initials: 'DW',
        color: '#6E9FC7'
    },
    {
        id: 5,
        name: 'Candice Wu',
        email: 'candice@example.com',
        phone: '+1 202 555 0122',
        role: 'Editor',
        status: 'Active',
        location: 'Sydney, Australia',
        company: 'Digital Works',
        joined: '2026-07-30',
        lastActive: '5 min ago',
        initials: 'CW',
        color: '#C27C91'
    },
    {
        id: 6,
        name: 'Natali Craig',
        email: 'natali@example.com',
        phone: '+1 202 555 0167',
        role: 'User',
        status: 'Suspended',
        location: 'Paris, France',
        company: 'Independent',
        joined: '2026-06-18',
        lastActive: '2 weeks ago',
        initials: 'NC',
        color: '#9A8C79'
    },
    {
        id: 7,
        name: 'Drew Cano',
        email: 'drew@example.com',
        phone: '+1 202 555 0155',
        role: 'Admin',
        status: 'Active',
        location: 'Amsterdam, Netherlands',
        company: 'NOVA Studio',
        joined: '2026-05-09',
        lastActive: '30 min ago',
        initials: 'DC',
        color: '#7D91B5'
    },
    {
        id: 8,
        name: 'Orlando Diggs',
        email: 'orlando@example.com',
        phone: '+1 202 555 0176',
        role: 'User',
        status: 'Pending',
        location: 'Madrid, Spain',
        company: 'Studio One',
        joined: '2026-04-21',
        lastActive: 'Never',
        initials: 'OD',
        color: '#B18A58'
    },
    {
        id: 9,
        name: 'Andi Lane',
        email: 'andi@example.com',
        phone: '+1 202 555 0199',
        role: 'Editor',
        status: 'Active',
        location: 'Tokyo, Japan',
        company: 'Creative Labs',
        joined: '2026-03-11',
        lastActive: '2 hours ago',
        initials: 'AL',
        color: '#8B75D7'
    },
    {
        id: 10,
        name: 'Kate Morrison',
        email: 'kate@example.com',
        phone: '+1 202 555 0109',
        role: 'User',
        status: 'Inactive',
        location: 'Dubai, UAE',
        company: 'Freelancer',
        joined: '2026-02-04',
        lastActive: '1 week ago',
        initials: 'KM',
        color: '#72A99A'
    }
]

const EMPTY_FORM = {
    name: '',
    email: '',
    phone: '',
    role: 'User',
    status: 'Active',
    location: '',
    company: ''
}

const AVATAR_COLORS = [
    '#8B75D7',
    '#D6A66A',
    '#72A99A',
    '#6E9FC7',
    '#C27C91',
    '#9A8C79',
    '#7D91B5'
]

const getInitials = (name) => {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('')
}

const formatDate = (date) => {
    if (!date) return '—'

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    })
}

const statusStyles = {
    Active: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Inactive: 'bg-zinc-100 text-zinc-600 border-zinc-200',
    Suspended: 'bg-rose-50 text-rose-600 border-rose-100',
    Pending: 'bg-amber-50 text-amber-700 border-amber-100'
}

const roleStyles = {
    Admin: 'bg-violet-50 text-violet-700',
    Editor: 'bg-sky-50 text-sky-700',
    User: 'bg-zinc-100 text-zinc-600'
}

function Avatar({ user, size = 'normal' }) {
    const dimensions = size === 'large'
        ? 'h-16 w-16 text-lg'
        : size === 'small'
            ? 'h-8 w-8 text-[10px]'
            : 'h-10 w-10 text-xs'

    return (
        <div
            className={`flex shrink-0 items-center justify-center rounded-xl font-bold text-white shadow-sm ${dimensions}`}
            style={{
                background: `linear-gradient(145deg, ${user.color || '#8B75D7'}, ${user.color || '#8B75D7'}B0)`
            }}
        >
            {user.initials || getInitials(user.name)}
        </div>
    )
}

function StatusBadge({ status }) {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyles[status] || statusStyles.Inactive}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${
                status === 'Active'
                    ? 'bg-emerald-500'
                    : status === 'Pending'
                        ? 'bg-amber-500'
                        : status === 'Suspended'
                            ? 'bg-rose-500'
                            : 'bg-zinc-400'
            }`} />
            {status}
        </span>
    )
}

function RoleBadge({ role }) {
    const Icon = role === 'Admin'
        ? Crown
        : role === 'Editor'
            ? BriefcaseBusiness
            : CircleUserRound

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${roleStyles[role] || roleStyles.User}`}>
            <Icon size={12} />
            {role}
        </span>
    )
}

function Modal({ open, onClose, children, width = 'max-w-xl' }) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-zinc-950/40 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose()
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className={`my-auto w-full ${width} overflow-hidden rounded-[24px] border border-white/70 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.2)]`}
                    >
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

function FormField({ label, children, required }) {
    return (
        <label className="block">
            <span className="mb-2 block text-xs font-semibold text-zinc-600">
                {label}
                {required && <span className="ml-1 text-rose-500">*</span>}
            </span>
            {children}
        </label>
    )
}

const inputClass = 'h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 focus:border-[#B18A58] focus:bg-white focus:ring-4 focus:ring-[#B18A58]/10'

function UserForm({ initialData, onSave, onClose }) {
    const [form, setForm] = useState(initialData || EMPTY_FORM)
    const [errors, setErrors] = useState({})

    const update = (key, value) => {
        setForm((current) => ({ ...current, [key]: value }))
        setErrors((current) => ({ ...current, [key]: '' }))
    }

    const submit = (event) => {
        event.preventDefault()

        const nextErrors = {}

        if (!form.name.trim()) nextErrors.name = 'Name is required.'
        if (!form.email.trim()) {
            nextErrors.email = 'Email is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            nextErrors.email = 'Enter a valid email address.'
        }

        if (form.phone && !/^[+()\d\s-]{7,20}$/.test(form.phone)) {
            nextErrors.phone = 'Enter a valid phone number.'
        }

        if (Object.keys(nextErrors).length) {
            setErrors(nextErrors)
            return
        }

        onSave({
            ...form,
            name: form.name.trim(),
            email: form.email.trim().toLowerCase(),
            phone: form.phone.trim(),
            location: form.location.trim(),
            company: form.company.trim()
        })
    }

    return (
        <form onSubmit={submit}>
            <div className="flex items-start justify-between border-b border-zinc-100 px-6 py-5">
                <div>
                    <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A18A69]">
                        <Sparkles size={12} />
                        USER MANAGEMENT
                    </div>
                    <h2 className="text-xl font-bold text-zinc-900">
                        {initialData?.id ? 'Edit user' : 'Create new user'}
                    </h2>
                    <p className="mt-1 text-xs text-zinc-400">
                        Enter the user information below.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800"
                >
                    <X size={19} />
                </button>
            </div>

            <div className="max-h-[65vh] space-y-5 overflow-y-auto px-6 py-6">
                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Full name" required>
                        <input
                            value={form.name}
                            onChange={(e) => update('name', e.target.value)}
                            placeholder="John Smith"
                            className={inputClass}
                        />
                        {errors.name && <p className="mt-1 text-[11px] text-rose-500">{errors.name}</p>}
                    </FormField>

                    <FormField label="Email address" required>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => update('email', e.target.value)}
                            placeholder="john@example.com"
                            className={inputClass}
                        />
                        {errors.email && <p className="mt-1 text-[11px] text-rose-500">{errors.email}</p>}
                    </FormField>

                    <FormField label="Phone number">
                        <input
                            value={form.phone}
                            onChange={(e) => update('phone', e.target.value)}
                            placeholder="+1 202 555 0100"
                            className={inputClass}
                        />
                        {errors.phone && <p className="mt-1 text-[11px] text-rose-500">{errors.phone}</p>}
                    </FormField>

                    <FormField label="Company">
                        <input
                            value={form.company}
                            onChange={(e) => update('company', e.target.value)}
                            placeholder="Company name"
                            className={inputClass}
                        />
                    </FormField>

                    <FormField label="Location">
                        <input
                            value={form.location}
                            onChange={(e) => update('location', e.target.value)}
                            placeholder="City, Country"
                            className={inputClass}
                        />
                    </FormField>

                    <FormField label="Role">
                        <select
                            value={form.role}
                            onChange={(e) => update('role', e.target.value)}
                            className={inputClass}
                        >
                            <option value="User">User</option>
                            <option value="Editor">Editor</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </FormField>

                    <FormField label="Account status">
                        <select
                            value={form.status}
                            onChange={(e) => update('status', e.target.value)}
                            className={inputClass}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Pending">Pending</option>
                            <option value="Suspended">Suspended</option>
                        </select>
                    </FormField>
                </div>

                <div className="rounded-xl border border-[#EAE3D8] bg-[#F9F7F3] p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#806B4D]">
                        <ShieldCheck size={15} />
                        Account permissions
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-zinc-500">
                        Admin users have elevated permissions. Only assign this role to trusted accounts.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-zinc-100 bg-zinc-50/60 px-6 py-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-50"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:bg-[#806B4D]"
                >
                    <Check size={15} />
                    {initialData?.id ? 'Save changes' : 'Create user'}
                </button>
            </div>
        </form>
    )
}

function UserDetails({ user, onClose, onEdit }) {
    if (!user) return null

    return (
        <div>
            <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[#332D25] via-[#514535] to-[#8B7455]">
                <div className="absolute -right-10 -top-32 h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute -right-2 -top-24 h-48 w-48 rounded-full border border-white/10" />
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 rounded-xl bg-white/10 p-2 text-white backdrop-blur-md transition hover:bg-white/20"
                >
                    <X size={18} />
                </button>
            </div>

            <div className="px-6 pb-6">
                <div className="-mt-10 flex items-end justify-between">
                    <div className="rounded-2xl border-4 border-white shadow-lg">
                        <Avatar user={user} size="large" />
                    </div>
                    <button
                        onClick={() => onEdit(user)}
                        className="mb-1 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-50"
                    >
                        <Pencil size={13} />
                        Edit profile
                    </button>
                </div>

                <div className="mt-4">
                    <h2 className="text-xl font-bold text-zinc-900">{user.name}</h2>
                    <p className="mt-1 text-sm text-zinc-400">{user.email}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        <RoleBadge role={user.role} />
                        <StatusBadge status={user.status} />
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                        { icon: Phone, label: 'Phone', value: user.phone || 'Not provided' },
                        { icon: MapPin, label: 'Location', value: user.location || 'Not provided' },
                        { icon: BriefcaseBusiness, label: 'Company', value: user.company || 'Not provided' },
                        { icon: CalendarDays, label: 'Joined', value: formatDate(user.joined) }
                    ].map((item) => {
                        const Icon = item.icon

                        return (
                            <div key={item.label} className="rounded-xl border border-zinc-100 bg-zinc-50/70 p-3">
                                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-zinc-400">
                                    <Icon size={12} />
                                    {item.label}
                                </div>
                                <p className="mt-2 truncate text-xs font-semibold text-zinc-800">{item.value}</p>
                            </div>
                        )
                    })}
                </div>

                <div className="mt-4 rounded-xl border border-zinc-100 p-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-600">Last activity</span>
                        <span className="flex items-center gap-1.5 text-xs text-emerald-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {user.lastActive || 'Not available'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

function ConfirmDialog({ open, title, description, onCancel, onConfirm, danger = true }) {
    return (
        <Modal open={open} onClose={onCancel} width="max-w-sm">
            <div className="p-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${danger ? 'bg-rose-50 text-rose-500' : 'bg-amber-50 text-amber-600'}`}>
                    {danger ? <Trash2 size={21} /> : <AlertCircle size={21} />}
                </div>

                <h3 className="mt-4 text-lg font-bold text-zinc-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{description}</p>

                <div className="mt-6 flex gap-2">
                    <button
                        onClick={onCancel}
                        className="flex-1 rounded-xl border border-zinc-200 py-3 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className={`flex-1 rounded-xl py-3 text-xs font-semibold text-white transition hover:-translate-y-0.5 ${danger ? 'bg-rose-500 hover:bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-700'}`}
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </Modal>
    )
}

function Toast({ toast, onClose }) {
    return (
        <AnimatePresence>
            {toast && (
                <motion.div
                    initial={{ opacity: 0, y: 20, x: 20 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="fixed bottom-5 right-5 z-[150] flex max-w-[calc(100vw-40px)] items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-[0_15px_50px_rgba(0,0,0,0.15)]"
                >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-bold text-zinc-900">{toast}</p>
                        <p className="mt-0.5 text-[10px] text-zinc-400">Your changes have been saved.</p>
                    </div>
                    <button onClick={onClose} className="ml-2 text-zinc-400 hover:text-zinc-700">
                        <X size={15} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default function UserListPage() {
    const [users, setUsers] = useState(INITIAL_USERS)
    const [mounted, setMounted] = useState(false)

    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [roleFilter, setRoleFilter] = useState('All')
    const [sortBy, setSortBy] = useState('newest')
    const [selected, setSelected] = useState([])
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(8)

    const [formOpen, setFormOpen] = useState(false)
    const [editingUser, setEditingUser] = useState(null)
    const [detailsUser, setDetailsUser] = useState(null)
    const [deleteTarget, setDeleteTarget] = useState(null)
    const [menuUser, setMenuUser] = useState(null)
    const [toast, setToast] = useState('')
    const [showFilters, setShowFilters] = useState(false)

    useEffect(() => {
        const saved = localStorage.getItem('nova-user-management')

        if (saved) {
            try {
                const parsed = JSON.parse(saved)
                if (Array.isArray(parsed)) setUsers(parsed)
            } catch {
                setUsers(INITIAL_USERS)
            }
        }

        setMounted(true)
    }, [])

    useEffect(() => {
        if (mounted) {
            localStorage.setItem('nova-user-management', JSON.stringify(users))
        }
    }, [users, mounted])

    useEffect(() => {
        if (!toast) return

        const timeout = setTimeout(() => setToast(''), 2800)
        return () => clearTimeout(timeout)
    }, [toast])

    const stats = useMemo(() => ({
        total: users.length,
        active: users.filter((user) => user.status === 'Active').length,
        inactive: users.filter((user) => user.status === 'Inactive').length,
        admins: users.filter((user) => user.role === 'Admin').length,
        pending: users.filter((user) => user.status === 'Pending').length
    }), [users])

    const filteredUsers = useMemo(() => {
        const result = users.filter((user) => {
            const query = search.toLowerCase().trim()

            const matchesSearch =
                !query ||
                user.name.toLowerCase().includes(query) ||
                user.email.toLowerCase().includes(query) ||
                (user.phone || '').toLowerCase().includes(query) ||
                (user.company || '').toLowerCase().includes(query)

            const matchesStatus =
                statusFilter === 'All' || user.status === statusFilter

            const matchesRole =
                roleFilter === 'All' || user.role === roleFilter

            return matchesSearch && matchesStatus && matchesRole
        })

        return result.sort((a, b) => {
            if (sortBy === 'name') return a.name.localeCompare(b.name)
            if (sortBy === 'oldest') return a.joined.localeCompare(b.joined)
            return b.joined.localeCompare(a.joined)
        })
    }, [users, search, statusFilter, roleFilter, sortBy])

    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize))

    const currentUsers = filteredUsers.slice(
        (page - 1) * pageSize,
        page * pageSize
    )

    const allCurrentSelected =
        currentUsers.length > 0 &&
        currentUsers.every((user) => selected.includes(user.id))

    const notify = (message) => setToast(message)

    const openCreate = () => {
        setEditingUser(null)
        setFormOpen(true)
    }

    const openEdit = (user) => {
        setEditingUser(user)
        setDetailsUser(null)
        setMenuUser(null)
        setFormOpen(true)
    }

    const saveUser = (data) => {
        const emailExists = users.some(
            (user) =>
                user.email.toLowerCase() === data.email.toLowerCase() &&
                user.id !== editingUser?.id
        )

        if (emailExists) {
            notify('This email is already registered.')
            return
        }

        if (editingUser?.id) {
            setUsers((current) =>
                current.map((user) =>
                    user.id === editingUser.id
                        ? { ...user, ...data, initials: getInitials(data.name) }
                        : user
                )
            )
            notify('User updated successfully.')
        } else {
            const newUser = {
                ...data,
                id: Date.now(),
                joined: new Date().toISOString().slice(0, 10),
                lastActive: 'Just now',
                initials: getInitials(data.name),
                color: AVATAR_COLORS[users.length % AVATAR_COLORS.length]
            }

            setUsers((current) => [newUser, ...current])
            setPage(1)
            notify('New user created successfully.')
        }

        setFormOpen(false)
        setEditingUser(null)
    }

    const deleteUser = () => {
        if (!deleteTarget) return

        const ids = Array.isArray(deleteTarget)
            ? deleteTarget
            : [deleteTarget]

        setUsers((current) => current.filter((user) => !ids.includes(user.id)))
        setSelected((current) => current.filter((id) => !ids.includes(id)))
        setDeleteTarget(null)
        setDetailsUser(null)
        setMenuUser(null)
        notify(ids.length > 1 ? `${ids.length} users deleted.` : 'User deleted successfully.')
    }

    const updateStatus = (user, status) => {
        setUsers((current) =>
            current.map((item) =>
                item.id === user.id ? { ...item, status } : item
            )
        )

        setMenuUser(null)
        setDetailsUser(null)
        notify(`User status changed to ${status}.`)
    }

    const bulkStatus = (status) => {
        setUsers((current) =>
            current.map((user) =>
                selected.includes(user.id) ? { ...user, status } : user
            )
        )
        setSelected([])
        notify(`${selected.length} users updated.`)
    }

    const toggleSelected = (id) => {
        setSelected((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        )
    }

    const toggleAll = () => {
        if (allCurrentSelected) {
            setSelected((current) =>
                current.filter((id) => !currentUsers.some((user) => user.id === id))
            )
        } else {
            setSelected((current) =>
                [...new Set([...current, ...currentUsers.map((user) => user.id)])]
            )
        }
    }

    const exportCSV = () => {
        const headers = ['Name', 'Email', 'Phone', 'Role', 'Status', 'Location', 'Company', 'Joined']

        const rows = filteredUsers.map((user) => [
            user.name,
            user.email,
            user.phone,
            user.role,
            user.status,
            user.location,
            user.company,
            user.joined
        ])

        const csv = [headers, ...rows]
            .map((row) => row.map((value) => `"${String(value || '').replace(/"/g, '""')}"`).join(','))
            .join('\n')

        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        link.href = url
        link.download = 'nova-users.csv'
        link.click()

        URL.revokeObjectURL(url)
        notify('CSV exported successfully.')
    }

    const resetFilters = () => {
        setSearch('')
        setStatusFilter('All')
        setRoleFilter('All')
        setPage(1)
    }

    return (
        <div className="min-h-screen bg-[#FAFAF9] px-4 pb-12 pt-6 text-zinc-900 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1600px] space-y-7">

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A18A69]">
                            <Users size={14} />
                            NOVA / WORKSPACE
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            User Management
                        </h1>
                        <p className="mt-2 text-sm text-zinc-400">
                            Manage your team, permissions and user activity.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            onClick={exportCSV}
                            className="flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-50"
                        >
                            <Download size={15} />
                            <span className="hidden sm:inline">Export CSV</span>
                        </button>

                        <button
                            onClick={openCreate}
                            className="flex h-10 items-center gap-2 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white shadow-lg shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:bg-[#806B4D]"
                        >
                            <Plus size={16} />
                            Add user
                        </button>
                    </div>
                </div>

                <motion.section
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative isolate overflow-hidden rounded-[26px] bg-[#29251F] p-6 text-white shadow-[0_20px_60px_rgba(41,37,31,0.13)] sm:p-8"
                >
                    <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/[0.07]" />
                    <div className="absolute -right-5 -top-24 h-64 w-64 rounded-full border border-white/[0.07]" />
                    <div className="absolute -bottom-28 left-[35%] h-60 w-60 rounded-full bg-[#B18A58]/10 blur-[70px]" />

                    <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[10px] font-semibold text-[#D8BD95]">
                                <Sparkles size={12} />
                                PEOPLE & ACCESS CONTROL
                            </div>

                            <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                                Your people.
                                <br />
                                <span className="text-[#D8BD95]">Your platform.</span>
                            </h2>

                            <p className="mt-3 max-w-md text-xs leading-6 text-white/45">
                                A smarter way to organize your team, control permissions and keep every account in check.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <button
                                    onClick={openCreate}
                                    className="flex items-center gap-2 rounded-xl bg-[#D8BD95] px-4 py-3 text-xs font-bold text-[#29251F] transition hover:-translate-y-0.5 hover:bg-[#E9D4B3]"
                                >
                                    <UserPlus size={15} />
                                    Create user
                                </button>

                                <button
                                    onClick={exportCSV}
                                    className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs font-semibold text-white/80 transition hover:bg-white/10"
                                >
                                    <Download size={15} />
                                    Download report
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:min-w-[320px]">
                            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                                <Users size={18} className="text-[#D8BD95]" />
                                <p className="mt-5 text-3xl font-bold">{stats.total}</p>
                                <p className="mt-1 text-[10px] text-white/40">Total members</p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                                <UserCheck size={18} className="text-emerald-300" />
                                <p className="mt-5 text-3xl font-bold">{stats.active}</p>
                                <p className="mt-1 text-[10px] text-white/40">Active members</p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                                <ShieldCheck size={18} className="text-violet-300" />
                                <p className="mt-5 text-3xl font-bold">{stats.admins}</p>
                                <p className="mt-1 text-[10px] text-white/40">Administrators</p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                                <Clock3 size={18} className="text-amber-300" />
                                <p className="mt-5 text-3xl font-bold">{stats.pending}</p>
                                <p className="mt-1 text-[10px] text-white/40">Pending accounts</p>
                            </div>
                        </div>
                    </div>
                </motion.section>

                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                        {
                            title: 'Total users',
                            value: stats.total,
                            detail: 'All registered accounts',
                            icon: Users,
                            color: 'violet',
                            change: '+12.8%'
                        },
                        {
                            title: 'Active users',
                            value: stats.active,
                            detail: 'Currently enabled',
                            icon: UserCheck,
                            color: 'green',
                            change: '+8.2%'
                        },
                        {
                            title: 'Inactive users',
                            value: stats.inactive,
                            detail: 'Currently inactive',
                            icon: UserX,
                            color: 'orange',
                            change: 'Monitor'
                        },
                        {
                            title: 'Administrators',
                            value: stats.admins,
                            detail: 'Privileged accounts',
                            icon: ShieldCheck,
                            color: 'blue',
                            change: 'Protected'
                        }
                    ].map((item, index) => {
                        const Icon = item.icon

                        const iconColors = {
                            violet: 'bg-violet-50 text-violet-600',
                            green: 'bg-emerald-50 text-emerald-600',
                            orange: 'bg-orange-50 text-orange-600',
                            blue: 'bg-sky-50 text-sky-600'
                        }

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.06 }}
                                whileHover={{ y: -4 }}
                                className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm transition hover:shadow-lg"
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconColors[item.color]}`}>
                                        <Icon size={19} />
                                    </div>
                                    <span className="rounded-full bg-zinc-50 px-2 py-1 text-[9px] font-semibold text-zinc-400">
                                        {item.change}
                                    </span>
                                </div>
                                <p className="mt-5 text-xs font-medium text-zinc-400">{item.title}</p>
                                <p className="mt-1 text-3xl font-bold tracking-tight text-zinc-900">{item.value}</p>
                                <p className="mt-1 text-[10px] text-zinc-400">{item.detail}</p>
                            </motion.div>
                        )
                    })}
                </section>

                <section className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 p-5 sm:p-6">
                        <div>
                            <h2 className="text-lg font-bold">All users</h2>
                            <p className="mt-1 text-xs text-zinc-400">
                                {filteredUsers.length} users found in your workspace.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowFilters((value) => !value)}
                                className={`flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition ${
                                    showFilters
                                        ? 'border-[#B18A58]/30 bg-[#F8F5F0] text-[#8D7049]'
                                        : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50'
                                }`}
                            >
                                <SlidersHorizontal size={14} />
                                Filters
                                <ChevronDown size={13} className={showFilters ? 'rotate-180' : ''} />
                            </button>

                            <button
                                onClick={openCreate}
                                className="flex h-9 items-center gap-2 rounded-xl bg-zinc-900 px-3 text-xs font-semibold text-white transition hover:bg-[#806B4D]"
                            >
                                <Plus size={14} />
                                Add
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4 p-5 sm:p-6">
                        <div className="relative">
                            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                            <input
                                value={search}
                                onChange={(event) => {
                                    setSearch(event.target.value)
                                    setPage(1)
                                }}
                                placeholder="Search by name, email, phone or company..."
                                className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 pl-10 pr-10 text-xs outline-none transition placeholder:text-zinc-400 focus:border-[#B18A58] focus:bg-white focus:ring-4 focus:ring-[#B18A58]/10"
                            />
                            {search && (
                                <button
                                    onClick={() => setSearch('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                                >
                                    <X size={15} />
                                </button>
                            )}
                        </div>

                        <AnimatePresence>
                            {showFilters && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="grid gap-3 rounded-xl border border-zinc-100 bg-zinc-50/70 p-4 sm:grid-cols-3">
                                        <div>
                                            <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-zinc-400">Status</label>
                                            <select
                                                value={statusFilter}
                                                onChange={(e) => {
                                                    setStatusFilter(e.target.value)
                                                    setPage(1)
                                                }}
                                                className={inputClass}
                                            >
                                                <option value="All">All statuses</option>
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                                <option value="Pending">Pending</option>
                                                <option value="Suspended">Suspended</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-zinc-400">Role</label>
                                            <select
                                                value={roleFilter}
                                                onChange={(e) => {
                                                    setRoleFilter(e.target.value)
                                                    setPage(1)
                                                }}
                                                className={inputClass}
                                            >
                                                <option value="All">All roles</option>
                                                <option value="Admin">Admin</option>
                                                <option value="Editor">Editor</option>
                                                <option value="User">User</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-zinc-400">Sort by</label>
                                            <select
                                                value={sortBy}
                                                onChange={(e) => setSortBy(e.target.value)}
                                                className={inputClass}
                                            >
                                                <option value="newest">Newest first</option>
                                                <option value="oldest">Oldest first</option>
                                                <option value="name">Name A-Z</option>
                                            </select>
                                        </div>

                                        <div className="sm:col-span-3">
                                            <button
                                                onClick={resetFilters}
                                                className="flex items-center gap-2 text-xs font-semibold text-[#987B55] hover:text-zinc-900"
                                            >
                                                <RefreshCw size={13} />
                                                Clear all filters
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {selected.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E9DDCB] bg-[#F8F5F0] p-3"
                            >
                                <div className="flex items-center gap-2 text-xs font-semibold text-[#806B4D]">
                                    <CheckCheck size={16} />
                                    {selected.length} users selected
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => bulkStatus('Active')}
                                        className="rounded-lg bg-white px-3 py-2 text-[10px] font-semibold text-emerald-600 shadow-sm transition hover:bg-emerald-50"
                                    >
                                        Activate
                                    </button>
                                    <button
                                        onClick={() => bulkStatus('Inactive')}
                                        className="rounded-lg bg-white px-3 py-2 text-[10px] font-semibold text-zinc-600 shadow-sm transition hover:bg-zinc-100"
                                    >
                                        Deactivate
                                    </button>
                                    <button
                                        onClick={() => setDeleteTarget(selected)}
                                        className="rounded-lg bg-rose-50 px-3 py-2 text-[10px] font-semibold text-rose-600 transition hover:bg-rose-100"
                                    >
                                        <Trash2 size={12} className="mr-1 inline" />
                                        Delete selected
                                    </button>
                                    <button
                                        onClick={() => setSelected([])}
                                        className="rounded-lg p-2 text-zinc-400 hover:bg-white hover:text-zinc-800"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[850px] text-left">
                                <thead>
                                    <tr className="border-b border-zinc-100">
                                        <th className="w-10 px-3 py-3">
                                            <input
                                                type="checkbox"
                                                checked={allCurrentSelected}
                                                onChange={toggleAll}
                                                className="h-4 w-4 cursor-pointer accent-zinc-900"
                                            />
                                        </th>
                                        <th className="px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">User</th>
                                        <th className="px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Role</th>
                                        <th className="px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Status</th>
                                        <th className="px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Location</th>
                                        <th className="px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Joined</th>
                                        <th className="px-3 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-zinc-400">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <AnimatePresence mode="popLayout">
                                        {currentUsers.map((user, index) => (
                                            <motion.tr
                                                key={user.id}
                                                layout
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, x: -15 }}
                                                transition={{ delay: index * 0.025 }}
                                                className={`border-b border-zinc-100 transition hover:bg-zinc-50/70 ${
                                                    selected.includes(user.id) ? 'bg-[#F8F5F0]/70' : ''
                                                }`}
                                            >
                                                <td className="px-3 py-4">
                                                    <input
                                                        type="checkbox"
                                                        checked={selected.includes(user.id)}
                                                        onChange={() => toggleSelected(user.id)}
                                                        className="h-4 w-4 cursor-pointer accent-zinc-900"
                                                    />
                                                </td>

                                                <td className="px-3 py-4">
                                                    <button
                                                        onClick={() => setDetailsUser(user)}
                                                        className="flex items-center gap-3 text-left"
                                                    >
                                                        <Avatar user={user} />
                                                        <div className="min-w-0">
                                                            <p className="text-xs font-bold text-zinc-800 transition hover:text-[#987B55]">{user.name}</p>
                                                            <p className="mt-1 max-w-[190px] truncate text-[10px] text-zinc-400">{user.email}</p>
                                                        </div>
                                                    </button>
                                                </td>

                                                <td className="px-3 py-4">
                                                    <RoleBadge role={user.role} />
                                                </td>

                                                <td className="px-3 py-4">
                                                    <StatusBadge status={user.status} />
                                                </td>

                                                <td className="px-3 py-4 text-xs text-zinc-500">
                                                    <span className="flex items-center gap-1.5">
                                                        <MapPin size={12} className="text-zinc-300" />
                                                        {user.location || '—'}
                                                    </span>
                                                </td>

                                                <td className="px-3 py-4 text-xs text-zinc-500">
                                                    {formatDate(user.joined)}
                                                </td>

                                                <td className="relative px-3 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-1">
                                                        <button
                                                            onClick={() => setDetailsUser(user)}
                                                            title="View profile"
                                                            className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800"
                                                        >
                                                            <Eye size={15} />
                                                        </button>

                                                        <button
                                                            onClick={() => openEdit(user)}
                                                            title="Edit user"
                                                            className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800"
                                                        >
                                                            <Pencil size={14} />
                                                        </button>

                                                        <div className="relative">
                                                            <button
                                                                onClick={() => setMenuUser(menuUser === user.id ? null : user.id)}
                                                                title="More actions"
                                                                className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800"
                                                            >
                                                                <MoreHorizontal size={16} />
                                                            </button>

                                                            <AnimatePresence>
                                                                {menuUser === user.id && (
                                                                    <motion.div
                                                                        initial={{ opacity: 0, y: 5, scale: 0.97 }}
                                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                                        exit={{ opacity: 0, y: 5 }}
                                                                        className="absolute right-0 top-10 z-30 w-44 rounded-xl border border-zinc-200 bg-white p-1.5 text-left shadow-xl"
                                                                    >
                                                                        <button
                                                                            onClick={() => updateStatus(user, user.status === 'Active' ? 'Inactive' : 'Active')}
                                                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50"
                                                                        >
                                                                            {user.status === 'Active' ? <Ban size={13} /> : <CheckCircle2 size={13} />}
                                                                            {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                                                                        </button>

                                                                        <button
                                                                            onClick={() => updateStatus(user, 'Suspended')}
                                                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-[11px] font-medium text-rose-500 hover:bg-rose-50"
                                                                        >
                                                                            <LockKeyhole size={13} />
                                                                            Suspend account
                                                                        </button>

                                                                        <button
                                                                            onClick={() => {
                                                                                setMenuUser(null)
                                                                                setDeleteTarget(user.id)
                                                                            }}
                                                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-[11px] font-medium text-rose-600 hover:bg-rose-50"
                                                                        >
                                                                            <Trash2 size={13} />
                                                                            Delete user
                                                                        </button>
                                                                    </motion.div>
                                                                )}
                                                            </AnimatePresence>
                                                        </div>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>

                        {currentUsers.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-16 text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400">
                                    <SearchX size={24} />
                                </div>
                                <h3 className="mt-4 text-sm font-bold text-zinc-800">No users found</h3>
                                <p className="mt-1 text-xs text-zinc-400">Try changing your search or filters.</p>
                                <button
                                    onClick={resetFilters}
                                    className="mt-4 text-xs font-semibold text-[#987B55] hover:text-zinc-900"
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4">
                            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                                Showing
                                <select
                                    value={pageSize}
                                    onChange={(e) => {
                                        setPageSize(Number(e.target.value))
                                        setPage(1)
                                    }}
                                    className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 font-semibold text-zinc-600 outline-none"
                                >
                                    <option value={5}>5</option>
                                    <option value={8}>8</option>
                                    <option value={10}>10</option>
                                    <option value={20}>20</option>
                                </select>
                                of <span className="font-bold text-zinc-700">{filteredUsers.length}</span> users
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    disabled={page === 1}
                                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <ChevronLeft size={15} />
                                </button>

                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                                    <button
                                        key={number}
                                        onClick={() => setPage(number)}
                                        className={`h-8 min-w-8 rounded-lg px-2 text-[11px] font-semibold transition ${
                                            page === number
                                                ? 'bg-zinc-900 text-white'
                                                : 'border border-zinc-200 text-zinc-500 hover:bg-zinc-50'
                                        }`}
                                    >
                                        {number}
                                    </button>
                                ))}

                                <button
                                    disabled={page === totalPages}
                                    onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <ChevronRight size={15} />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="grid gap-5 lg:grid-cols-2">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#EDE7DC] to-[#F8F5EF] p-6">
                        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-[#A18A69]/20" />
                        <div className="absolute -right-1 -top-10 h-32 w-32 rounded-full border border-[#A18A69]/20" />

                        <div className="relative">
                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#967B54]">
                                <ShieldCheck size={14} />
                                Security center
                            </div>
                            <h3 className="mt-4 text-xl font-bold text-[#302A22]">
                                Keep your workspace protected.
                            </h3>
                            <p className="mt-2 max-w-sm text-xs leading-6 text-[#817665]">
                                Review user permissions and make sure every account has the right access level.
                            </p>
                            <div className="mt-5 flex flex-wrap items-center gap-3">
                                <span className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-2 text-[10px] font-semibold text-emerald-700">
                                    <CheckCircle2 size={13} />
                                    {stats.admins} Admin accounts
                                </span>
                                <span className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-2 text-[10px] font-semibold text-[#806B4D]">
                                    <Users size={13} />
                                    {stats.total} Total users
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Workspace overview</p>
                                <h3 className="mt-2 text-lg font-bold text-zinc-900">Account distribution</h3>
                            </div>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                <Activity size={19} />
                            </div>
                        </div>

                        <div className="mt-6 space-y-4">
                            {[
                                { label: 'Active', count: stats.active, color: '#55A88B' },
                                { label: 'Inactive', count: stats.inactive, color: '#A1A1AA' },
                                { label: 'Pending', count: stats.pending, color: '#D6A66A' },
                                { label: 'Suspended', count: users.filter((user) => user.status === 'Suspended').length, color: '#E17D83' }
                            ].map((item) => (
                                <div key={item.label}>
                                    <div className="mb-2 flex justify-between text-xs">
                                        <span className="font-medium text-zinc-500">{item.label}</span>
                                        <span className="font-bold text-zinc-800">{item.count}</span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${stats.total ? (item.count / stats.total) * 100 : 0}%` }}
                                            transition={{ duration: 0.7 }}
                                            className="h-full rounded-full"
                                            style={{ background: item.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 text-[10px] text-zinc-400">
                    <p>© 2026 NOVA Workspace. All rights reserved.</p>
                    <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        User management is ready
                        <span className="mx-1">·</span>
                        Version 2.0.0
                    </div>
                </footer>
            </div>

            <Modal
                open={formOpen}
                onClose={() => {
                    setFormOpen(false)
                    setEditingUser(null)
                }}
                width="max-w-2xl"
            >
                <UserForm
                    initialData={editingUser}
                    onSave={saveUser}
                    onClose={() => {
                        setFormOpen(false)
                        setEditingUser(null)
                    }}
                />
            </Modal>

            <Modal
                open={!!detailsUser}
                onClose={() => setDetailsUser(null)}
                width="max-w-md"
            >
                <UserDetails
                    user={detailsUser}
                    onClose={() => setDetailsUser(null)}
                    onEdit={openEdit}
                />
            </Modal>

            <ConfirmDialog
                open={!!deleteTarget}
                title={Array.isArray(deleteTarget) ? 'Delete selected users?' : 'Delete this user?'}
                description={
                    Array.isArray(deleteTarget)
                        ? `You are about to permanently delete ${deleteTarget.length} selected accounts. This action cannot be undone.`
                        : 'This user account will be permanently removed from your workspace. This action cannot be undone.'
                }
                onCancel={() => setDeleteTarget(null)}
                onConfirm={deleteUser}
            />

            <Toast toast={toast} onClose={() => setToast('')} />

            {menuUser && (
                <button
                    aria-label="Close action menu"
                    onClick={() => setMenuUser(null)}
                    className="fixed inset-0 z-10 cursor-default"
                />
            )}
        </div>
    )
}
