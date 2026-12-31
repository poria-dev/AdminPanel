'use client'

import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html, OrbitControls, RoundedBox, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { AnimatePresence, motion } from 'motion/react'

import {
    Activity,
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    Bell,
    BrainCircuit,
    CalendarDays,
    Check,
    CheckCircle2,
    ChevronDown,
    CircleDollarSign,
    Clock3,
    Command,
    CreditCard,
    Download,
    Eye,
    Filter,
    Gauge,
    Globe2,
    Layers3,
    MoreHorizontal,
    Package,
    Search,
    ShieldCheck,
    ShoppingBag,
    ShoppingCart,
    Sparkles,
    Target,
    TrendingUp,
    Users,
    Wallet,
    X,
    Zap,
    ChartNoAxesCombined,
    Boxes,
    MousePointer2,
    WandSparkles
} from 'lucide-react'

const stats = [
    {
        title: 'Total Revenue',
        value: '$48,294',
        change: '+12.8%',
        description: 'vs previous month',
        icon: CircleDollarSign,
        data: [28, 42, 35, 56, 48, 68, 59, 82, 72, 96],
        color: '#b18a58'
    },
    {
        title: 'Total Orders',
        value: '2,420',
        change: '+8.2%',
        description: 'vs previous month',
        icon: ShoppingCart,
        data: [38, 48, 42, 64, 52, 72, 63, 85, 76, 92],
        color: '#647b75'
    },
    {
        title: 'Average Order',
        value: '$19.95',
        change: '+5.4%',
        description: 'vs previous month',
        icon: Wallet,
        data: [25, 38, 34, 52, 46, 65, 58, 76, 70, 88],
        color: '#777b91'
    },
    {
        title: 'Customers',
        value: '8,549',
        change: '+15.3%',
        description: 'vs previous month',
        icon: Users,
        data: [22, 36, 30, 48, 58, 62, 74, 69, 88, 100],
        color: '#9a7770'
    }
]

const transactions = [
    { id: '#ORD-1024', customer: 'Sarah Johnson', initials: 'SJ', product: 'Nike Air Max 270', date: 'Dec 22, 2026', amount: 150, status: 'Completed' },
    { id: '#ORD-1023', customer: 'Michael Brown', initials: 'MB', product: 'Nike Dunk Low', date: 'Dec 21, 2026', amount: 120, status: 'Pending' },
    { id: '#ORD-1022', customer: 'Emily Davis', initials: 'ED', product: 'Nike Air Force 1', date: 'Dec 21, 2026', amount: 110, status: 'Completed' },
    { id: '#ORD-1021', customer: 'James Wilson', initials: 'JW', product: 'Nike Pegasus 41', date: 'Dec 20, 2026', amount: 140, status: 'Cancelled' },
    { id: '#ORD-1020', customer: 'Olivia Martin', initials: 'OM', product: 'Nike Metcon 9', date: 'Dec 20, 2026', amount: 135, status: 'Completed' },
    { id: '#ORD-1019', customer: 'Daniel Wilson', initials: 'DW', product: 'Nike Air Max 90', date: 'Dec 19, 2026', amount: 175, status: 'Completed' }
]

const products = [
    { name: 'Nike Air Max 270', category: 'Lifestyle', sales: 842, revenue: '$12,630', percentage: 88, initials: 'AM', color: '#e9e1d4' },
    { name: 'Nike Dunk Low', category: 'Sneakers', sales: 635, revenue: '$9,525', percentage: 72, initials: 'DK', color: '#e5e8e2' },
    { name: 'Nike Air Force 1', category: 'Lifestyle', sales: 518, revenue: '$7,770', percentage: 58, initials: 'AF', color: '#e9e5e0' },
    { name: 'Nike Pegasus 41', category: 'Running', sales: 394, revenue: '$6,120', percentage: 44, initials: 'PG', color: '#e2e5e8' }
]

const activities = [
    { title: 'New order received', description: 'Order #ORD-1025 was placed', time: '12 minutes ago', icon: ShoppingBag },
    { title: 'Payment completed', description: 'Payment of $240.00 received', time: '35 minutes ago', icon: CreditCard },
    { title: 'New customer registered', description: 'Daniel Wilson joined your store', time: '1 hour ago', icon: Users },
    { title: 'Product stock updated', description: 'Nike Air Max 270 inventory updated', time: '3 hours ago', icon: Package }
]

const weeklySales = [
    { day: 'MON', value: 42 },
    { day: 'TUE', value: 68 },
    { day: 'WED', value: 53 },
    { day: 'THU', value: 82 },
    { day: 'FRI', value: 61 },
    { day: 'SAT', value: 94 },
    { day: 'SUN', value: 73 }
]

const statusStyles = {
    Completed: 'bg-[#e9f1eb] text-[#547c60]',
    Pending: 'bg-[#f5eee2] text-[#a47b40]',
    Cancelled: 'bg-[#f3e8e6] text-[#a66b62]'
}

function Surface({ children, className = '', delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={`premium-card ${className}`}
        >
            {children}
        </motion.div>
    )
}

function SectionTitle({ eyebrow, title, description, icon: Icon }) {
    return (
        <div className="flex items-center gap-3">
            {Icon && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e9e5de] bg-[#f7f5f0] text-[#92754d]">
                    <Icon size={18} strokeWidth={1.7} />
                </div>
            )}

            <div className="min-w-0">
                <p className="text-[13px] font-bold uppercase tracking-[.2em] text-[#a49c90]">
                    {eyebrow}
                </p>
                <h2 className="mt-1 text-[17px] font-bold tracking-tight text-[#292923]">
                    {title}
                </h2>
                {description && (
                    <p className="mt-1 text-[13px] text-[#969187]">
                        {description}
                    </p>
                )}
            </div>
        </div>
    )
}

function MiniChart({ data, color }) {
    return (
        <div className="flex h-10 items-end gap-[3px]">
            {data.map((height, index) => (
                <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: .7, delay: index * .035 }}
                    className="min-w-0 flex-1 rounded-t-sm opacity-75"
                    style={{ backgroundColor: color }}
                />
            ))}
        </div>
    )
}

function StatusBadge({ status }) {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-bold ${statusStyles[status]}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {status}
        </span>
    )
}

function Mascot() {
    return (
        <div className="mascot-wrap relative mx-auto h-[350px] w-full max-w-[390px]">
            <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d6bd91]/20" />
            <div className="mascot-orbit absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#d6bd91]/30" />
            <div className="absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c4a878]/20 blur-[55px]" />

            <motion.div
                className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
                animate={{ y: [0, -13, 0], rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <svg viewBox="0 0 340 360" className="h-[330px] w-[315px] overflow-visible">
                    <defs>
                        <linearGradient id="aurexArmor" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#fff5df" />
                            <stop offset="30%" stopColor="#d8c09a" />
                            <stop offset="68%" stopColor="#a88a5d" />
                            <stop offset="100%" stopColor="#65533a" />
                        </linearGradient>
                        <linearGradient id="aurexArmorDark" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#5a625b" />
                            <stop offset="55%" stopColor="#303a36" />
                            <stop offset="100%" stopColor="#151e1b" />
                        </linearGradient>
                        <linearGradient id="aurexVisor" x1="0" y1="0" x2="0.9" y2="1">
                            <stop offset="0%" stopColor="#263c3a" />
                            <stop offset="48%" stopColor="#101b1a" />
                            <stop offset="100%" stopColor="#070d0d" />
                        </linearGradient>
                        <linearGradient id="aurexEnergy" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#fff0c8" />
                            <stop offset="45%" stopColor="#d6b77f" />
                            <stop offset="100%" stopColor="#8b6d42" />
                        </linearGradient>
                        <radialGradient id="aurexCore">
                            <stop offset="0%" stopColor="#fff9e9" />
                            <stop offset="35%" stopColor="#e9c98e" />
                            <stop offset="100%" stopColor="#987447" />
                        </radialGradient>
                        <filter id="aurexBlur"><feGaussianBlur stdDeviation="8" /></filter>
                        <filter id="aurexGlow">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                        </filter>
                    </defs>

                    <ellipse cx="170" cy="331" rx="100" ry="15" fill="#000" opacity=".3" filter="url(#aurexBlur)" />                    <ellipse cx="170" cy="323" rx="75" ry="8" fill="#d2b786" opacity=".3" />

                    <path d="M92 150 Q63 162 55 210 L69 286 Q111 315 170 315 Q229 315 271 286 L285 210 Q277 162 248 150 L222 137 L118 137Z" fill="url(#aurexArmorDark)" stroke="#d7bd91" strokeWidth="3" />
                    <path d="M108 159 L84 205 L99 271 L130 286 L143 206Z" fill="url(#aurexArmor)" stroke="#f0dfbf" strokeWidth="2" />
                    <path d="M232 159 L256 205 L241 271 L210 286 L197 206Z" fill="url(#aurexArmor)" stroke="#f0dfbf" strokeWidth="2" />
                    <path d="M128 171 Q170 188 212 171 L225 270 Q170 302 115 270Z" fill="url(#aurexArmor)" stroke="#f2dfbd" strokeWidth="2.5" />
                    <path d="M145 190 L170 204 L195 190 L205 257 Q170 277 135 257Z" fill="#6b5940" opacity=".55" />
                    <path d="M170 211 L190 231 L170 252 L150 231Z" fill="url(#aurexCore)" stroke="#fff0ce" strokeWidth="2" filter="url(#aurexGlow)" />
                    <path d="M170 219 L178 231 L170 243 L162 231Z" fill="#fff9e9" />

                    <path d="M118 72 Q120 31 170 27 Q220 31 222 72 L214 143 Q170 170 126 143Z" fill="url(#aurexArmor)" stroke="#f1dfbf" strokeWidth="3" />
                    <path d="M131 48 L112 20 L151 34Z" fill="#b99b6d" stroke="#f0dfbf" strokeWidth="2" />
                    <path d="M209 48 L228 20 L189 34Z" fill="#b99b6d" stroke="#f0dfbf" strokeWidth="2" />
                    <path d="M123 79 Q170 60 217 79 L211 127 Q170 151 129 127Z" fill="url(#aurexVisor)" stroke="#e5cda4" strokeWidth="4" />
                    <path d="M136 89 Q151 78 163 89" fill="none" stroke="#d8bd8e" strokeWidth="3" strokeLinecap="round" opacity=".8" />
                    <path d="M177 89 Q189 78 204 89" fill="none" stroke="#d8bd8e" strokeWidth="3" strokeLinecap="round" opacity=".8" />
                    <motion.g animate={{ opacity: [.65, 1, .65] }} transition={{ duration: 2.4, repeat: Infinity }}>
                        <path d="M140 105 Q151 94 163 105" fill="none" stroke="#e9d09e" strokeWidth="5" strokeLinecap="round" filter="url(#aurexGlow)" />
                        <path d="M177 105 Q189 94 200 105" fill="none" stroke="#e9d09e" strokeWidth="5" strokeLinecap="round" filter="url(#aurexGlow)" />
                        <circle cx="151" cy="106" r="3" fill="#fff4d6" />
                        <circle cx="189" cy="106" r="3" fill="#fff4d6" />
                    </motion.g>
                    <path d="M155 122 Q170 130 185 122" fill="none" stroke="#c6a878" strokeWidth="2.5" strokeLinecap="round" />

                    <path d="M105 170 Q72 161 55 190 L43 235 Q57 252 79 242 L111 204Z" fill="url(#aurexArmor)" stroke="#f0dfbf" strokeWidth="3" />
                    <path d="M235 170 Q268 161 285 190 L297 235 Q283 252 261 242 L229 204Z" fill="url(#aurexArmor)" stroke="#f0dfbf" strokeWidth="3" />
                    <path d="M49 232 L74 220 L84 238 L65 251Z" fill="#6e5a3c" />
                    <path d="M291 232 L266 220 L256 238 L275 251Z" fill="#6e5a3c" />

                    <path d="M132 145 L170 160 L208 145" fill="none" stroke="#fff0d2" strokeWidth="3" opacity=".7" />
                    <circle cx="170" cy="292" r="7" fill="#e8c991" />
                    <path d="M151 308 L170 316 L189 308" fill="none" stroke="#e5cda4" strokeWidth="2" />
                    <path d="M116 57 Q170 4 224 57" fill="none" stroke="#fff1d2" strokeWidth="2" opacity=".55" />
                    <circle cx="241" cy="64" r="5" fill="#f3d9a8" />
                    <path d="M241 48 L245 60 L257 64 L245 68 L241 80 L237 68 L225 64 L237 60Z" fill="#f3d9a8" />
                </svg>
            </motion.div>

            <motion.div className="absolute right-0 top-7 z-20 rounded-2xl border border-[#e5d0aa]/20 bg-[#202925]/90 px-4 py-3 shadow-2xl backdrop-blur-xl" animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }} transition={{ duration: 4.2, repeat: Infinity }}>
                <div className="flex items-center gap-2"><TrendingUp size={17} className="text-[#e5c895]" /><span className="text-[13px] font-extrabold text-white">+18.4%</span></div>
                <p className="mt-1 text-[13px] font-semibold text-[#aeb8ad]">Growth detected</p>
            </motion.div>

            <motion.div className="absolute bottom-12 left-0 z-20 rounded-2xl border border-[#e5d0aa]/20 bg-[#202925]/90 px-4 py-3 shadow-2xl backdrop-blur-xl" animate={{ y: [0, 8, 0], rotate: [0, -2, 0] }} transition={{ duration: 4.8, repeat: Infinity }}>
                <div className="flex items-center gap-2"><BrainCircuit size={17} className="text-[#e5c895]" /><span className="text-[13px] font-extrabold text-white">AUREX AI</span></div>
                <p className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-[#aeb8ad]"><span className="live-indicator h-1.5 w-1.5 rounded-full bg-[#9cc5a1]" /> Intelligence online</p>
            </motion.div>

            <motion.div className="absolute left-1/2 top-1 z-20 rounded-full border border-[#e7d2ac]/20 bg-white/[.08] p-2 text-[#e7d2ac] backdrop-blur-md" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
                <Sparkles size={16} />
            </motion.div>
            <div className="absolute bottom-0 left-1/2 h-6 w-52 -translate-x-1/2 rounded-full bg-[#b99b6d]/25 blur-2xl" />
        </div>
    )
}

function RevenueColumn({ value, index, total }) {
    const mesh = useRef(null)
    const height = (value / 100) * 2.65 + 0.18
    useFrame((state) => {
        if (!mesh.current) return
        mesh.current.scale.y = THREE.MathUtils.damp(mesh.current.scale.y, 1, 3.2, state.clock.getDelta())
    })
    return (
        <group position={[(index - (total - 1) / 2) * 0.68, 0, 0]}>
            <mesh ref={mesh} position={[0, height / 2, 0]} scale={[1, 0.001, 1]}>
                <boxGeometry args={[0.38, height, 0.42]} />
                <meshPhysicalMaterial color={index === total - 1 ? '#d7b77f' : '#a98a5c'} metalness={0.68} roughness={0.24} clearcoat={0.8} />
            </mesh>
            <mesh position={[0, height + 0.04, 0]}>
                <sphereGeometry args={[0.055, 16, 16]} />
                <meshBasicMaterial color="#fff0cc" />
            </mesh>
            <Html position={[0, height + 0.22, 0]} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
                <div className="rounded-md border border-[#e5d5b8] bg-[#fffdf8]/95 px-2 py-1 text-[10px] font-bold text-[#796342] shadow-lg">{value}%</div>
            </Html>
        </group>
    )
}

function RevenueScene({ values }) {
    return (
        <>
            <ambientLight intensity={1.15} />
            <directionalLight position={[4, 7, 5]} intensity={2.3} color="#fff0d2" />
            <pointLight position={[-4, 3, -3]} intensity={22} color="#b99b6d" />
            <pointLight position={[4, 2, 3]} intensity={14} color="#d9c39e" />
            <group position={[0, -0.25, 0]}>
                {values.map((value, index) => <RevenueColumn key={`${index}-${value}`} value={value} index={index} total={values.length} />)}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]}>
                    <planeGeometry args={[9, 3]} />
                    <meshStandardMaterial color="#f8f5ee" roughness={0.92} />
                </mesh>
                <gridHelper args={[9, 18, '#d8cbb5', '#ebe5da']} position={[0, 0.005, 0]} />
            </group>
            <ContactShadows position={[0, -0.02, 0]} opacity={0.28} scale={10} blur={2.5} far={4} />
            <OrbitControls enablePan={false} minDistance={5} maxDistance={10} minPolarAngle={0.65} maxPolarAngle={1.45} autoRotate autoRotateSpeed={0.45} />
        </>
    )
}

function RevenueChart({ range }) {
    const values = range === '7 days'
        ? [18, 30, 24, 42, 35, 52, 48]
        : range === '90 days'
            ? [24, 32, 29, 46, 40, 58, 52, 72, 64, 82, 74, 95]
            : [20, 35, 29, 48, 41, 63, 55, 74, 66, 88, 76, 96]

    return (
        <div className="relative w-full">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-[14px] text-[#999287]">Total revenue</p>
                    <p className="mt-1 text-2xl font-bold tracking-tight text-[#292923]">$48,294.00</p>
                </div>
                <span className="rounded-lg bg-[#eaf1eb] px-2.5 py-1.5 text-[13px] font-bold text-[#628269]">
                    <ArrowUpRight size={12} className="mr-1 inline" />12.8% Growth
                </span>
            </div>
            <div className="relative h-[270px] overflow-hidden rounded-2xl border border-[#eee8dd] bg-[radial-gradient(ellipse_at_50%_5%,#fffdf8_0%,#f5f1e8_72%,#eee8dc_100%)] sm:h-[310px]">                <div className="pointer-events-none absolute left-4 top-3 z-10 rounded-full border border-[#e6dccb] bg-white/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-[#9a805b]">3D Revenue Landscape</div>
                <Canvas camera={{ position: [5.8, 4.7, 7.2], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
                    <Suspense fallback={null}><RevenueScene values={values} /></Suspense>
                </Canvas>
                <div className="pointer-events-none absolute bottom-3 right-4 rounded-lg bg-white/75 px-2.5 py-1 text-[10px] font-medium text-[#9b907e]">Drag to rotate · Scroll to zoom</div>
            </div>
        </div>
    )
}

function DonutChart() {
    return (
        <div className="relative mx-auto h-[170px] w-[170px]">
            <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90">
                <circle cx="90" cy="90" r="65" fill="none" stroke="#eeece6" strokeWidth="16" />
                <motion.circle
                    cx="90" cy="90" r="65"
                    fill="none"
                    stroke="#a98a5c"
                    strokeWidth="16"
                    strokeDasharray="408"
                    strokeDashoffset="80"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 408 }}
                    animate={{ strokeDashoffset: 80 }}
                    transition={{ duration: 1.4 }}
                />
                <circle
                    cx="90" cy="90" r="65"
                    fill="none"
                    stroke="#718a79"
                    strokeWidth="16"
                    strokeDasharray="408"
                    strokeDashoffset="320"
                    strokeLinecap="round"
                    transform="rotate(220 90 90)"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold tracking-tight text-[#292923]">2.4K</span>
                <span className="mt-1 text-[13px] text-[#999287]">Total Orders</span>
            </div>
        </div>
    )
}

const roadmapItems = [
    { title: 'Foundation', subtitle: 'Infrastructure & data', status: 'COMPLETED', color: '#8b9b83' },
    { title: 'Expansion', subtitle: 'Scale acquisition', status: 'COMPLETED', color: '#a98a5c' },
    { title: 'Optimization', subtitle: 'Improve conversion', status: 'IN PROGRESS', color: '#c4a36f' },
    { title: 'Intelligence', subtitle: 'Predictive analytics', status: 'UP NEXT', color: '#9b927f' },
    { title: 'Leadership', subtitle: 'Market excellence', status: 'VISION', color: '#7f8d82' },
]

function RoadmapScene() {
    const curve = useMemo(() => new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 0.25, 0.15), new THREE.Vector3(-2.2, 0.55, -0.35),
        new THREE.Vector3(0, 0.35, 0.25), new THREE.Vector3(2.1, 0.7, -0.3), new THREE.Vector3(4.2, 0.45, 0.1)
    ]), [])
    const tube = useMemo(() => new THREE.TubeGeometry(curve, 100, 0.035, 10, false), [curve])
    return (
        <>
            <ambientLight intensity={1.1} />
            <directionalLight position={[2, 6, 5]} intensity={2.1} color="#fff0d5" />
            <pointLight position={[-3, 3, 2]} intensity={18} color="#c7a775" />
            <mesh geometry={tube}>
                <meshStandardMaterial color="#b89a6b" emissive="#8b6b3d" emissiveIntensity={0.3} metalness={0.65} roughness={0.3} />
            </mesh>
            {roadmapItems.map((item, index) => {
                const x = -4.2 + index * 2.1
                const z = index % 2 === 0 ? 0.15 : -0.3
                const y = [0.25, 0.55, 0.35, 0.7, 0.45][index]
                return (
                    <group key={item.title} position={[x, y, z]}>
                        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.12}>
                            <mesh position={[0, 0.15, 0]}>
                                <sphereGeometry args={[index === 2 ? 0.27 : 0.21, 32, 32]} />
                                <meshPhysicalMaterial color={item.color} metalness={0.62} roughness={0.2} clearcoat={1} emissive={item.color} emissiveIntensity={index === 2 ? 0.22 : 0.08} />
                            </mesh>
                            <mesh rotation={[Math.PI / 2, 0, 0]}>
                                <torusGeometry args={[index === 2 ? 0.39 : 0.31, 0.018, 10, 48]} />
                                <meshStandardMaterial color="#d5bc91" metalness={0.8} roughness={0.2} />
                            </mesh>
                            <mesh position={[0, -0.23, 0]}>
                                <cylinderGeometry args={[0.3, 0.38, 0.12, 32]} />
                                <meshStandardMaterial color="#d5c7af" metalness={0.45} roughness={0.35} />
                            </mesh>
                        </Float>
                        <Html position={[0, 0.85, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
                            <div className={`w-[112px] rounded-xl border px-2.5 py-2 text-center shadow-xl backdrop-blur-md ${index === 2 ? 'border-[#c6a775] bg-[#34352e] text-white' : 'border-[#e5dccd] bg-[#fffdf8]/95 text-[#34352e]'}`}>
                                <div className="text-[10px] font-extrabold">0{index + 1} · {item.status}</div>
                                <div className="mt-1 text-[12px] font-extrabold">{item.title}</div>
                                <div className={`mt-1 text-[9px] ${index === 2 ? 'text-[#d7c39f]' : 'text-[#999080]'}`}>{item.subtitle}</div>
                            </div>
                        </Html>
                    </group>
                )
            })}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]}>
                <planeGeometry args={[11, 4]} />
                <meshStandardMaterial color="#f7f3eb" roughness={0.95} />
            </mesh>
            <gridHelper args={[11, 22, '#d8cbb5', '#ebe5da']} position={[0, -0.105, 0]} />
            <ContactShadows position={[0, -0.1, 0]} opacity={0.22} scale={11} blur={2.5} far={3} />
            <OrbitControls enablePan={false} minDistance={7} maxDistance={12} minPolarAngle={0.7} maxPolarAngle={1.45} autoRotate autoRotateSpeed={0.25} />
        </>
    )
}

function WeeklyChart() {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
                <div><p className="text-[13px] text-[#999287]">Strategic milestones</p><p className="mt-1 text-[17px] font-bold text-[#292923]">AUREX Growth Roadmap</p></div>
                <span className="rounded-full bg-[#eaf1eb] px-3 py-1 text-[10px] font-bold tracking-wider text-[#63806c]">2026 — 2027</span>
            </div>
            <div className="relative h-[280px] overflow-hidden rounded-2xl border border-[#eee8dd] bg-[radial-gradient(ellipse_at_50%_5%,#fffdf8_0%,#f5f1e8_72%,#eee8dc_100%)] sm:h-[320px]">
                <div className="pointer-events-none absolute left-4 top-3 z-10 rounded-full border border-[#e6dccb] bg-white/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-[#9a805b]">Interactive 3D roadmap</div>
                <Canvas camera={{ position: [6.5, 5.4, 8.5], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
                    <Suspense fallback={null}><RoadmapScene /></Suspense>                </Canvas>
                <div className="pointer-events-none absolute bottom-3 right-4 rounded-lg bg-white/75 px-2.5 py-1 text-[10px] font-medium text-[#9b907e]">Drag to explore the roadmap</div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {roadmapItems.map((item, index) => <div key={item.title} className="rounded-xl border border-[#eee8dd] bg-[#fbfaf7] px-2.5 py-2"><div className="mb-1.5 flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} /><span className="text-[9px] font-bold text-[#9b907e]">PHASE 0{index + 1}</span></div><p className="text-[11px] font-bold text-[#39382f]">{item.title}</p><p className="mt-1 text-[9px] text-[#9b907e]">{item.status}</p></div>)}
            </div>
        </div>
    )
}

function PerformanceRing() {
    return (
        <div className="relative flex h-36 w-36 items-center justify-center">
            <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                <circle cx="80" cy="80" r="66" fill="none" stroke="#eae7e0" strokeWidth="9" />
                <motion.circle
                    cx="80" cy="80" r="66"
                    fill="none"
                    stroke="url(#performanceGradient)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray="415"
                    initial={{ strokeDashoffset: 415 }}
                    animate={{ strokeDashoffset: 415 * .18 }}
                    transition={{ duration: 1.5, delay: .4 }}
                />
                <defs>
                    <linearGradient id="performanceGradient">
                        <stop offset="0%" stopColor="#8b7553" />
                        <stop offset="100%" stopColor="#c5a77b" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute text-center">
                <p className="text-[29px] font-bold tracking-tighter text-[#292923]">82%</p>
                <p className="text-[13px] font-medium text-[#999287]">Achieved</p>
            </div>
        </div>
    )
}

export default function SalesPage() {
    const [range, setRange] = useState('30 days')
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [showAllTransactions, setShowAllTransactions] = useState(false)
    const [showNotifications, setShowNotifications] = useState(false)
    const [selectedTransaction, setSelectedTransaction] = useState(null)
    const [showAllActivity, setShowAllActivity] = useState(false)
    const [activeTab, setActiveTab] = useState('Overview')

    const filteredTransactions = useMemo(() => {
        return transactions.filter((item) => {
            const query = search.toLowerCase()
            const matchesSearch =
                item.customer.toLowerCase().includes(query) ||
                item.id.toLowerCase().includes(query) ||
                item.product.toLowerCase().includes(query)

            const matchesStatus = statusFilter === 'All' || item.status === statusFilter
            return matchesSearch && matchesStatus
        })
    }, [search, statusFilter])

    const visibleTransactions = showAllTransactions
        ? filteredTransactions
        : filteredTransactions.slice(0, 5)

    const exportReport = () => {
        const headers = ['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status']
        const rows = filteredTransactions.map((item) => [
            item.id,
            item.customer,
            item.product,
            item.date,
            `$${item.amount}`,
            item.status
        ])

        const csv = [
            headers.join(','),
            ...rows.map((row) => row.map((value) => `"${value}"`).join(','))
        ].join('\n')

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'aurex-sales-report.csv'
        link.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="sales-dashboard min-w-0 space-y-7 pb-12">
            <style jsx global>{`
            @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

            .sales-dashboard {
                --ink: #292923;
                --muted: #969187;
                --line: #eae7e0;
                --gold: #a58a61;
                color: var(--ink);
                font-family: 'Plus Jakarta Sans', sans-serif;
                font-size: 14px;
                letter-spacing: -.012em;
                text-rendering: optimizeLegibility;
                -webkit-font-smoothing: antialiased;
            }

            .sales-dashboard button,
            .sales-dashboard input,
            .sales-dashboard select {
                font: inherit;
            }

            .sales-dashboard .premium-card {
                position: relative;
                min-width: 0;
                overflow: hidden;
                border: 1px solid #eae7e0;
                border-radius: 22px;
                background: linear-gradient(145deg,#fff 0%,#fcfbf8 100%);
                box-shadow:
                    0 2px 3px rgba(255,255,255,.9) inset,
                    0 12px 30px -22px rgba(42,38,30,.2),
                    0 28px 55px -42px rgba(42,38,30,.22);
                backdrop-filter: blur(14px);
                transition: border-color .3s ease, box-shadow .3s ease, transform .3s ease;
            }

            .sales-dashboard .premium-card:hover {
                border-color: #dcd5c9;
                box-shadow:
                    0 2px 3px rgba(255,255,255,.9) inset,
                    0 18px 35px -22px rgba(42,38,30,.2),
                    0 30px 60px -42px rgba(42,38,30,.25);
            }

            .sales-dashboard .premium-card:focus-within {
                border-color: #c6ad83;
                box-shadow: 0 0 0 4px rgba(181,151,105,.09), 0 24px 55px -38px rgba(42,38,30,.3);
            }

            .sales-dashboard .premium-hero {
                background:
                    radial-gradient(ellipse at 85% 0%,rgba(179,151,108,.2),transparent 38%),
                    radial-gradient(ellipse at 10% 100%,rgba(120,130,117,.13),transparent 38%),
                    linear-gradient(120deg,#292a25 0%,#34342e 55%,#414038 100%);
                box-shadow: 0 22px 50px -30px rgba(25,25,20,.5);
            }

            .sales-dashboard .premium-hero::after {
                content: "";
                position: absolute;
                inset: 0;
                pointer-events: none;
                background: radial-gradient(circle at 72% 45%, rgba(218,190,143,.12), transparent 28%);
            }

            .sales-dashboard .hero-grid {
                background-image:
                    linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),
                    linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);
                background-size: 34px 34px;
                mask-image: linear-gradient(to bottom,black,transparent);
            }

            .sales-dashboard .gold-text {
                background: linear-gradient(110deg,#e7d4b1,#b99a69,#e1d0b1);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }

            .sales-dashboard .gold-button {
                background: linear-gradient(135deg,#c1a477,#9c7d50);
                box-shadow: 0 8px 20px -10px rgba(179,145,94,.8),inset 0 1px 1px rgba(255,255,255,.35);
                transition: .25s ease;
            }

            .sales-dashboard .gold-button:hover {
                transform: translateY(-2px);
                filter: brightness(1.08);
            }

            .sales-dashboard .soft-input {
                background: #f7f6f2;
                border: 1px solid #ebe8e1;
                outline: none;
                transition: border-color .2s ease,box-shadow .2s ease;
            }

            .sales-dashboard .soft-input:focus {
                border-color: #b7a17c;
                box-shadow: 0 0 0 3px rgba(183,161,124,.12);
            }

            .sales-dashboard .table-row {
                transition: background .2s ease;
            }

            .sales-dashboard .table-row:hover {
                background: #f8f7f3;
            }

            .sales-dashboard .live-indicator {
                animation: aurexPulse 2s infinite;
            }

            .sales-dashboard .float-element {
                animation: aurexFloat 7s ease-in-out infinite;
            }

            .sales-dashboard .mascot-orbit {
                animation: orbitSpin 22s linear infinite;
            }

            .sales-dashboard .metric-glow {
                background: radial-gradient(circle, rgba(197,170,126,.22), transparent 68%);
            }

            .sales-dashboard .chart-grid line {
                stroke: #e9e5dc;
                stroke-dasharray: 3 6;
            }

            .sales-dashboard .insight-card {
                background: linear-gradient(145deg, #fffefa, #f7f5ef);
                box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 12px 30px -25px rgba(45,39,29,.28);
            }

            .sales-dashboard .section-kicker {
                font-size: 11px;
                letter-spacing: .19em;
            }

            @keyframes aurexPulse {
                0%,100% { opacity: 1; }
                50% { opacity: .4; }
            }

            @keyframes aurexFloat {
                0%,100% { transform: translateY(0); }
                50% { transform: translateY(-9px); }
            }

            @keyframes orbitSpin {
                from { transform: translate(-50%,-50%) rotate(0deg); }
                to { transform: translate(-50%,-50%) rotate(360deg); }
            }

            .sales-dashboard .custom-scrollbar::-webkit-scrollbar {
                width: 5px;
                height: 5px;
            }

            .sales-dashboard .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #d9d3c8;
                border-radius: 20px;
            }

            @media (prefers-reduced-motion: reduce) {
                .sales-dashboard *,
                .sales-dashboard *::before,
                .sales-dashboard *::after {
                    animation-duration: .01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: .01ms !important;
                }
            }
        `}</style>

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-[14px] font-bold uppercase tracking-[.17em] text-[#a29b90]">
                        <LayoutDashboardIcon />
                        Workspace
                        <span className="text-[#d1ccc2]">/</span>
                        <span className="text-[#766e60]">Sales</span>
                    </div>

                    <h1 className="text-2xl font-extrabold tracking-tight text-[#292923] sm:text-[30px]">
                        Sales Overview
                    </h1>

                    <p className="mt-1.5 text-xs text-[#969187]">
                        Your business performance, intelligently presented.
                    </p>
                </div>

                <div className="relative flex items-center gap-2">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#eae7e0] bg-white text-[#777166] transition hover:border-[#cfc4b2] hover:text-[#987b50]"
                    >
                        <Bell size={17} />
                        <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#b58d58]" />
                    </button>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: 8, scale: .97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8, scale: .97 }}
                                className="absolute right-0 top-12 z-50 w-[290px] rounded-2xl border border-[#eae7e0] bg-white p-4 shadow-2xl"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-bold">Notifications</p>
                                    <button
                                        onClick={() => setShowNotifications(false)}
                                        className="text-[#999287] hover:text-[#292923]"
                                    >
                                        <X size={15} />
                                    </button>
                                </div>

                                <div className="mt-4 space-y-4">
                                    <div className="flex gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eee8dc] text-[#92754d]">
                                            <ShoppingBag size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold">New order received</p>
                                            <p className="mt-1 text-[14px] text-[#999287]">
                                                Order #ORD-1025 · 12 min ago
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e6ece7] text-[#63806c]">
                                            <CreditCard size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold">Payment completed</p>
                                            <p className="mt-1 text-[14px] text-[#999287]">
                                                $240 received · 35 min ago
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button
                        onClick={exportReport}
                        className="gold-button flex h-10 items-center gap-2 rounded-xl px-4 text-[13px] font-bold text-white"
                    >
                        <Download size={14} />
                        Export Report
                    </button>
                </div>
            </div>

            <motion.section
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}
                className="premium-hero relative overflow-hidden rounded-[28px] p-6 text-white sm:p-8 lg:p-9"
            >
                <div className="hero-grid pointer-events-none absolute inset-0" />
                <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#b99b6d]/10 blur-[80px]" />

                <div className="relative z-10 grid gap-3 lg:grid-cols-[1fr_340px] xl:items-center">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.06] px-3 py-1.5 text-[13px] font-bold uppercase tracking-[.18em] text-[#d5c6a9]">
                            <span className="live-indicator h-1.5 w-1.5 rounded-full bg-[#c4a878]" />
                            AUREX Intelligence System
                        </div>

                        <p className="mt-7 text-[14px] font-bold tracking-[.23em] text-[#aaa99f]">
                            YOUR BUSINESS. YOUR ADVANTAGE.
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
                            Think smarter.
                            <span className="gold-text mt-1 block">Grow faster.</span>
                        </h2>

                        <p className="mt-4 max-w-lg text-xs leading-7 text-[#b8b6ad] sm:text-sm">
                            Meet your intelligent business companion. Monitor performance,
                            discover hidden opportunities and turn your data into meaningful decisions.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <button
                                onClick={() => document.getElementById('sales-analytics')?.scrollIntoView({ behavior: 'smooth' })}
                                className="flex h-10 items-center gap-2 rounded-xl bg-[#e8dfd0] px-4 text-[13px] font-extrabold text-[#38342d] transition hover:bg-white"
                            >
                                Explore Analytics
                                <ArrowUpRight size={14} />
                            </button>

                            <div className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-4 text-[14px] text-[#d2d0c8]">
                                <CalendarDays size={14} />
                                December 2026
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {[
                                { label: 'Store Status', value: 'Operational', icon: ShieldCheck },
                                { label: "Today's Revenue", value: '$2,840', icon: Wallet },
                                { label: 'Orders Today', value: '128 Orders', icon: ShoppingCart },
                                { label: 'Conversion Rate', value: '4.82%', icon: Target }
                            ].map((item, index) => {
                                const Icon = item.icon

                                return (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: .4 + index * .08 }}
                                        className="rounded-xl border border-white/[.08] bg-white/[.045] p-3 backdrop-blur-sm"
                                    >
                                        <div className="flex items-center gap-2 text-[#c4b18e]">
                                            <Icon size={13} />
                                            <span className="text-[14px] text-[#aaa99f]">{item.label}</span>
                                        </div>
                                        <p className="mt-3 text-xs font-bold text-[#f2f0e9]">{item.value}</p>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="relative hidden lg:block">
                        <Mascot />
                    </div>
                </div>
            </motion.section>

            <section>
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <SectionTitle
                        eyebrow="PERFORMANCE"
                        title="Business Overview"
                        description="A clear picture of your store performance."
                        icon={Activity}
                    />

                    <div className="flex items-center gap-2 rounded-full border border-[#eae7e0] bg-white px-3 py-1.5">
                        <span className="live-indicator h-1.5 w-1.5 rounded-full bg-[#688b70]" />
                        <span className="text-[13px] font-bold text-[#77766c]">Live overview</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((item, index) => {
                        const Icon = item.icon

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * .08, duration: .6 }}
                                whileHover={{ y: -5 }}
                                className="premium-card p-5"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-[13px] font-bold text-[#898478]">{item.title}</p>
                                    <div
                                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                                        style={{ color: item.color, backgroundColor: `${item.color}15` }}
                                    >
                                        <Icon size={19} strokeWidth={1.7} />
                                    </div>
                                </div>

                                <h3 className="mt-6 text-[29px] font-extrabold tracking-tight text-[#292923]">
                                    {item.value}
                                </h3>

                                <div className="mt-2 flex items-center gap-2">
                                    <span className="flex items-center gap-0.5 rounded-md bg-[#eaf1eb] px-2 py-1 text-[13px] font-extrabold text-[#628269]">
                                        <ArrowUpRight size={12} />
                                        {item.change}
                                    </span>
                                    <span className="text-[13px] text-[#aaa499]">{item.description}</span>
                                </div>

                                <div className="mt-5 flex items-end justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                        <p className="mb-2 text-[13px] text-[#aaa499]">Performance trend</p>
                                        <div className="h-1.5 overflow-hidden rounded-full bg-[#eeece6]">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${item.data[9]}%` }}
                                                transition={{ duration: 1, delay: .3 + index * .1 }}
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: item.color }}
                                            />
                                        </div>
                                    </div>

                                    <div className="w-[75px] shrink-0">
                                        <MiniChart data={item.data} color={item.color} />
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </section>

            <section id="sales-analytics" className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">
                <Surface className="min-w-0 p-5 sm:p-6" delay={.15}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <SectionTitle
                            eyebrow="REVENUE INTELLIGENCE"
                            title="Revenue Analytics"
                            description="Understand your sales performance over time."
                            icon={TrendingUp}
                        />

                        <select
                            value={range}
                            onChange={(event) => setRange(event.target.value)}
                            className="soft-input h-9 rounded-lg px-3 text-[14px] font-bold text-[#716c61]"
                        >
                            <option value="7 days">Last 7 days</option>
                            <option value="30 days">Last 30 days</option>
                            <option value="90 days">Last 90 days</option>
                        </select>
                    </div>

                    <div className="mt-6 min-w-0 rounded-xl border border-[#eeece6] bg-[#fdfcf9] p-3 sm:p-4">
                        <RevenueChart range={range} />
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#eeece6] pt-5">
                        <div>
                            <p className="text-[13px] text-[#999287]">Total Revenue</p>
                            <p className="mt-2 text-lg font-extrabold text-[#292923]">$48,294</p>
                            <p className="mt-1 text-[13px] font-bold text-[#65866c]">+12.8% growth</p>
                        </div>
                        <div>
                            <p className="text-[13px] text-[#999287]">Previous Period</p>
                            <p className="mt-2 text-lg font-extrabold text-[#292923]">$42,810</p>
                            <p className="mt-1 text-[13px] text-[#999287]">Last month</p>
                        </div>
                        <div>
                            <p className="text-[13px] text-[#999287]">Growth Rate</p>
                            <p className="mt-2 text-lg font-extrabold text-[#66836b]">+12.8%</p>
                            <p className="mt-1 text-[13px] text-[#999287]">Monthly growth</p>
                        </div>
                    </div>
                </Surface>

                <Surface className="p-5 sm:p-6" delay={.25}>
                    <div className="flex items-center justify-between">
                        <SectionTitle
                            eyebrow="MONTHLY OBJECTIVE"
                            title="Sales Target"
                            description="Your monthly revenue goal."
                            icon={Target}
                        />
                        <span className="rounded-lg bg-[#f3f0e9] px-2.5 py-1.5 text-[13px] font-bold text-[#897653]">
                            December
                        </span>
                    </div>

                    <div className="mt-5 flex flex-col items-center">
                        <PerformanceRing />
                        <p className="mt-3 text-[13px] font-semibold text-[#8e887d]">Target achievement</p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-[#eeece6] pt-5">
                        <div className="flex items-center justify-between">
                            <span className="text-[14px] text-[#999287]">Revenue achieved</span>
                            <span className="text-xs font-bold text-[#292923]">$48,294</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-[14px] text-[#999287]">Monthly target</span>
                            <span className="text-xs font-bold text-[#292923]">$59,000</span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-[#eeece6]">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '82%' }}
                                transition={{ duration: 1.3, delay: .4 }}
                                className="h-full rounded-full bg-gradient-to-r from-[#8d7653] to-[#c3a77c]"
                            />
                        </div>

                        <p className="text-center text-[14px] text-[#999287]">
                            <span className="font-bold text-[#897653]">$10,706</span>
                            {' '}remaining to reach your goal
                        </p>
                    </div>
                </Surface>
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">
                <Surface className="min-w-0 p-5 sm:p-6" delay={.3}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <SectionTitle
                            eyebrow="WEEKLY PERFORMANCE"
                            title="Orders Activity"
                            description="Track your order volume throughout the week."
                            icon={ChartNoAxesCombined}
                        />
                        <span className="rounded-lg bg-[#f3f0e9] px-3 py-1.5 text-[13px] font-bold text-[#897653]">
                            This week
                        </span>
                    </div>

                    <div className="mt-5 min-w-0">
                        <WeeklyChart />
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#eeece6] pt-4">
                        <div>
                            <p className="text-[13px] text-[#999287]">Weekly orders</p>
                            <p className="mt-1 text-xl font-extrabold text-[#292923]">1,284</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[13px] text-[#999287]">Compared to last week</p>
                            <p className="mt-1 flex items-center justify-end gap-1 text-xs font-bold text-[#65866c]">
                                <ArrowUpRight size={13} /> 16.8%
                            </p>
                        </div>
                    </div>
                </Surface>

                <Surface className="p-5 sm:p-6" delay={.35}>
                    <SectionTitle
                        eyebrow="ORDER DISTRIBUTION"
                        title="Order Statistics"
                        description="A breakdown of your order statuses."
                        icon={Layers3}
                    />

                    <div className="mt-5 grid items-center gap-4 sm:grid-cols-[180px_1fr]">
                        <DonutChart />

                        <div className="space-y-4">
                            {[
                                { label: 'Completed', value: '1,842', percentage: '76%', color: '#a98a5c' },
                                { label: 'Pending', value: '386', percentage: '16%', color: '#718a79' },
                                { label: 'Cancelled', value: '192', percentage: '8%', color: '#c5a39a' }
                            ].map((item) => (
                                <div key={item.label}>
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2">
                                            <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
                                            <span className="text-[14px] font-semibold text-[#777166]">{item.label}</span>
                                        </div>

                                        <div className="text-right">
                                            <span className="text-[13px] font-extrabold text-[#39372f]">{item.value}</span>
                                            <span className="ml-2 text-[13px] text-[#aaa397]">{item.percentage}</span>
                                        </div>
                                    </div>

                                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eeece6]">
                                        <div className="h-full rounded-full" style={{ width: item.percentage, background: item.color }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Surface>
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">
                <Surface className="p-5 sm:p-6" delay={.4}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <SectionTitle
                            eyebrow="PRODUCT PERFORMANCE"
                            title="Top Selling Products"
                            description="Products generating the most revenue."
                            icon={Package}
                        />

                        <button className="flex items-center gap-1 text-[14px] font-bold text-[#987b50] transition hover:text-[#5f4b30]">
                            View all <ArrowRight size={13} />
                        </button>
                    </div>

                    <div className="mt-6 space-y-5">
                        {products.map((product, index) => (
                            <motion.div
                                key={product.name}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: .35 + index * .08 }}
                                className="flex items-center gap-3"
                            >
                                <div
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-[#716958]"
                                    style={{ backgroundColor: product.color }}
                                >
                                    {product.initials}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="truncate text-[13px] font-bold text-[#39372f]">{product.name}</p>
                                            <p className="mt-1 text-[13px] text-[#a19a8e]">
                                                {product.category} · {product.sales} sales
                                            </p>
                                        </div>

                                        <p className="text-[13px] font-bold text-[#39372f]">{product.revenue}</p>
                                    </div>

                                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#eeece6]">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${product.percentage}%` }}
                                            transition={{ duration: 1, delay: .5 + index * .1 }}
                                            className="h-full rounded-full bg-gradient-to-r from-[#a28a63] to-[#c5b18f]"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Surface>

                <Surface className="p-5 sm:p-6" delay={.45}>
                    <div className="flex items-center justify-between">
                        <SectionTitle
                            eyebrow="RECENT UPDATES"
                            title="Activity Timeline"
                            description="What's happening in your store."
                            icon={Clock3}
                        />

                        <button
                            onClick={() => setShowAllActivity(!showAllActivity)}
                            className="rounded-lg p-2 text-[#999287] transition hover:bg-[#f4f2ed]"
                        >
                            <MoreHorizontal size={18} />
                        </button>
                    </div>

                    <div className="mt-6 space-y-5">
                        {(showAllActivity ? activities : activities.slice(0, 3)).map((activity, index) => {
                            const Icon = activity.icon

                            return (
                                <motion.div
                                    key={activity.title}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: .4 + index * .08 }}
                                    className="relative flex gap-3"
                                >
                                    {index !== (showAllActivity ? activities.length : 3) - 1 && (
                                        <div className="absolute bottom-[-18px] left-[17px] top-10 w-px bg-[#ece9e2]" />
                                    )}

                                    <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eeeae2] text-[#92754d]">
                                        <Icon size={16} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-[13px] font-bold text-[#39372f]">{activity.title}</p>
                                        <p className="mt-1 text-[13px] text-[#999287]">{activity.description}</p>
                                        <p className="mt-2 text-[13px] font-semibold text-[#b0a99d]">{activity.time}</p>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </Surface>
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[1.25fr_.75fr]">
                <Surface className="p-5 sm:p-6" delay={.42}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <SectionTitle
                            eyebrow="CUSTOMER JOURNEY"
                            title="Conversion Funnel"
                            description="Understand how visitors become paying customers."
                            icon={MousePointer2}
                        />

                        <span className="rounded-full border border-[#eae7e0] bg-white px-3 py-1.5 text-[11px] font-bold text-[#8b795a]">
                            This month
                        </span>
                    </div>

                    <div className="mt-7 space-y-5">
                        {[
                            { label: "Store visitors", value: "42,860", width: "100%", rate: "100%", color: "#d9d2c4" },
                            { label: "Product views", value: "28,940", width: "76%", rate: "67.5%", color: "#b9a17b" },
                            { label: "Added to cart", value: "12,480", width: "52%", rate: "29.1%", color: "#8c9a88" },
                            { label: "Checkout started", value: "6,820", width: "35%", rate: "15.9%", color: "#78877e" },
                            { label: "Orders completed", value: "2,420", width: "22%", rate: "5.6%", color: "#a58a61" }
                        ].map((step, index) => (
                            <div key={step.label}>
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f2f0e9] text-[10px] font-extrabold text-[#897653]">
                                            0{index + 1}
                                        </span>
                                        <span className="text-[13px] font-bold text-[#4a473f]">{step.label}</span>
                                    </div>

                                    <div className="text-right">
                                        <span className="text-[13px] font-extrabold text-[#39372f]">{step.value}</span>
                                        <span className="ml-2 text-[11px] font-semibold text-[#9b9488]">{step.rate}</span>
                                    </div>
                                </div>

                                <div className="h-3 overflow-hidden rounded-full bg-[#efede7]">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: step.width }}
                                        transition={{ duration: 1, delay: .45 + index * .1 }}
                                        className="h-full rounded-full"
                                        style={{ background: `linear-gradient(90deg, ${step.color}, #d6c6a8)` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#e9e4d9] bg-[#f8f6f1] p-4">
                        <div>
                            <p className="text-[11px] font-semibold text-[#918a7e]">Overall conversion rate</p>
                            <p className="mt-1 text-2xl font-extrabold text-[#34352e]">5.64%</p>
                        </div>

                        <div className="rounded-xl bg-[#e8eee8] px-3 py-2 text-[12px] font-extrabold text-[#64806a]">
                            <ArrowUpRight size={14} className="mr-1 inline" />
                            +0.8%
                        </div>
                    </div>
                </Surface>

                <Surface className="p-5 sm:p-6" delay={.48}>
                    <SectionTitle
                        eyebrow="PREDICTIVE ANALYTICS"
                        title="Revenue Forecast"
                        description="A forward-looking view of your store."
                        icon={WandSparkles}
                    />

                    <div className="mt-6 rounded-2xl bg-[#292d28] p-5 text-white">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold tracking-wide text-[#c9c1ae]">Projected next month</span>
                            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#e2c99e]">AI MODEL</span>
                        </div>

                        <p className="mt-3 text-3xl font-extrabold tracking-tight">$54,820</p>

                        <p className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-[#a9c5aa]">
                            <TrendingUp size={14} />
                            +13.5% expected growth
                        </p>

                        <svg viewBox="0 0 320 105" className="mt-5 h-auto w-full">
                            <defs>
                                <linearGradient id="forecastArea" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#d7bd8e" stopOpacity=".35" />
                                    <stop offset="100%" stopColor="#d7bd8e" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            <path
                                d="M4 82 C35 75 42 57 70 63 S112 72 140 48 S184 55 210 35 S255 40 316 8 L316 102 L4 102Z"
                                fill="url(#forecastArea)"
                            />

                            <path
                                d="M4 82 C35 75 42 57 70 63 S112 72 140 48 S184 55 210 35 S255 40 316 8"
                                fill="none"
                                stroke="#dfc596"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeDasharray="5 5"
                            />

                            <circle cx="316" cy="8" r="5" fill="#fff1d2" />
                        </svg>

                        <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#a8a99d]">
                            <span>W1</span>
                            <span>W2</span>
                            <span>W3</span>
                            <span>W4</span>
                        </div>
                    </div>

                    <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between border-b border-[#eeece6] pb-3">
                            <span className="text-[12px] text-[#898478]">Forecast confidence</span>
                            <span className="text-[13px] font-extrabold text-[#4c6854]">87.4%</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-[12px] text-[#898478]">Expected orders</span>
                            <span className="text-[13px] font-extrabold text-[#39372f]">2,760</span>
                        </div>
                    </div>
                </Surface>
            </section>

            <Surface className="p-5 sm:p-6" delay={.5}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <SectionTitle
                        eyebrow="INTELLIGENCE CENTER"
                        title="AI Business Insights"
                        description="Automated observations based on your store performance."
                        icon={BrainCircuit}
                    />

                    <span className="flex items-center gap-1.5 rounded-full border border-[#e8dfd0] bg-[#f8f5ef] px-3 py-1.5 text-[13px] font-extrabold text-[#987b50]">
                        <Sparkles size={12} />
                        AI POWERED
                    </span>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-3">
                    {[
                        {
                            icon: TrendingUp,
                            label: 'Revenue Opportunity',
                            title: 'Strong sales momentum',
                            text: 'Your revenue is trending upward. Maintaining current product availability may help sustain this momentum.',
                            tag: '+12.8%',
                            color: '#68836e'
                        },
                        {
                            icon: Users,
                            label: 'Customer Behavior',
                            title: 'Customer growth detected',
                            text: 'Your customer base has expanded compared with the previous period. Review repeat purchase activity.',
                            tag: '+15.3%',
                            color: '#927b59'
                        },
                        {
                            icon: Package,
                            label: 'Inventory Insight',
                            title: 'Review popular products',
                            text: 'Your best-selling products account for a significant portion of current revenue. Monitor their stock levels.',
                            tag: 'Priority',
                            color: '#7c8195'
                        }
                    ].map((item) => {
                        const Icon = item.icon

                        return (
                            <motion.div
                                key={item.title}
                                whileHover={{ y: -4 }}
                                className="insight-card rounded-2xl border border-[#eeece6] p-4"
                            >
                                <div className="flex items-center justify-between">
                                    <div
                                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                                        style={{ backgroundColor: `${item.color}15`, color: item.color }}
                                    >
                                        <Icon size={18} />
                                    </div>

                                    <span
                                        className="rounded-lg bg-white px-2 py-1 text-[13px] font-extrabold"
                                        style={{ color: item.color }}
                                    >
                                        {item.tag}
                                    </span>
                                </div>

                                <p className="mt-4 text-[13px] font-extrabold uppercase tracking-wider text-[#aaa397]">
                                    {item.label}
                                </p>

                                <h3 className="mt-2 text-[14px] font-extrabold text-[#39372f]">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-[14px] leading-6 text-[#8f897e]">
                                    {item.text}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>
            </Surface>

            <Surface className="min-w-0 p-5 sm:p-6" delay={.55}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <SectionTitle
                        eyebrow="ORDER MANAGEMENT"
                        title="Recent Transactions"
                        description="Monitor and manage your latest orders."
                        icon={ShoppingBag}
                    />

                    <button
                        onClick={exportReport}
                        className="flex items-center gap-2 rounded-lg border border-[#eae7e0] bg-white px-3 py-2 text-[14px] font-bold text-[#777166] transition hover:border-[#c9b99f] hover:text-[#92754d]"
                    >
                        <Download size={13} />
                        Download CSV
                    </button>
                </div>

                <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="relative w-full lg:max-w-[300px]">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa397]" />

                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search orders, customers..."
                            className="soft-input h-10 w-full rounded-xl pl-9 pr-3 text-[14px] text-[#39372f] placeholder:text-[#aaa397]"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-2 text-[14px] text-[#999287]">
                            <Filter size={13} />
                            Filter:
                        </div>

                        {['All', 'Completed', 'Pending', 'Cancelled'].map((status) => (
                            <button
                                key={status}
                                onClick={() => {
                                    setStatusFilter(status)
                                    setShowAllTransactions(false)
                                }}
                                className={`rounded-lg px-3 py-2 text-[13px] font-bold transition ${statusFilter === status
                                        ? 'bg-[#33342d] text-white shadow-sm'
                                        : 'border border-[#eae7e0] bg-white text-[#898276] hover:border-[#cfc4b2]'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="custom-scrollbar mt-5 overflow-x-auto">
                    <table className="w-full min-w-[680px] border-collapse text-left">
                        <thead>
                            <tr className="border-b border-[#eeece6]">
                                {['ORDER ID', 'CUSTOMER', 'PRODUCT', 'DATE', 'AMOUNT', 'STATUS', ''].map((heading, index) => (
                                    <th
                                        key={`${heading}-${index}`}
                                        className="pb-3 pr-4 text-[13px] font-extrabold tracking-[.12em] text-[#aaa397]"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {visibleTransactions.map((item, index) => (
                                <motion.tr
                                    key={item.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * .04 }}
                                    className="table-row border-b border-[#f0eee9] last:border-0"
                                >
                                    <td className="py-4 pr-4 text-[14px] font-extrabold text-[#8e7958]">
                                        {item.id}
                                    </td>

                                    <td className="py-4 pr-4">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eeeae2] text-[13px] font-extrabold text-[#81745f]">
                                                {item.initials}
                                            </div>

                                            <span className="text-[14px] font-bold text-[#454239]">
                                                {item.customer}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-4 pr-4 text-[14px] text-[#777166]">{item.product}</td>
                                    <td className="py-4 pr-4 text-[14px] text-[#999287]">{item.date}</td>
                                    <td className="py-4 pr-4 text-[14px] font-extrabold text-[#39372f]">
                                        ${item.amount.toFixed(2)}
                                    </td>
                                    <td className="py-4 pr-4">
                                        <StatusBadge status={item.status} />
                                    </td>

                                    <td className="py-4 text-right">
                                        <button
                                            onClick={() => setSelectedTransaction(item)}
                                            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#aaa397] transition hover:bg-[#eeeae2] hover:text-[#6f6048]"
                                        >
                                            <Eye size={15} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>

                    {visibleTransactions.length === 0 && (
                        <div className="py-12 text-center">
                            <Search className="mx-auto text-[#c2bbaf]" size={24} />
                            <p className="mt-3 text-xs font-bold text-[#777166]">No transactions found</p>
                            <p className="mt-1 text-[14px] text-[#aaa397]">
                                Try changing your search or filters.
                            </p>
                        </div>
                    )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#eeece6] pt-4">
                    <p className="text-[13px] text-[#aaa397]">
                        Showing {visibleTransactions.length} of {filteredTransactions.length} transactions
                    </p>

                    <button
                        onClick={() => setShowAllTransactions(!showAllTransactions)}
                        className="flex items-center gap-2 rounded-lg border border-[#eae7e0] px-3 py-2 text-[14px] font-bold text-[#81745f] transition hover:border-[#c9b99f] hover:bg-[#faf9f6]"
                    >
                        {showAllTransactions ? 'Show less' : 'View all transactions'}
                        <ArrowRight size={13} className={showAllTransactions ? 'rotate-180' : ''} />
                    </button>
                </div>
            </Surface>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eae7e0] pt-5">
                <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#34352e] text-[#d1bb94]">
                        <Command size={13} />
                    </div>

                    <span className="text-[14px] font-extrabold tracking-wide text-[#777166]">
                        AUREX
                    </span>

                    <span className="text-[13px] text-[#aaa397]">
                        Business Intelligence
                    </span>
                </div>

                <div className="flex items-center gap-4 text-[13px] text-[#aaa397]">
                    <span className="flex items-center gap-1.5">
                        <ShieldCheck size={12} />
                        Secure workspace
                    </span>

                    <span>Version 3.0</span>
                </div>
            </div>

            <AnimatePresence>
                {selectedTransaction && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedTransaction(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171713]/40 p-4 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: .96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: .96 }}
                            onClick={(event) => event.stopPropagation()}
                            className="w-full max-w-md rounded-[24px] border border-[#eae7e0] bg-[#fffefa] p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-[13px] font-extrabold uppercase tracking-[.18em] text-[#a58a61]">
                                        Transaction details
                                    </p>

                                    <h3 className="mt-2 text-lg font-extrabold text-[#292923]">
                                        {selectedTransaction.id}
                                    </h3>
                                </div>

                                <button
                                    onClick={() => setSelectedTransaction(null)}
                                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2f0eb] text-[#777166] transition hover:bg-[#e9e5dc]"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="mt-6 rounded-2xl border border-[#eeece6] bg-[#f9f8f4] p-4">
                                <p className="text-[14px] text-[#999287]">Order amount</p>

                                <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#292923]">
                                    ${selectedTransaction.amount.toFixed(2)}
                                </p>

                                <div className="mt-3">
                                    <StatusBadge status={selectedTransaction.status} />
                                </div>
                            </div>

                            <div className="mt-5 space-y-4">
                                {[
                                    ['Customer', selectedTransaction.customer],
                                    ['Product', selectedTransaction.product],
                                    ['Order date', selectedTransaction.date],
                                    ['Order ID', selectedTransaction.id]
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between gap-3 border-b border-[#eeece6] pb-3 last:border-0"
                                    >
                                        <span className="text-[14px] text-[#999287]">{label}</span>
                                        <span className="text-right text-[14px] font-bold text-[#49463e]">{value}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setSelectedTransaction(null)}
                                className="gold-button mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-xl text-[13px] font-bold text-white"
                            >
                                <Check size={14} />
                                Done
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

function LayoutDashboardIcon() {
    return <Command size={13} />
}