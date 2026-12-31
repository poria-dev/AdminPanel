'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts'

import {
    ArrowUpRight,
    ArrowDownRight,
    ArrowRight,
    Building2,
    House,
    MapPin,
    BedDouble,
    Bath,
    Maximize2,
    Search,
    Plus,
    SlidersHorizontal,
    MoreHorizontal,
    Heart,
    Eye,
    TrendingUp,
    Wallet,
    Users,
    KeyRound,
    CalendarDays,
    ChevronDown,
    Sparkles,
    Clock3,
    CheckCircle2,
    CircleDollarSign,
    MoveUpRight,
    ChartNoAxesCombined,
    Building,
    Home,
    Filter,
    Bell,
    Download,
    Compass,
    Star,
    Zap,
    Layers3
} from 'lucide-react'

const overview = [
    {
        title: 'Total Properties',
        value: '1,284',
        change: '+12.8%',
        description: 'vs. last month',
        icon: Building2,
        color: 'violet',
        chart: [20, 32, 26, 44, 38, 56, 68]
    },
    {
        title: 'Total Revenue',
        value: '$8.42M',
        change: '+18.6%',
        description: 'vs. last month',
        icon: CircleDollarSign,
        color: 'emerald',
        chart: [24, 38, 32, 48, 42, 66, 80]
    },
    {
        title: 'Active Clients',
        value: '3,842',
        change: '+8.4%',
        description: 'vs. last month',
        icon: Users,
        color: 'orange',
        chart: [20, 28, 24, 42, 35, 52, 64]
    },
    {
        title: 'Occupancy Rate',
        value: '92.8%',
        change: '+4.2%',
        description: 'vs. last month',
        icon: KeyRound,
        color: 'blue',
        chart: [38, 42, 40, 58, 52, 68, 76]
    }
]

const properties = [
    {
        id: 1,
        name: 'The Modern Residence',
        location: 'Beverly Hills, California',
        price: '$2,450,000',
        beds: 4,
        baths: 3,
        area: '3,240',
        type: 'Villa',
        status: 'For Sale',
        image: '/1.webp',
        featured: true
    },
    {
        id: 2,
        name: 'Skyline Luxury Apartment',
        location: 'Manhattan, New York',
        price: '$1,280,000',
        beds: 3,
        baths: 2,
        area: '1,850',
        type: 'Apartment',
        status: 'For Sale',
        image: '/2.jfif'
    },
    {
        id: 3,
        name: 'Minimalist Dream House',
        location: 'Austin, Texas',
        price: '$890,000',
        beds: 3,
        baths: 2,
        area: '2,100',
        type: 'House',
        status: 'Rented',
        image: '/3.jfif'
    }
]

const revenueData = [
    { month: 'Jan', sales: 420, rent: 180 },
    { month: 'Feb', sales: 580, rent: 220 },
    { month: 'Mar', sales: 490, rent: 260 },
    { month: 'Apr', sales: 720, rent: 310 },
    { month: 'May', sales: 650, rent: 280 },
    { month: 'Jun', sales: 890, rent: 390 },
    { month: 'Jul', sales: 760, rent: 340 },
    { month: 'Aug', sales: 980, rent: 440 },
    { month: 'Sep', sales: 850, rent: 410 },
    { month: 'Oct', sales: 1120, rent: 490 },
    { month: 'Nov', sales: 990, rent: 460 },
    { month: 'Dec', sales: 1280, rent: 560 }
]

const propertyTypes = [
    { name: 'Residential', value: 48, color: '#8B75D7' },
    { name: 'Commercial', value: 28, color: '#D6A66A' },
    { name: 'Apartments', value: 16, color: '#72A99A' },
    { name: 'Other', value: 8, color: '#D4D4D8' }
]

const transactions = [
    {
        name: 'Olivia Rhye',
        property: 'Modern Residence',
        date: 'Dec 28, 2026',
        amount: '$245,000',
        status: 'Completed',
        initials: 'OR',
        color: 'violet'
    },
    {
        name: 'Phoenix Baker',
        property: 'Skyline Apartment',
        date: 'Dec 27, 2026',
        amount: '$128,000',
        status: 'Pending',
        initials: 'PB',
        color: 'orange'
    },
    {
        name: 'Lana Steiner',
        property: 'Minimalist House',
        date: 'Dec 25, 2026',
        amount: '$89,000',
        status: 'Completed',
        initials: 'LS',
        color: 'green'
    },
    {
        name: 'Demi Wilkinson',
        property: 'Ocean View Villa',
        date: 'Dec 23, 2026',
        amount: '$320,000',
        status: 'Processing',
        initials: 'DW',
        color: 'blue'
    }
]

const activity = [
    {
        icon: House,
        title: 'New property listed',
        detail: 'Modern Residence · Beverly Hills',
        time: '12 min ago',
        color: 'violet'
    },
    {
        icon: CheckCircle2,
        title: 'Deal successfully closed',
        detail: 'Skyline Apartment · $128,000',
        time: '45 min ago',
        color: 'green'
    },
    {
        icon: Users,
        title: 'New client registered',
        detail: 'Michael Anderson',
        time: '2 hours ago',
        color: 'orange'
    }
]

const locations = [
    { name: 'New York', value: 82, color: '#8B75D7' },
    { name: 'Los Angeles', value: 68, color: '#D6A66A' },
    { name: 'Miami', value: 54, color: '#72A99A' },
    { name: 'Austin', value: 41, color: '#A1A1AA' }
]

const colorClasses = {
    violet: 'bg-violet-50 text-violet-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-600',
    blue: 'bg-sky-50 text-sky-600'
}

function SectionTitle({ title, subtitle, action }) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
                <h2 className="text-lg font-bold tracking-tight text-zinc-900">{title}</h2>
                {subtitle && (
                    <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
                )}
            </div>
            {action}
        </div>
    )
}

function MiniChart({ data, color }) {
    return (
        <div className="h-10 w-24">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.map((value, index) => ({ value, index }))}>
                    <defs>
                        <linearGradient id={`mini-${color}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                            <stop offset="100%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={color}
                        strokeWidth={2}
                        fill={`url(#mini-${color})`}
                        dot={false}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

function StatCard({ item, index }) {
    const Icon = item.icon
    const chartColors = {
        violet: '#8B75D7',
        emerald: '#55A88B',
        orange: '#D6A66A',
        blue: '#6E9FC7'
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -5, rotateX: 2, rotateY: -2 }}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-[0_5px_25px_rgba(0,0,0,0.025)] transition-shadow hover:shadow-[0_18px_45px_rgba(0,0,0,0.07)]"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-zinc-50 transition-transform duration-500 group-hover:scale-150" />

            <div className="relative flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorClasses[item.color]}`}>
                    <Icon size={21} />
                </div>
                <MiniChart data={item.chart} color={chartColors[item.color]} />
            </div>

            <div className="relative mt-5">
                <p className="text-sm font-medium text-zinc-400">{item.title}</p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                    <h3 className="text-2xl font-bold tracking-tight text-zinc-900">{item.value}</h3>
                    <span className="mb-1 flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
                        <ArrowUpRight size={13} />
                        {item.change}
                    </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{item.description}</p>
            </div>
        </motion.div>
    )
}

function PropertyCard({ property, index, favorites, onFavorite }) {
    const isFavorite = favorites.includes(property.id)

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm transition-all hover:shadow-xl"
        >
            <div className="relative h-52 overflow-hidden bg-zinc-100">
                <img
                    src={property.image}
                    alt={property.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm backdrop-blur-md">
                    <span className={`h-1.5 w-1.5 rounded-full ${property.status === 'For Sale' ? 'bg-emerald-500' : 'bg-orange-500'}`} />
                    {property.status}
                </div>

                {property.featured && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-[#29251F]/90 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                        <Sparkles size={12} className="text-amber-300" />
                        Featured
                    </div>
                )}

                <button
                    onClick={() => onFavorite(property.id)}
                    className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all ${isFavorite ? 'bg-rose-500 text-white' : 'bg-white/90 text-zinc-600 hover:bg-white'}`}
                >
                    <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
            </div>

            <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="truncate font-bold text-zinc-900">{property.name}</h3>
                        <p className="mt-1 flex items-center gap-1 text-xs text-zinc-400">
                            <MapPin size={13} />
                            {property.location}
                        </p>
                    </div>
                    <button className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800">
                        <MoreHorizontal size={19} />
                    </button>
                </div>

                <div className="mt-4 flex items-center justify-between border-y border-zinc-100 py-3 text-xs text-zinc-500">
                    <span className="flex items-center gap-1.5">
                        <BedDouble size={15} />
                        {property.beds} Beds
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Bath size={15} />
                        {property.baths} Baths
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Maximize2 size={14} />
                        {property.area} sqft
                    </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                    <div>
                        <p className="text-[11px] text-zinc-400">Property price</p>
                        <p className="mt-0.5 text-lg font-bold tracking-tight text-zinc-900">{property.price}</p>
                    </div>
                    <button className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white transition hover:bg-violet-600">
                        <ArrowUpRight size={17} />
                    </button>
                </div>
            </div>
        </motion.div>
    )
}

function ChartTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null

    return (
        <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-xl">
            <p className="mb-2 text-xs font-semibold text-zinc-500">{label}</p>
            {payload.map((item) => (
                <div key={item.dataKey} className="flex items-center justify-between gap-5 text-xs">
                    <span className="text-zinc-500">{item.name}</span>
                    <span className="font-bold text-zinc-900">${item.value}K</span>
                </div>
            ))}
        </div>
    )
}

export default function RealEstatePage() {
    const [range, setRange] = useState('12M')
    const [propertyFilter, setPropertyFilter] = useState('All')
    const [search, setSearch] = useState('')
    const [favorites, setFavorites] = useState([2])
    const [showAll, setShowAll] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const filteredProperties = useMemo(() => {
        return properties.filter((property) => {
            const matchesSearch =
                property.name.toLowerCase().includes(search.toLowerCase()) ||
                property.location.toLowerCase().includes(search.toLowerCase())

            const matchesFilter =
                propertyFilter === 'All' || property.status === propertyFilter

            return matchesSearch && matchesFilter
        })
    }, [search, propertyFilter])

    const displayedTransactions = showAll ? transactions : transactions.slice(0, 3)

    const chartData = useMemo(() => {
        if (range === '7D') {
            return [
                { month: 'Mon', sales: 120, rent: 55 },
                { month: 'Tue', sales: 180, rent: 70 },
                { month: 'Wed', sales: 145, rent: 85 },
                { month: 'Thu', sales: 220, rent: 90 },
                { month: 'Fri', sales: 190, rent: 110 },
                { month: 'Sat', sales: 270, rent: 130 },
                { month: 'Sun', sales: 245, rent: 120 }
            ]
        }

        if (range === '30D') return revenueData.slice(-6)

        return revenueData
    }, [range])

    const toggleFavorite = (id) => {
        setFavorites((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        )
    }

    return (
        <div className="min-h-screen bg-[#FAFAF9] px-4 pb-10 pt-6 text-zinc-900 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-[1600px] space-y-8">

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A18A69]">
                            <Building2 size={14} />
                            NOVA REAL ESTATE
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                            Real Estate Overview
                        </h1>
                        <p className="mt-2 text-sm text-zinc-400">
                            Your property portfolio, performance and market insights.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button className="flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-600 transition hover:bg-zinc-50">
                            <CalendarDays size={16} />
                            <span className="hidden sm:inline">Dec 2026</span>
                            <ChevronDown size={14} />
                        </button>
                        <button className="flex h-10 items-center gap-2 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white shadow-lg shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:bg-[#77634D]">
                            <Plus size={17} />
                            Add Property
                        </button>
                    </div>
                </div>

                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative isolate overflow-hidden rounded-[28px] bg-[#29251F] p-6 text-white shadow-[0_25px_70px_rgba(41,37,31,0.18)] sm:p-8 lg:p-10"
                >
                    <div className="absolute -right-24 -top-40 h-[450px] w-[450px] rounded-full border border-white/[0.07]" />
                    <div className="absolute -right-12 -top-28 h-[350px] w-[350px] rounded-full border border-white/[0.08]" />
                    <div className="absolute -bottom-48 left-[35%] h-[400px] w-[400px] rounded-full bg-[#A68B68]/10 blur-[80px]" />
                    <div className="absolute right-[12%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

                    <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="max-w-xl">
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-[#D8C6A8] backdrop-blur-xl">
                                <Sparkles size={13} />
                                Your real estate command center
                            </div>

                            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                                Build wealth.
                                <br />
                                <span className="bg-gradient-to-r from-[#E5CBA4] via-[#C9A878] to-[#A58B68] bg-clip-text text-transparent">
                                    Own the future.
                                </span>
                            </h2>

                            <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                                Manage your properties, track investments and discover new opportunities from one intelligent workspace.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <button className="flex items-center gap-2 rounded-xl bg-[#D8BD95] px-5 py-3 text-sm font-bold text-[#29251F] shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#E8D2B0]">
                                    Explore Portfolio
                                    <ArrowUpRight size={16} />
                                </button>
                                <button className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-md transition hover:bg-white/10">
                                    <Compass size={16} />
                                    Market Insights
                                </button>
                            </div>

                            <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
                                <div>
                                    <p className="text-2xl font-bold">1,284</p>
                                    <p className="mt-1 text-xs text-white/40">Total properties</p>
                                </div>
                                <div className="h-9 w-px bg-white/10" />
                                <div>
                                    <p className="text-2xl font-bold">92.8%</p>
                                    <p className="mt-1 text-xs text-white/40">Occupancy rate</p>
                                </div>
                                <div className="h-9 w-px bg-white/10" />
                                <div>
                                    <p className="text-2xl font-bold">+18.6%</p>
                                    <p className="mt-1 text-xs text-white/40">Portfolio growth</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-[440px]">
                            <div className="absolute -inset-8 rounded-full bg-[#C5A77E]/10 blur-[60px]" />

                            <motion.div
                                animate={{ y: [0, -10, 0], rotate: [0, 1, 0] }}
                                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                                className="relative rounded-[26px] border border-white/15 bg-gradient-to-br from-white/[0.16] to-white/[0.04] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:p-6"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D8BD95]/20 text-[#E5CBA4]">
                                            <Wallet size={16} />
                                        </div>
                                        Portfolio Value
                                    </div>
                                    <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                                        +18.6%
                                    </span>
                                </div>

                                <p className="mt-8 text-xs text-white/40">Total estimated value</p>
                                <div className="mt-2 flex items-end gap-2">
                                    <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">$24.8M</h3>
                                    <span className="mb-1 text-xs text-emerald-300">
                                        <ArrowUpRight size={14} className="inline" />
                                        12.4%
                                    </span>
                                </div>

                                <div className="mt-8 h-28">
                                    {mounted && (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={revenueData}>
                                                <defs>
                                                    <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#D8BD95" stopOpacity={0.4} />
                                                        <stop offset="100%" stopColor="#D8BD95" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <Area
                                                    type="monotone"
                                                    dataKey="sales"
                                                    stroke="#D8BD95"
                                                    strokeWidth={2.5}
                                                    fill="url(#heroArea)"
                                                    dot={false}
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    )}
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex -space-x-2">
                                            {['#BDA78B', '#8B9D8C', '#9B8AB9'].map((color, index) => (
                                                <div
                                                    key={index}
                                                    className="h-7 w-7 rounded-full border-2 border-[#4A4136]"
                                                    style={{ background: color }}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs text-white/50">12 investors</span>
                                    </div>
                                    <span className="text-xs font-semibold text-[#D8BD95]">View details ↗</span>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 7, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white/15 bg-[#40392F]/90 p-3 shadow-2xl backdrop-blur-xl sm:flex"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                                    <TrendingUp size={19} />
                                </div>
                                <div>
                                    <p className="text-xs text-white/45">Monthly growth</p>
                                    <p className="text-sm font-bold text-white">+ $420,500</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.section>

                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {overview.map((item, index) => (
                        <StatCard key={item.title} item={item} index={index} />
                    ))}
                </section>

                <section className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
                    <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <h2 className="text-lg font-bold text-zinc-900">Revenue Analytics</h2>
                                <p className="mt-1 text-xs text-zinc-400">Sales and rental income performance</p>
                            </div>
                            <div className="flex rounded-xl bg-zinc-100 p-1">
                                {['7D', '30D', '12M'].map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => setRange(item)}
                                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${range === item ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-400 hover:text-zinc-700'}`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-5">
                            <div>
                                <p className="text-xs text-zinc-400">Total revenue</p>
                                <p className="mt-1 text-2xl font-bold text-zinc-900">$8,420,000</p>
                            </div>
                            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                                <ArrowUpRight size={13} />
                                18.6%
                            </span>
                        </div>

                        <div className="mt-6 h-[260px] w-full">
                            {mounted && (
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#8B75D7" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#8B75D7" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="rentGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#D6A66A" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#D6A66A" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid stroke="#F0F0EF" vertical={false} strokeDasharray="4 4" />
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#A1A1AA', fontSize: 11 }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#A1A1AA', fontSize: 11 }} tickFormatter={(value) => `$${value}k`} />
                                        <Tooltip content={<ChartTooltip />} />
                                        <Area type="monotone" dataKey="sales" name="Sales" stroke="#8B75D7" strokeWidth={2.5} fill="url(#salesGradient)" />
                                        <Area type="monotone" dataKey="rent" name="Rent" stroke="#D6A66A" strokeWidth={2.5} fill="url(#rentGradient)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            )}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-zinc-100 pt-4">
                            <div className="flex items-center gap-2 text-xs text-zinc-500">
                                <span className="h-2 w-2 rounded-full bg-[#8B75D7]" />
                                Property Sales
                            </div>
                            <div className="flex items-center gap-2 text-xs text-zinc-500">
                                <span className="h-2 w-2 rounded-full bg-[#D6A66A]" />
                                Rental Income
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-zinc-900">Property Distribution</h2>
                                <p className="mt-1 text-xs text-zinc-400">Portfolio by property type</p>
                            </div>
                            <button className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-100">
                                <MoreHorizontal size={19} />
                            </button>
                        </div>

                        <div className="relative mx-auto mt-5 h-[210px] max-w-[260px]">
                            {mounted && (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={propertyTypes}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={65}
                                            outerRadius={92}
                                            paddingAngle={5}
                                            stroke="none"
                                        >
                                            {propertyTypes.map((item) => (
                                                <Cell key={item.name} fill={item.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => `${value}%`} />
                                    </PieChart>
                                </ResponsiveContainer>
                            )}
                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold text-zinc-900">1,284</span>
                                <span className="mt-1 text-[11px] text-zinc-400">Properties</span>
                            </div>
                        </div>

                        <div className="mt-3 space-y-3">
                            {propertyTypes.map((item) => (
                                <div key={item.name} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
                                        <span className="text-xs font-medium text-zinc-500">{item.name}</span>
                                    </div>
                                    <span className="text-xs font-bold text-zinc-800">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="space-y-5">
                    <SectionTitle
                        title="Featured Properties"
                        subtitle="Discover and manage your most valuable listings."
                        action={
                            <button className="flex items-center gap-1.5 text-sm font-semibold text-[#9A7A50] transition hover:text-zinc-900">
                                View all properties
                                <ArrowRight size={15} />
                            </button>
                        }
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                            {['All', 'For Sale', 'Rented'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setPropertyFilter(item)}
                                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${propertyFilter === item ? 'bg-zinc-900 text-white shadow-md' : 'border border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50'}`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <div className="relative w-full sm:w-64">
                            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search properties..."
                                className="h-10 w-full rounded-xl border border-zinc-200 bg-white pl-9 pr-3 text-xs outline-none transition placeholder:text-zinc-400 focus:border-[#BDA27D] focus:ring-2 focus:ring-[#BDA27D]/10"
                            />
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        <AnimatePresence mode="popLayout">
                            {filteredProperties.map((property, index) => (
                                <PropertyCard
                                    key={property.id}
                                    property={property}
                                    index={index}
                                    favorites={favorites}
                                    onFavorite={toggleFavorite}
                                />
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredProperties.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-12 text-center">
                            <Search className="mx-auto text-zinc-300" size={30} />
                            <p className="mt-3 text-sm font-semibold text-zinc-700">No properties found</p>
                            <p className="mt-1 text-xs text-zinc-400">Try another search or filter.</p>
                        </div>
                    )}
                </section>

                <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
                    <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-zinc-900">Market Performance</h2>
                                <p className="mt-1 text-xs text-zinc-400">Property demand across key locations</p>
                            </div>
                            <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-600">
                                Live overview
                            </span>
                        </div>

                        <div className="mt-7 space-y-6">
                            {locations.map((item, index) => (
                                <div key={item.name}>
                                    <div className="mb-2 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-50 text-zinc-500">
                                                <MapPin size={15} />
                                            </span>
                                            <span className="text-sm font-semibold text-zinc-700">{item.name}</span>
                                        </div>
                                        <span className="text-sm font-bold text-zinc-800">{item.value}%</span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.value}%` }}
                                            transition={{ duration: 1, delay: index * 0.15 }}
                                            className="h-full rounded-full"
                                            style={{ background: item.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 flex items-center gap-3 rounded-xl bg-[#F8F6F2] p-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDE5D8] text-[#96784F]">
                                <ChartNoAxesCombined size={19} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-zinc-800">Market opportunity detected</p>
                                <p className="mt-1 text-[11px] leading-5 text-zinc-500">
                                    Miami demand has increased by 14.2% this month.
                                </p>
                            </div>
                            <ArrowUpRight size={17} className="ml-auto shrink-0 text-[#96784F]" />
                        </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-zinc-900">Recent Activity</h2>
                                <p className="mt-1 text-xs text-zinc-400">Latest updates from your workspace</p>
                            </div>
                            <button className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100">
                                <MoreHorizontal size={19} />
                            </button>
                        </div>

                        <div className="mt-7 space-y-6">
                            {activity.map((item, index) => {
                                const Icon = item.icon
                                const colors = {
                                    violet: 'bg-violet-50 text-violet-600',
                                    green: 'bg-emerald-50 text-emerald-600',
                                    orange: 'bg-orange-50 text-orange-600'
                                }

                                return (
                                    <div key={item.title} className="relative flex gap-3">
                                        {index !== activity.length - 1 && (
                                            <div className="absolute bottom-[-24px] left-[18px] top-10 w-px bg-zinc-100" />
                                        )}
                                        <div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${colors[item.color]}`}>
                                            <Icon size={17} />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center justify-between gap-1">
                                                <p className="text-sm font-semibold text-zinc-800">{item.title}</p>
                                                <span className="text-[10px] text-zinc-400">{item.time}</span>
                                            </div>
                                            <p className="mt-1 text-xs text-zinc-400">{item.detail}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 py-3 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-50">
                            View activity history
                            <ArrowRight size={14} />
                        </button>
                    </div>
                </section>

                <section className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
                        <div>
                            <h2 className="text-lg font-bold text-zinc-900">Recent Transactions</h2>
                            <p className="mt-1 text-xs text-zinc-400">Track your latest property deals and payments.</p>
                        </div>
                        <button className="flex items-center gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-50">
                            <Download size={14} />
                            Export
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[680px] text-left">
                            <thead>
                                <tr className="border-y border-zinc-100 bg-zinc-50/70">
                                    {['Client', 'Property', 'Date', 'Amount', 'Status', ''].map((heading) => (
                                        <th key={heading} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                                            {heading}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {displayedTransactions.map((transaction) => (
                                    <tr key={transaction.name} className="border-b border-zinc-100 transition hover:bg-zinc-50/70">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${colorClasses[transaction.color] || 'bg-zinc-100 text-zinc-600'}`}>
                                                    {transaction.initials}
                                                </div>
                                                <span className="text-xs font-semibold text-zinc-800">{transaction.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-xs text-zinc-500">{transaction.property}</td>
                                        <td className="px-5 py-4 text-xs text-zinc-500">{transaction.date}</td>
                                        <td className="px-5 py-4 text-xs font-bold text-zinc-800">{transaction.amount}</td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${transaction.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : transaction.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-sky-50 text-sky-600'}`}>
                                                {transaction.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <button className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100">
                                                <MoreHorizontal size={17} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-center border-t border-zinc-100 p-4">
                        <button
                            onClick={() => setShowAll((value) => !value)}
                            className="flex items-center gap-2 text-xs font-semibold text-zinc-500 transition hover:text-zinc-900"
                        >
                            {showAll ? 'Show less' : 'View all transactions'}
                            <ArrowRight size={14} className={showAll ? 'rotate-180' : ''} />
                        </button>
                    </div>
                </section>

                <section className="grid gap-5 lg:grid-cols-2">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#EDE7DC] to-[#F7F4EF] p-6 sm:p-7">
                        <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full border border-[#B9A78D]/20" />
                        <div className="absolute -right-2 -top-8 h-36 w-36 rounded-full border border-[#B9A78D]/20" />

                        <div className="relative">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#947B58]">
                                <Sparkles size={14} />
                                Smart Investment
                            </div>
                            <h3 className="mt-4 max-w-sm text-2xl font-bold leading-snug text-[#302A22]">
                                Find your next
                                <span className="text-[#9D8058]"> great opportunity.</span>
                            </h3>
                            <p className="mt-3 max-w-sm text-xs leading-6 text-[#817665]">
                                Explore high-potential properties based on market trends, location performance and investment returns.
                            </p>
                            <button className="mt-6 flex items-center gap-2 rounded-xl bg-[#302A22] px-4 py-3 text-xs font-semibold text-white transition hover:-translate-y-1 hover:bg-[#574936]">
                                Discover opportunities
                                <ArrowUpRight size={15} />
                            </button>
                        </div>

                        <div className="absolute bottom-5 right-6 hidden h-28 w-28 items-center justify-center rounded-full border border-[#A48A65]/20 bg-white/30 backdrop-blur-sm sm:flex">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#A48A65]/30 bg-white/40">
                                <Building2 size={34} className="text-[#967B54]" />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm sm:p-7">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Investment outlook</p>
                                <h3 className="mt-2 text-xl font-bold text-zinc-900">Portfolio Health</h3>
                            </div>
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                <TrendingUp size={21} />
                            </div>
                        </div>

                        <div className="mt-7 flex items-end justify-between">
                            <div>
                                <p className="text-4xl font-bold tracking-tight text-zinc-900">Excellent</p>
                                <p className="mt-2 text-xs text-zinc-400">Your portfolio is performing well.</p>
                            </div>
                            <span className="text-2xl font-bold text-emerald-600">94/100</span>
                        </div>

                        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-zinc-100">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '94%' }}
                                transition={{ duration: 1.3, ease: 'easeOut' }}
                                className="h-full rounded-full bg-gradient-to-r from-[#72A99A] to-[#3D9277]"
                            />
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-zinc-100 pt-5">
                            <div>
                                <p className="text-lg font-bold text-zinc-900">8.4%</p>
                                <p className="mt-1 text-[10px] text-zinc-400">ROI</p>
                            </div>
                            <div>
                                <p className="text-lg font-bold text-zinc-900">92.8%</p>
                                <p className="mt-1 text-[10px] text-zinc-400">Occupancy</p>
                            </div>
                            <div>
                                <p className="text-lg font-bold text-zinc-900">4.2%</p>
                                <p className="mt-1 text-[10px] text-zinc-400">Risk level</p>
                            </div>
                        </div>
                    </div>
                </section>

                <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 text-xs text-zinc-400">
                    <p>© 2026 NOVA Real Estate. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            All systems operational
                        </span>
                        <span>Version 2.0.0</span>
                    </div>
                </footer>

            </div>
        </div>
    )
}