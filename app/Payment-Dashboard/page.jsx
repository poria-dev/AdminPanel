
'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
    Activity,
    ArrowDownLeft,
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    Bell,
    BrainCircuit,
    CalendarDays,
    CheckCircle2,
    ChevronDown,
    CircleDollarSign,
    Clock3,
    CreditCard,
    Download,
    Eye,
    EyeOff,
    Fingerprint,
    Globe2,
    Landmark,
    LockKeyhole,
    MoreHorizontal,
    Search,
    ShieldCheck,
    Sparkles,
    TrendingUp,
    Wallet,
    Zap,
    RefreshCw,
    CircleCheck,
    ArrowUpRightFromCircle,
    Ellipsis
} from 'lucide-react'

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts'

const chartData = {
    '7D': [
        { day: 'Mon', income: 4200, expense: 1800 },
        { day: 'Tue', income: 5800, expense: 2400 },
        { day: 'Wed', income: 4900, expense: 2100 },
        { day: 'Thu', income: 7200, expense: 2900 },
        { day: 'Fri', income: 6500, expense: 2500 },
        { day: 'Sat', income: 8900, expense: 3100 },
        { day: 'Sun', income: 9600, expense: 2800 }
    ],
    '30D': [
        { day: '01', income: 3200, expense: 1400 },
        { day: '05', income: 5100, expense: 2300 },
        { day: '10', income: 4500, expense: 1900 },
        { day: '15', income: 7200, expense: 3200 },
        { day: '20', income: 6800, expense: 2600 },
        { day: '25', income: 9200, expense: 3700 },
        { day: '30', income: 11500, expense: 4100 }
    ],
    '90D': [
        { day: 'Oct', income: 4800, expense: 2100 },
        { day: 'Nov', income: 6200, expense: 2800 },
        { day: 'Dec', income: 9800, expense: 3500 }
    ]
}

const transactions = [
    { id: 'TX-90241', name: 'Olivia Rhye', email: 'olivia@example.com', amount: 2480, method: 'Visa •••• 4242', date: 'Today, 10:42 AM', status: 'Succeeded', initials: 'OR', color: 'bg-[#E9DED0] text-[#795B42]' },
    { id: 'TX-90240', name: 'Phoenix Baker', email: 'phoenix@example.com', amount: 1890, method: 'Mastercard •••• 8821', date: 'Today, 09:18 AM', status: 'Pending', initials: 'PB', color: 'bg-[#E5E0D5] text-[#777052]' },
    { id: 'TX-90239', name: 'Lana Steiner', email: 'lana@example.com', amount: 3200, method: 'Apple Pay', date: 'Yesterday, 08:32 PM', status: 'Succeeded', initials: 'LS', color: 'bg-[#EBDDD8] text-[#95665A]' },
    { id: 'TX-90238', name: 'Demi Wilkinson', email: 'demi@example.com', amount: 760, method: 'PayPal', date: 'Yesterday, 04:15 PM', status: 'Failed', initials: 'DW', color: 'bg-[#E9E1D1] text-[#977442]' },
    { id: 'TX-90237', name: 'Candice Wu', email: 'candice@example.com', amount: 1450, method: 'Visa •••• 1032', date: 'Dec 27, 02:10 PM', status: 'Succeeded', initials: 'CW', color: 'bg-[#DDE6DF] text-[#52735D]' },
    { id: 'TX-90236', name: 'Natali Craig', email: 'natali@example.com', amount: 920, method: 'Google Pay', date: 'Dec 27, 11:30 AM', status: 'Succeeded', initials: 'NC', color: 'bg-[#E9DFD5] text-[#8C674D]' }
]

const paymentMethods = [
    { name: 'Credit Card', value: 48, color: '#98734E' },
    { name: 'Digital Wallet', value: 32, color: '#75877A' },
    { name: 'Bank Transfer', value: 20, color: '#C9A875' }
]

const gateways = [
    { name: 'Stripe', value: 98.8, color: '#98734E', latency: '124ms' },
    { name: 'PayPal', value: 96.4, color: '#75877A', latency: '186ms' },
    { name: 'Adyen', value: 99.2, color: '#BDA17A', latency: '98ms' }
]

const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 }
}

function MetricCard({ title, value, change, icon: Icon, subtitle, index }) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55, delay: index * 0.08 }}
            whileHover={{ y: -7, rotateX: 2, rotateY: -2 }}
            className="group relative overflow-hidden rounded-[26px] border border-[#E9E1D7] bg-[#FFFEFC] p-5 shadow-[0_8px_30px_rgba(71,48,29,0.035)] transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(90,61,37,0.10)]"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <div className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#B99A75]/10 blur-3xl transition-all duration-500 group-hover:bg-[#B99A75]/25" />

            <div className="relative flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-[17px] bg-[#F1E9DF] text-[#876747] transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <Icon size={21} strokeWidth={1.8} />
                </div>

                <span className="flex items-center gap-1 rounded-full bg-[#EDF2EB] px-2.5 py-1.5 text-[10px] font-bold text-[#66816A]">
                    <ArrowUpRight size={12} />
                    {change}
                </span>
            </div>

            <div className="relative mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#A69A8C]">{title}</p>
                <h3 className="mt-2 text-[27px] font-bold tracking-[-1.2px] text-[#30271F]">{value}</h3>
                <p className="mt-1 text-[10px] text-[#A69A8C]">{subtitle}</p>
            </div>

            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#A17C55] to-[#D8BD98] transition-all duration-500 group-hover:w-full" />
        </motion.div>
    )
}

function SectionTitle({ title, subtitle, action }) {
    return (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
                <h2 className="text-[17px] font-bold tracking-tight text-[#342A21]">{title}</h2>
                <p className="mt-1.5 text-[11px] text-[#A69A8C]">{subtitle}</p>
            </div>
            {action}
        </div>
    )
}

function StatusBadge({ status }) {
    const styles = {
        Succeeded: 'bg-[#EDF3EC] text-[#628066] ring-[#DCE9DA]',
        Pending: 'bg-[#F8F0E3] text-[#A17B43] ring-[#EFE1C8]',
        Failed: 'bg-[#F7EAE7] text-[#B16D61] ring-[#EFDAD5]'
    }

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9px] font-bold ring-1 ${styles[status]}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${status === 'Succeeded' ? 'bg-[#6C9872]' : status === 'Pending' ? 'bg-[#C39A54]' : 'bg-[#C77B6C]'}`} />
            {status}
        </span>
    )
}

function Panel({ children, className = '' }) {
    return (
        <section className={`rounded-[26px] border border-[#EAE2D8] bg-[#FFFEFC] p-5 shadow-[0_8px_30px_rgba(71,48,29,0.035)] sm:p-6 ${className}`}>
            {children}
        </section>
    )
}

export default function PaymentDashboardPage() {
    const [range, setRange] = useState('7D')
    const [filter, setFilter] = useState('All')
    const [search, setSearch] = useState('')
    const [showAll, setShowAll] = useState(false)
    const [showBalance, setShowBalance] = useState(true)

    const filteredTransactions = useMemo(() => {
        return transactions.filter(item => {
            const matchesFilter = filter === 'All' || item.status === filter
            const matchesSearch = `${item.name} ${item.id} ${item.email}`.toLowerCase().includes(search.toLowerCase())
            return matchesFilter && matchesSearch
        })
    }, [filter, search])

    const visibleTransactions = showAll ? filteredTransactions : filteredTransactions.slice(0, 5)

    const exportCSV = () => {
        const headers = ['Transaction ID', 'Customer', 'Email', 'Amount', 'Method', 'Date', 'Status']
        const rows = filteredTransactions.map(t => [t.id, t.name, t.email, t.amount, t.method, t.date, t.status])
        const csv = [headers, ...rows]
            .map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(','))
            .join('\n')

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'payment-transactions.csv'
        document.body.appendChild(link)
        link.click()
        link.remove()
        URL.revokeObjectURL(url)
    }

    return (
        <main className="min-h-screen space-y-6 overflow-hidden bg-[#FAF9F6] pb-10 text-[#342A21]">
            <style jsx global>{`
                @keyframes slowFloat {
                    0%, 100% { transform: translateY(0px) rotateY(-7deg) rotateX(3deg); }
                    50% { transform: translateY(-9px) rotateY(-5deg) rotateX(4deg); }
                }
                @keyframes softGlow {
                    0%, 100% { opacity: .35; transform: scale(1); }
                    50% { opacity: .7; transform: scale(1.08); }
                }
                @keyframes orbit {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .payment-float { animation: slowFloat 7s ease-in-out infinite; }
                .payment-glow { animation: softGlow 6s ease-in-out infinite; }
                .payment-grid {
                    background-image:
                        linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px);
                    background-size: 34px 34px;
                }
                .payment-scrollbar::-webkit-scrollbar { height: 5px; }
                .payment-scrollbar::-webkit-scrollbar-thumb { background: #D8C9B8; border-radius: 20px; }
            `}</style>

            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="relative isolate overflow-hidden rounded-[30px] bg-[#35251D] p-6 text-white shadow-[0_25px_70px_rgba(58,39,27,0.16)] sm:p-8 lg:p-10"
            >
                <div className="payment-grid absolute inset-0 opacity-50" />
                <div className="payment-glow absolute -right-32 -top-48 h-[470px] w-[470px] rounded-full bg-[#C39A6B]/20 blur-[100px]" />
                <div className="absolute -bottom-48 left-[28%] h-[400px] w-[400px] rounded-full bg-[#8B694A]/25 blur-[100px]" />
                <div className="absolute right-[28%] top-8 h-48 w-48 rounded-full border border-[#D9C0A0]/10" />
                <div className="absolute right-[30%] top-10 h-44 w-44 rounded-full border border-dashed border-[#D9C0A0]/15" style={{ animation: 'orbit 35s linear infinite' }} />

                <div className="relative z-10 grid gap-10 xl:grid-cols-[1.2fr_.8fr] xl:items-center">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8B995]/20 bg-white/[0.06] px-3.5 py-2 text-[10px] font-bold tracking-[0.16em] text-[#D9BD9A] backdrop-blur-xl">
                            <Sparkles size={13} />
                            FINANCIAL INTELLIGENCE
                            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#A9C49C] shadow-[0_0_10px_#A9C49C]" />
                        </div>

                        <h1 className="max-w-xl text-[34px] font-semibold leading-[1.13] tracking-[-1.7px] sm:text-[44px] lg:text-[52px]">
                            Your money.
                            <br />
                            <span className="bg-gradient-to-r from-[#D9B991] via-[#F2E1C9] to-[#B69A7A] bg-clip-text text-transparent">
                                In a new dimension.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-lg text-[12px] leading-7 text-[#C3B5A8] sm:text-[13px]">
                            A smarter perspective on your financial world. Track your performance, understand your cash flow and make every move count.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <button
                                onClick={() => document.getElementById('transactions')?.scrollIntoView({ behavior: 'smooth' })}
                                className="group flex items-center gap-3 rounded-xl bg-[#E8D5BB] px-5 py-3 text-[11px] font-bold text-[#3D2A1D] shadow-[0_8px_25px_rgba(0,0,0,.15)] transition duration-300 hover:-translate-y-1 hover:bg-[#F3E5D3]"
                            >
                                Explore transactions
                                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                            </button>

                            <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[10px] text-[#D2C5B8] backdrop-blur-xl">
                                <span className="h-2 w-2 rounded-full bg-[#A9C49C]" />
                                All systems operational
                            </span>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-6">
                            <div>
                                <p className="text-[9px] tracking-[0.15em] text-[#A99A8D]">TOTAL PROCESSED</p>
                                <p className="mt-2 text-xl font-semibold tracking-tight">$2.84M</p>
                            </div>
                            <div>
                                <p className="text-[9px] tracking-[0.15em] text-[#A99A8D]">SUCCESS RATE</p>
                                <p className="mt-2 text-xl font-semibold tracking-tight">98.42%</p>
                            </div>
                            <div>
                                <p className="text-[9px] tracking-[0.15em] text-[#A99A8D]">ACTIVE GATEWAYS</p>
                                <p className="mt-2 text-xl font-semibold tracking-tight">03 / 03</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-[390px]" style={{ perspective: '1200px' }}>
                        <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-[#C9A77D]/20 to-[#8A684A]/10 blur-3xl" />

                        <div
                            className="payment-float relative overflow-hidden rounded-[28px] border border-[#E5D1B5]/20 bg-gradient-to-br from-[#75533C] via-[#493326] to-[#30231C] p-6 shadow-[0_35px_90px_rgba(0,0,0,.4)]"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#E9D3B4]/10" />
                            <div className="absolute -right-6 -top-12 h-40 w-40 rounded-full border border-[#E9D3B4]/10" />
                            <div className="absolute bottom-[-80px] left-[-50px] h-48 w-48 rounded-full bg-[#C49A70]/10 blur-3xl" />

                            <div className="relative flex items-center justify-between">
                                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#D7C4AF]">
                                    <Wallet size={16} />
                                    TOTAL BALANCE
                                </div>
                                <button
                                    onClick={() => setShowBalance(!showBalance)}
                                    aria-label={showBalance ? 'Hide balance' : 'Show balance'}
                                    className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-[#D7C4AF] transition hover:bg-white/10"
                                >
                                    {showBalance ? <Eye size={15} /> : <EyeOff size={15} />}
                                </button>
                            </div>

                            <div className="relative mt-9">
                                <p className="text-[10px] text-[#BFAE9D]">Available balance</p>
                                <div className="mt-2 flex items-baseline gap-1.5">
                                    <h2 className="text-[38px] font-semibold tracking-[-2px] text-[#FFF9F1]">
                                        {showBalance ? '$248,560' : '•••••••'}
                                    </h2>
                                    <span className="text-sm text-[#C5AD96]">.80</span>
                                </div>

                                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#A8C49B]/15 bg-[#A8C49B]/10 px-3 py-1.5 text-[9px] font-bold text-[#B7D0AA]">
                                    <TrendingUp size={12} />
                                    +12.8% this month
                                </div>
                            </div>

                            <div className="relative mt-9 flex items-end justify-between">
                                <div>
                                    <p className="text-[9px] tracking-[0.15em] text-[#AE9C8B]">ACCOUNT HOLDER</p>
                                    <p className="mt-2 text-xs font-bold tracking-[0.13em] text-[#F1E3D3]">YOUR BUSINESS</p>
                                </div>
                                <div className="flex -space-x-2">
                                    <div className="h-8 w-8 rounded-full border-2 border-[#604431] bg-[#D8B997]" />
                                    <div className="h-8 w-8 rounded-full border-2 border-[#604431] bg-[#9DAF9A]" />
                                    <div className="h-8 w-8 rounded-full border-2 border-[#604431] bg-[#C49A86]" />
                                </div>
                            </div>

                            <div className="relative mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '72%' }}
                                    transition={{ duration: 1.5, delay: 0.4 }}
                                    className="h-full rounded-full bg-gradient-to-r from-[#B58A61] to-[#E7CBA7]"
                                />
                            </div>

                            <div className="relative mt-2 flex justify-between text-[9px] text-[#BBA895]">
                                <span>Monthly target progress</span>
                                <span>72%</span>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 }}
                            className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-[#E7D4BD]/15 bg-[#4A3628]/95 px-4 py-3 shadow-2xl backdrop-blur-xl sm:-left-6"
                        >
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A8C49B]/15 text-[#B7D0AA]">
                                <ArrowDownLeft size={18} />
                            </div>
                            <div>
                                <p className="text-[9px] text-[#BBA895]">INCOMING PAYMENT</p>
                                <p className="mt-1 text-sm font-bold text-[#FFF8EF]">+$8,420.00</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard title="Total Revenue" value="$84,254" change="+14.8%" subtitle="Compared to last month" icon={CircleDollarSign} index={0} />
                <MetricCard title="Successful Payments" value="12,486" change="+8.2%" subtitle="Payment volume this month" icon={CheckCircle2} index={1} />
                <MetricCard title="Average Transaction" value="$126.80" change="+5.4%" subtitle="Average order value" icon={CreditCard} index={2} />
                <MetricCard title="Payment Success" value="98.42%" change="+2.1%" subtitle="Across all payment gateways" icon={ShieldCheck} index={3} />
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
                <Panel>
                    <SectionTitle
                        title="Cash Flow Analytics"
                        subtitle="Revenue and outgoing payments overview"
                        action={
                            <div className="flex rounded-xl border border-[#EEE6DC] bg-[#F8F5F0] p-1">
                                {['7D', '30D', '90D'].map(item => (
                                    <button
                                        key={item}
                                        onClick={() => setRange(item)}
                                        className={`rounded-lg px-3 py-2 text-[10px] font-bold transition ${range === item ? 'bg-[#6B4B35] text-white shadow-sm' : 'text-[#A39687] hover:text-[#5B4634]'}`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        }
                    />

                    <div className="mb-6 flex flex-wrap gap-8">
                        <div>
                            <p className="text-[9px] font-bold tracking-[0.13em] text-[#A69A8C]">TOTAL INFLOW</p>
                            <p className="mt-2 text-[22px] font-bold tracking-tight text-[#382D23]">
                                $48,294 <span className="text-[10px] font-semibold text-[#718B70]">+18.4%</span>
                            </p>
                        </div>
                        <div>
                            <p className="text-[9px] font-bold tracking-[0.13em] text-[#A69A8C]">TOTAL OUTFLOW</p>
                            <p className="mt-2 text-[22px] font-bold tracking-tight text-[#382D23]">
                                $18,520 <span className="text-[10px] font-semibold text-[#B47C6E]">+4.2%</span>
                            </p>
                        </div>
                    </div>

                    <div className="h-[260px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData[range]} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#A17C55" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#A17C55" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#829486" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#829486" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid stroke="#F0EAE2" strokeDasharray="4 5" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#A69A8C', fontSize: 10 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#A69A8C', fontSize: 10 }} tickFormatter={v => `$${v / 1000}k`} />
                                <Tooltip
                                    contentStyle={{
                                        border: '1px solid #EAE1D6',
                                        borderRadius: 14,
                                        fontSize: 11,
                                        background: '#FFFEFC',
                                        boxShadow: '0 12px 30px #4A352015'
                                    }}
                                />
                                <Area type="monotone" dataKey="income" name="Revenue" stroke="#A17C55" strokeWidth={3} fill="url(#incomeGradient)" activeDot={{ r: 5, strokeWidth: 3, stroke: '#fff' }} />
                                <Area type="monotone" dataKey="expense" name="Expenses" stroke="#829486" strokeWidth={2.5} fill="url(#expenseGradient)" activeDot={{ r: 4 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-6 text-[10px] font-semibold text-[#998C7E]">
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#A17C55]" /> Revenue</span>
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#829486]" /> Expenses</span>
                    </div>
                </Panel>

                <Panel>
                    <SectionTitle title="Payment Methods" subtitle="Distribution by payment channel" />

                    <div className="relative mx-auto h-[220px] max-w-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={paymentMethods}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={91}
                                    paddingAngle={5}
                                    cornerRadius={7}
                                    stroke="none"
                                >
                                    {paymentMethods.map(item => (
                                        <Cell key={item.name} fill={item.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-[9px] font-semibold tracking-[0.15em] text-[#A69A8C]">TOTAL</span>
                            <strong className="mt-1 text-[27px] font-bold tracking-tight text-[#382D23]">100%</strong>
                            <span className="text-[9px] text-[#829486]">All channels</span>
                        </div>
                    </div>

                    <div className="mt-4 space-y-4">
                        {paymentMethods.map(item => (
                            <div key={item.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-[11px] font-semibold text-[#75695D]">
                                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
                                    {item.name}
                                </div>
                                <span className="text-xs font-bold text-[#3E3329]">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </Panel>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
                <section className="relative overflow-hidden rounded-[26px] border border-[#E7DCCE] bg-gradient-to-br from-[#F0E8DE] via-[#FFFEFC] to-[#EAEDE6] p-6 shadow-[0_12px_35px_rgba(109,87,60,0.055)]">
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#B99A75]/15 blur-3xl" />
                    <div className="relative">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-[17px] bg-[#76563D] text-[#F4E6D5] shadow-lg shadow-[#76563D]/15">
                                    <BrainCircuit size={22} />
                                </div>
                                <div>
                                    <h2 className="text-[15px] font-bold text-[#3A2D22]">AI Financial Intelligence</h2>
                                    <p className="mt-1 text-[10px] text-[#9D8D7C]">Smart insights for your business</p>
                                </div>
                            </div>
                            <span className="rounded-full border border-[#DCCAB5] bg-white/80 px-2.5 py-1.5 text-[8px] font-bold tracking-wider text-[#92704E]">DEMO INSIGHTS</span>
                        </div>

                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm backdrop-blur-xl">
                                <div className="flex items-center gap-2 text-[#92704E]">
                                    <TrendingUp size={16} />
                                    <span className="text-[9px] font-bold tracking-wider">REVENUE MOMENTUM</span>
                                </div>
                                <p className="mt-4 text-[24px] font-bold text-[#3A2D22]">+18.4%</p>
                                <p className="mt-2 text-[10px] leading-5 text-[#94877A]">Revenue is trending upward compared to the previous period.</p>
                            </div>

                            <div className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm backdrop-blur-xl">
                                <div className="flex items-center gap-2 text-[#718A75]">
                                    <Zap size={16} />
                                    <span className="text-[9px] font-bold tracking-wider">PAYMENT EFFICIENCY</span>
                                </div>
                                <p className="mt-4 text-[24px] font-bold text-[#3A2D22]">98.42%</p>
                                <p className="mt-2 text-[10px] leading-5 text-[#94877A]">Payment success is above the illustrative target of 97%.</p>
                            </div>
                        </div>

                        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#E6D9C9] bg-white/65 p-4">
                            <Sparkles size={17} className="mt-0.5 shrink-0 text-[#A17C55]" />
                            <div>
                                <p className="text-[11px] font-bold text-[#4A3829]">Recommended action</p>
                                <p className="mt-1 text-[10px] leading-5 text-[#958779]">
                                    Review failed payments and check whether alternative payment methods could improve checkout completion.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <Panel>
                    <SectionTitle
                        title="Gateway Performance"
                        subtitle="Payment provider availability and response"
                        action={
                            <span className="flex items-center gap-1.5 rounded-full bg-[#EDF3EC] px-3 py-1.5 text-[9px] font-bold text-[#66816A]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#779A78]" />
                                Operational
                            </span>
                        }
                    />

                    <div className="space-y-6">
                        {gateways.map(item => (
                            <div key={item.name}>
                                <div className="mb-2.5 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
                                        <span className="text-[11px] font-bold text-[#57483A]">{item.name}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[9px] text-[#A69A8C]">{item.latency}</span>
                                        <span className="text-[11px] font-bold text-[#44362A]">{item.value}%</span>
                                    </div>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-[#F0ECE6]">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.value}%` }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className="h-full rounded-full"
                                        style={{ background: item.color }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-7 grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-[#F6F3EE] p-4">
                            <p className="text-[9px] font-semibold tracking-wider text-[#A69A8C]">AVG. RESPONSE</p>
                            <p className="mt-2 text-xl font-bold text-[#44362A]">136ms</p>
                        </div>
                        <div className="rounded-2xl bg-[#F0F3EE] p-4">
                            <p className="text-[9px] font-semibold tracking-wider text-[#A69A8C]">UPTIME</p>
                            <p className="mt-2 text-xl font-bold text-[#718A75]">99.98%</p>
                        </div>
                    </div>
                </Panel>
            </div>

            <Panel>
                <SectionTitle
                    title="Security & Risk Monitor"
                    subtitle="Illustrative security indicators and transaction monitoring"
                    action={
                        <span className="flex items-center gap-1.5 rounded-full bg-[#EDF3EC] px-3 py-2 text-[9px] font-bold text-[#66816A]">
                            <ShieldCheck size={13} />
                            Protection active
                        </span>
                    }
                />

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="flex items-center gap-4 rounded-2xl border border-[#EEE8E0] bg-[#FAF8F4] p-4 transition hover:border-[#D9C7B1]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8EFE7] text-[#718A75]">
                            <Fingerprint size={23} />
                        </div>
                        <div>
                            <p className="text-[9px] font-semibold tracking-wider text-[#A69A8C]">SECURITY SCORE</p>
                            <p className="mt-1 text-xl font-bold text-[#403329]">96<span className="text-xs text-[#A69A8C]">/100</span></p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-[#EEE8E0] bg-[#FAF8F4] p-4 transition hover:border-[#D9C7B1]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE7DF] text-[#987653]">
                            <LockKeyhole size={22} />
                        </div>
                        <div>
                            <p className="text-[9px] font-semibold tracking-wider text-[#A69A8C]">SECURE SESSIONS</p>
                            <p className="mt-1 text-xl font-bold text-[#403329]">1,284</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-[#EEE8E0] bg-[#FAF8F4] p-4 transition hover:border-[#D9C7B1]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EBDD] text-[#AE8950]">
                            <Activity size={22} />
                        </div>
                        <div>
                            <p className="text-[9px] font-semibold tracking-wider text-[#A69A8C]">FLAGGED ACTIVITY</p>
                            <p className="mt-1 text-xl font-bold text-[#403329]">03 <span className="text-[10px] font-medium text-[#AE8950]">Review</span></p>
                        </div>
                    </div>
                </div>
            </Panel>

            <Panel>
                <div id="transactions" className="scroll-mt-6">
                    <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                        <div>
                            <div className="mb-2 flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#9B7957]" />
                                <span className="text-[9px] font-bold tracking-[0.16em] text-[#A28A72]">TRANSACTION CENTER</span>
                            </div>
                            <h2 className="text-[19px] font-bold tracking-tight text-[#382D23]">Recent Transactions</h2>
                            <p className="mt-1.5 text-[10px] text-[#A69A8C]">Track and manage your latest payment activity</p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <div className="relative min-w-[180px] flex-1 sm:flex-none">
                                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A69A8C]" />
                                <input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search transactions..."
                                    className="h-10 w-full rounded-xl border border-[#EAE2D8] bg-[#FAF8F4] pl-9 pr-3 text-[10px] text-[#44362A] outline-none transition placeholder:text-[#B4A99C] focus:border-[#B69A7A] focus:bg-white focus:ring-4 focus:ring-[#B69A7A]/10 sm:w-[210px]"
                                />
                            </div>

                            <select
                                value={filter}
                                onChange={e => setFilter(e.target.value)}
                                className="h-10 rounded-xl border border-[#EAE2D8] bg-[#FAF8F4] px-3 text-[10px] font-semibold text-[#75695D] outline-none focus:border-[#B69A7A]"
                            >
                                <option value="All">All status</option>
                                <option value="Succeeded">Succeeded</option>
                                <option value="Pending">Pending</option>
                                <option value="Failed">Failed</option>
                            </select>

                            <button
                                onClick={exportCSV}
                                className="flex h-10 items-center gap-2 rounded-xl bg-[#493426] px-4 text-[10px] font-bold text-[#F6E9D8] transition hover:-translate-y-0.5 hover:bg-[#725238]"
                            >
                                <Download size={13} />
                                Export CSV
                            </button>
                        </div>
                    </div>

                    <div className="payment-scrollbar overflow-x-auto">
                        <table className="w-full min-w-[720px] text-left">
                            <thead>
                                <tr className="border-y border-[#EEE8E0] text-[9px] font-bold uppercase tracking-[0.12em] text-[#A69A8C]">
                                    <th className="py-4 pl-2">Customer</th>
                                    <th className="py-4">Transaction ID</th>
                                    <th className="py-4">Payment method</th>
                                    <th className="py-4">Date</th>
                                    <th className="py-4">Amount</th>
                                    <th className="py-4">Status</th>
                                    <th className="py-4 text-right"> </th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence mode="popLayout">
                                    {visibleTransactions.map(item => (
                                        <motion.tr
                                            layout
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            key={item.id}
                                            className="group border-b border-[#F3EFE9] transition hover:bg-[#FAF7F2]"
                                        >
                                            <td className="py-4 pl-2">
                                                <div className="flex items-center gap-3">
                                                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-[9px] font-bold ${item.color}`}>
                                                        {item.initials}
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] font-bold text-[#57483A]">{item.name}</p>
                                                        <p className="mt-1 text-[9px] text-[#A69A8C]">{item.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="text-[10px] font-semibold text-[#8F8173]">{item.id}</td>
                                            <td className="text-[10px] text-[#8F8173]">{item.method}</td>
                                            <td className="text-[9px] text-[#A69A8C]">{item.date}</td>
                                            <td className="text-[11px] font-bold text-[#4A392B]">${item.amount.toLocaleString('en-US')}.00</td>
                                            <td><StatusBadge status={item.status} /></td>
                                            <td className="text-right">
                                                <button aria-label={`More options for ${item.id}`} className="rounded-lg p-2 text-[#B5A99C] transition hover:bg-[#F0E8DE] hover:text-[#806044]">
                                                    <MoreHorizontal size={16} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>

                        {visibleTransactions.length === 0 && (
                            <div className="py-12 text-center">
                                <Search size={22} className="mx-auto text-[#C3B5A8]" />
                                <p className="mt-3 text-xs font-semibold text-[#75695D]">No transactions found</p>
                                <p className="mt-1 text-[10px] text-[#A69A8C]">Try changing your search or filters.</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[9px] text-[#A69A8C]">
                            Showing {visibleTransactions.length} of {filteredTransactions.length} transactions
                        </p>
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="flex items-center gap-2 rounded-xl border border-[#E9E0D6] px-4 py-2.5 text-[9px] font-bold text-[#79644F] transition hover:border-[#B99A75] hover:bg-[#F7F2EB]"
                        >
                            {showAll ? 'Show less' : 'View all transactions'}
                            <ArrowRight size={12} />
                        </button>
                    </div>
                </div>
            </Panel>

            <div className="grid gap-5 md:grid-cols-2">
                <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#493326] via-[#38271E] to-[#2C211B] p-6 text-white shadow-[0_20px_45px_rgba(58,39,27,0.13)]">
                    <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-[#E8D3B9]/10" />
                    <div className="absolute -right-5 -top-9 h-36 w-36 rounded-full border border-[#E8D3B9]/10" />
                    <div className="absolute bottom-[-80px] left-[-30px] h-48 w-48 rounded-full bg-[#B28A62]/10 blur-3xl" />

                    <div className="relative flex items-center justify-between">
                        <div>
                            <p className="text-[9px] font-bold tracking-[0.17em] text-[#D2B99D]">NEXT PAYOUT</p>
                            <h3 className="mt-3 text-[28px] font-semibold tracking-tight">$12,840.00</h3>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-[#E4C7A5] backdrop-blur-xl">
                            <Landmark size={21} />
                        </div>
                    </div>

                    <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                        <div>
                            <p className="text-[9px] text-[#B7A596]">Estimated arrival</p>
                            <p className="mt-2 text-[11px] font-semibold text-[#F1E4D6]">January 02, 2027</p>
                        </div>
                        <span className="flex items-center gap-1.5 rounded-full border border-[#A8C49B]/15 bg-[#A8C49B]/10 px-3 py-2 text-[9px] font-bold text-[#B8D0AD]">
                            <Clock3 size={12} />
                            Scheduled
                        </span>
                    </div>
                </section>

                <section className="relative overflow-hidden rounded-[26px] border border-[#E5DED2] bg-gradient-to-br from-[#F1EEE7] to-[#FFFEFC] p-6 shadow-[0_12px_35px_rgba(109,87,60,0.05)]">
                    <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C5AA87]/20 blur-3xl" />

                    <div className="relative flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7A6047] text-[#F4E6D5] shadow-lg shadow-[#7A6047]/15">
                            <BarChart3 size={21} />
                        </div>
                        <div>
                            <p className="text-[9px] font-bold tracking-[0.16em] text-[#A17C55]">FINANCIAL OUTLOOK</p>
                            <h3 className="mt-1 text-[15px] font-bold text-[#3C3025]">Growth projection</h3>
                        </div>
                    </div>

                    <div className="relative mt-6 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-[9px] text-[#A69A8C]">Illustrative next-month estimate</p>
                            <p className="mt-2 text-[29px] font-bold tracking-[-1px] text-[#3C3025]">$96,420</p>
                            <p className="mt-2 text-[9px] font-bold text-[#718A75]">Potential +14.4% growth</p>
                        </div>

                        <div className="flex h-16 items-end gap-1.5">
                            {[35, 48, 42, 62, 56, 76, 68, 95].map((height, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${height}%` }}
                                    transition={{ duration: 0.7, delay: index * 0.07 }}
                                    className="w-2.5 rounded-t-md bg-gradient-to-t from-[#866344] to-[#C5A780] transition-opacity hover:opacity-70"
                                />
                            ))}
                        </div>
                    </div>
                </section>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 px-1 pb-2 text-[9px] text-[#A69A8C]">
                <p className="flex items-center gap-2">
                    <Globe2 size={13} />
                    Payment Intelligence Workspace
                </p>
                <p>Demo dashboard · Sample data · Not connected to a live payment provider</p>
            </footer>
        </main>
    )
}
