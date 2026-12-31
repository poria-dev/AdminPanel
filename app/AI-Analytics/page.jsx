
'use client'

import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
    ContactShadows,
    Environment,
    Float,
    Sparkles,
    RoundedBox,
    MeshReflectorMaterial
} from '@react-three/drei'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'motion/react'

import {
    Activity,
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    BrainCircuit,
    Boxes,
    Database,
    Gauge,
    Layers3,
    Network,
    Radar,
    RefreshCw,
    Rocket,
    ShieldCheck,
    Sparkles as SparklesIcon,
    Target,
    TrendingUp,
    Users,
    WandSparkles,
    Zap,
    CircleCheck,
    Terminal,
    ChevronRight,
    Workflow,
    Scan,
    ChartNoAxesCombined,
    Search,
    Bell,
    X,
    SlidersHorizontal,
    Download,
    Orbit,
    Cpu,
    Heart,
    Flower2,
    Bot,
    GitBranch,
    Clock3,
    LockKeyhole,
    Eye,
    Server,
    ChevronDown,
    MoreHorizontal,
    CircleDot,
    CircleGauge,
    Crown,
    Gem,
    Command,
    Lightbulb,
    LineChart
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
    Cell,
    BarChart,
    Bar
} from 'recharts'

const performanceData = {
    '24H': [
        { name: '00:00', requests: 1200, tokens: 8200, latency: 128 },
        { name: '04:00', requests: 1800, tokens: 11000, latency: 116 },
        { name: '08:00', requests: 1500, tokens: 9800, latency: 132 },
        { name: '12:00', requests: 2400, tokens: 17000, latency: 108 },
        { name: '16:00', requests: 2100, tokens: 15000, latency: 112 },
        { name: '20:00', requests: 2900, tokens: 21000, latency: 101 },
        { name: '23:59', requests: 3400, tokens: 26000, latency: 94 }
    ],
    '7D': [
        { name: 'Mon', requests: 4200, tokens: 28000, latency: 132 },
        { name: 'Tue', requests: 5800, tokens: 39000, latency: 119 },
        { name: 'Wed', requests: 5100, tokens: 35000, latency: 124 },
        { name: 'Thu', requests: 7600, tokens: 59000, latency: 110 },
        { name: 'Fri', requests: 6800, tokens: 52000, latency: 106 },
        { name: 'Sat', requests: 8900, tokens: 71000, latency: 98 },
        { name: 'Sun', requests: 10400, tokens: 84000, latency: 92 }
    ],
    '30D': [
        { name: 'Week 1', requests: 18200, tokens: 128000, latency: 132 },
        { name: 'Week 2', requests: 24600, tokens: 176000, latency: 118 },
        { name: 'Week 3', requests: 22100, tokens: 154000, latency: 110 },
        { name: 'Week 4', requests: 31800, tokens: 238000, latency: 94 }
    ]
}

const metrics = [
    {
        title: 'Total AI Requests',
        value: '284,590',
        change: '+18.6%',
        detail: 'vs. previous period',
        icon: BrainCircuit,
        tone: '#a77b50',
        data: [25, 38, 30, 48, 39, 62, 55, 75, 65, 90]
    },
    {
        title: 'Active AI Users',
        value: '18,429',
        change: '+12.4%',
        detail: 'vs. previous period',
        icon: Users,
        tone: '#718477',
        data: [30, 45, 35, 58, 48, 70, 60, 82, 72, 94]
    },
    {
        title: 'Model Accuracy',
        value: '98.42%',
        change: '+2.8%',
        detail: 'quality score',
        icon: Target,
        tone: '#777b91',
        data: [55, 48, 62, 58, 72, 66, 78, 74, 88, 96]
    },
    {
        title: 'Avg. Response Time',
        value: '124ms',
        change: '-14.2%',
        detail: 'faster response',
        icon: Zap,
        tone: '#a77c70',
        data: [90, 82, 85, 68, 72, 55, 58, 42, 38, 28]
    }
]

const models = [
    {
        name: 'NOVA GPT',
        subtitle: 'Advanced Language Intelligence',
        version: 'v4.2.1',
        requests: '124.8K',
        accuracy: '99.2%',
        usage: 92,
        color: '#a77b50',
        status: 'Operational',
        icon: BrainCircuit,
        description: 'Advanced natural language processing and contextual reasoning.'
    },
    {
        name: 'NOVA Vision',
        subtitle: 'Multimodal Image Processing',
        version: 'v2.8.0',
        requests: '86.2K',
        accuracy: '98.6%',
        usage: 78,
        color: '#718477',
        status: 'Operational',
        icon: Scan,
        description: 'Visual understanding, image recognition and scene analysis.'
    },
    {
        name: 'NOVA Predict',
        subtitle: 'Predictive Intelligence Engine',
        version: 'v3.1.4',
        requests: '52.4K',
        accuracy: '97.8%',
        usage: 64,
        color: '#777b91',
        status: 'Operational',
        icon: Radar,
        description: 'Predictive analytics and intelligent data forecasting.'
    },
    {
        name: 'NOVA Neural',
        subtitle: 'Custom Neural Architecture',
        version: 'v1.6.2',
        requests: '21.1K',
        accuracy: '96.4%',
        usage: 42,
        color: '#a77c70',
        status: 'Training',
        icon: Network,
        description: 'Experimental neural architecture and model training.'
    }
]

const trafficData = [
    { name: 'API Integration', value: 42, color: '#a77b50' },
    { name: 'Web Application', value: 28, color: '#718477' },
    { name: 'Mobile SDK', value: 18, color: '#777b91' },
    { name: 'Other Sources', value: 12, color: '#c9b9a5' }
]

const tokenData = [
    { name: 'Mon', input: 42, output: 28 },
    { name: 'Tue', input: 58, output: 39 },
    { name: 'Wed', input: 48, output: 34 },
    { name: 'Thu', input: 72, output: 51 },
    { name: 'Fri', input: 65, output: 46 },
    { name: 'Sat', input: 88, output: 64 },
    { name: 'Sun', input: 96, output: 75 }
]

const activities = [
    {
        title: 'Neural model training completed',
        description: 'NOVA Neural · Version 1.6.2',
        time: 'Just now',
        icon: CircleCheck,
        color: '#718477'
    },
    {
        title: 'New inference request processed',
        description: 'NOVA GPT · 1,284 tokens',
        time: '2 min ago',
        icon: BrainCircuit,
        color: '#a77b50'
    },
    {
        title: 'Latency optimization detected',
        description: 'Response time improved by 14.2%',
        time: '8 min ago',
        icon: Zap,
        color: '#777b91'
    },
    {
        title: 'Security scan completed',
        description: 'All endpoints verified',
        time: '16 min ago',
        icon: ShieldCheck,
        color: '#718477'
    }
]

const insights = [
    {
        tag: 'PERFORMANCE',
        title: 'Your inference pipeline is getting faster',
        description: 'Average latency has decreased by 14.2%. The current configuration is performing above its target.',
        impact: 'High impact',
        icon: Zap,
        color: '#a77b50'
    },
    {
        tag: 'OPTIMIZATION',
        title: 'Potential 18% reduction in token costs',
        description: 'Routing repetitive prompts through optimized context could reduce unnecessary token consumption.',
        impact: 'Cost saving',
        icon: TrendingUp,
        color: '#718477'
    },
    {
        tag: 'MODEL QUALITY',
        title: 'NOVA Neural is ready for evaluation',
        description: 'The latest training cycle improved prediction consistency. Consider running a validation benchmark.',
        impact: 'Recommended',
        icon: Target,
        color: '#777b91'
    }
]

const systemMetrics = [
    { label: 'API Availability', value: '99.98%', progress: 99.98, color: '#718477' },
    { label: 'GPU Utilization', value: '76.4%', progress: 76.4, color: '#a77b50' },
    { label: 'Memory Usage', value: '64.8%', progress: 64.8, color: '#777b91' },
    { label: 'Queue Efficiency', value: '94.2%', progress: 94.2, color: '#a77c70' }
]

const initialLogs = [
    { time: '10:42:08', type: 'SUCCESS', message: 'Inference request completed' },
    { time: '10:41:52', type: 'INFO', message: 'Neural pipeline initialized' },
    { time: '10:41:36', type: 'SUCCESS', message: 'Model response validated' },
    { time: '10:41:12', type: 'INFO', message: 'Context optimization applied' },
    { time: '10:40:58', type: 'SYSTEM', message: 'All services operational' }
]

const surfaceVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 }
}

function Surface({ children, className = '', delay = 0 }) {
    return (
        <motion.div
            variants={surfaceVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
            className={`min-w-0 ${className}`}
        >
            {children}
        </motion.div>
    )
}

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
    return (
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
                {eyebrow && (
                    <div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[#987047]">
                        {Icon && <Icon size={13} />}
                        {eyebrow}
                    </div>
                )}
                <h2 className="text-lg font-bold tracking-tight text-[#30251d]">{title}</h2>
                {description && <p className="mt-1 text-xs text-[#9b9085]">{description}</p>}
            </div>
        </div>
    )
}

function MetricCard({ metric, index }) {
    const Icon = metric.icon

    return (
        <Surface delay={index * 0.06}>
            <div className="group relative h-full overflow-hidden rounded-[22px] border border-[#e9e1d7] bg-[#fffdfa] p-5 shadow-[0_8px_24px_rgba(74,54,35,0.035)] transition-all duration-500 hover:-translate-y-1 hover:border-[#cbb89f] hover:shadow-[0_18px_40px_rgba(74,54,35,0.09)]">
                <div
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.10] blur-2xl transition duration-500 group-hover:scale-150"
                    style={{ backgroundColor: metric.tone }}
                />

                <div className="relative flex items-center justify-between">
                    <div
                        className="flex h-11 w-11 items-center justify-center rounded-2xl border"
                        style={{
                            color: metric.tone,
                            backgroundColor: `${metric.tone}12`,
                            borderColor: `${metric.tone}25`
                        }}
                    >
                        <Icon size={20} />
                    </div>
                    <span className="text-[9px] font-bold tracking-[0.16em] text-[#c2b8ad]">
                        0{index + 1} / METRIC
                    </span>
                </div>

                <div className="relative mt-5">
                    <p className="text-xs font-medium text-[#95897d]">{metric.title}</p>
                    <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                        <h3 className="text-[27px] font-bold tracking-tight text-[#33271e]">{metric.value}</h3>
                        <div className="flex h-9 items-end gap-[3px]">
                            {metric.data.map((height, i) => (
                                <span
                                    key={i}
                                    className="w-[4px] rounded-full opacity-80"
                                    style={{ height: `${height * 0.34}px`, backgroundColor: metric.tone }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                        <span className="inline-flex items-center gap-0.5 rounded-lg bg-[#edf2eb] px-2 py-1 text-[10px] font-bold text-[#64806a]">
                            {metric.change.startsWith('-') ? <ArrowDownRight size={12} /> : <ArrowUpRight size={12} />}
                            {metric.change}
                        </span>
                        <span className="text-[10px] text-[#a99e92]">{metric.detail}</span>
                    </div>
                </div>
            </div>
        </Surface>
    )
}

function ChartTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null

    return (
        <div className="rounded-xl border border-[#e9e1d7] bg-[#fffdfa] px-3 py-3 shadow-xl">
            <p className="mb-2 text-[11px] font-bold text-[#8e8174]">{label}</p>
            {payload.map((item) => (
                <div key={item.dataKey} className="mb-1 flex items-center gap-2 text-xs">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[#8e8174]">{item.name}</span>
                    <span className="ml-3 font-bold text-[#33271e]">{item.value.toLocaleString()}</span>
                </div>
            ))}
        </div>
    )
}

/* -------------------- 3D ROBOT -------------------- */

function RobotEye({ position }) {
    return (
        <group position={position}>
            <mesh>
                <sphereGeometry args={[0.105, 32, 32]} />
                <meshStandardMaterial
                    color="#f0bd77"
                    emissive="#a85d21"
                    emissiveIntensity={1.2}
                    roughness={0.2}
                    metalness={0.25}
                />
            </mesh>

            <mesh position={[0, 0, 0.075]}>
                <sphereGeometry args={[0.035, 20, 20]} />
                <meshBasicMaterial color="#fff4dd" />
            </mesh>
        </group>
    )
}

function RoseFlower() {
    const flower = useRef()
    const stem = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime

        if (flower.current) {
            flower.current.rotation.z = Math.sin(t * 1.2) * 0.045
            flower.current.rotation.x = Math.sin(t * 0.8) * 0.025
        }

        if (stem.current) {
            stem.current.rotation.z = Math.sin(t * 1.2) * 0.035
        }
    })

    const petals = Array.from({ length: 10 }, (_, index) => index)

    return (
        <group ref={stem} rotation={[0, 0, -0.15]}>
            <mesh position={[0, -0.35, 0]}>
                <cylinderGeometry args={[0.025, 0.035, 0.82, 12]} />
                <meshStandardMaterial color="#456b45" roughness={0.65} />
            </mesh>

            <mesh position={[-0.11, -0.42, 0]} rotation={[0, 0, -0.8]}>
                <shapeGeometry args={[(() => {
                    const shape = new THREE.Shape()
                    shape.moveTo(0, 0)
                    shape.quadraticCurveTo(-0.3, 0.2, -0.34, 0.5)
                    shape.quadraticCurveTo(0.08, 0.45, 0.12, 0.1)
                    shape.quadraticCurveTo(0.05, 0.02, 0, 0)
                    return shape
                })()]} />
                <meshStandardMaterial color="#557a4b" side={THREE.DoubleSide} roughness={0.7} />
            </mesh>

            <mesh position={[0.12, -0.56, 0]} rotation={[0, 0, 0.85]}>
                <shapeGeometry args={[(() => {
                    const shape = new THREE.Shape()
                    shape.moveTo(0, 0)
                    shape.quadraticCurveTo(0.3, 0.2, 0.34, 0.5)
                    shape.quadraticCurveTo(-0.08, 0.45, -0.12, 0.1)
                    shape.quadraticCurveTo(-0.05, 0.02, 0, 0)
                    return shape
                })()]} />
                <meshStandardMaterial color="#6d8b55" side={THREE.DoubleSide} roughness={0.7} />
            </mesh>

            <group ref={flower} position={[0, 0.13, 0]}>
                <mesh>
                    <sphereGeometry args={[0.2, 32, 24]} />
                    <meshStandardMaterial color="#9b263c" roughness={0.45} />
                </mesh>

                {petals.map((index) => {
                    const angle = (index / 10) * Math.PI * 2

                    return (
                        <group key={index} rotation={[0, 0, angle]}>
                            <mesh
                                position={[0, 0.15, 0]}
                                rotation={[0.18, 0, -0.08]}
                                scale={[0.12, 0.2, 0.075]}
                            >
                                <sphereGeometry args={[1, 24, 24]} />
                                <meshStandardMaterial
                                    color={index % 2 === 0 ? '#bd3f55' : '#d65a6d'}
                                    roughness={0.48}
                                    metalness={0.02}
                                    side={THREE.DoubleSide}
                                />
                            </mesh>
                        </group>
                    )
                })}

                {Array.from({ length: 7 }, (_, index) => {
                    const angle = (index / 7) * Math.PI * 2

                    return (
                        <mesh
                            key={index}
                            position={[
                                Math.cos(angle) * 0.085,
                                0.05 + Math.sin(angle) * 0.085,
                                0.13
                            ]}
                            scale={[0.08, 0.11, 0.06]}
                        >
                            <sphereGeometry args={[1, 20, 20]} />
                            <meshStandardMaterial color="#e36b7b" roughness={0.4} />
                        </mesh>
                    )
                })}

                <mesh position={[0, 0.04, 0.19]}>
                    <sphereGeometry args={[0.07, 20, 20]} />
                    <meshStandardMaterial
                        color="#e4a95c"
                        metalness={0.6}
                        roughness={0.3}
                    />
                </mesh>
            </group>

            <mesh position={[0, -0.04, 0]} rotation={[0, 0, 0.3]}>
                <torusGeometry args={[0.075, 0.018, 10, 32]} />
                <meshStandardMaterial color="#d6b36f" metalness={0.75} roughness={0.25} />
            </mesh>
        </group>
    )
}

function Robot() {
    const robot = useRef()
    const head = useRef()
    const leftArm = useRef()
    const rightArm = useRef()
    const rightForearm = useRef()
    const rightHand = useRef()
    const chestCore = useRef()
    const flowerHolder = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime
        const pointer = state.pointer

        if (robot.current) {
            robot.current.position.y = -0.2 + Math.sin(t * 1.1) * 0.035
            robot.current.rotation.y = THREE.MathUtils.lerp(
                robot.current.rotation.y,
                pointer.x * 0.1 + Math.sin(t * 0.4) * 0.035,
                0.035
            )
            robot.current.rotation.x = THREE.MathUtils.lerp(
                robot.current.rotation.x,
                -pointer.y * 0.035,
                0.035
            )
        }

        if (head.current) {
            head.current.rotation.y = THREE.MathUtils.lerp(
                head.current.rotation.y,
                pointer.x * 0.14 + Math.sin(t * 0.7) * 0.03,
                0.04
            )
            head.current.rotation.x = THREE.MathUtils.lerp(
                head.current.rotation.x,
                -pointer.y * 0.04 + Math.sin(t * 0.8) * 0.02,
                0.04
            )
        }

        if (leftArm.current) {
            leftArm.current.rotation.z = -0.12 + Math.sin(t * 0.8) * 0.02
        }

        if (rightArm.current) {
            rightArm.current.rotation.z = -0.28 + Math.sin(t * 1.2) * 0.025
        }

        if (rightForearm.current) {
            rightForearm.current.rotation.z = 0.48 + Math.sin(t * 1.1) * 0.025
        }

        if (rightHand.current) {
            rightHand.current.rotation.z = -0.12 + Math.sin(t * 1.3) * 0.025
        }

        if (flowerHolder.current) {
            flowerHolder.current.rotation.z = Math.sin(t * 1.1) * 0.035
        }

        if (chestCore.current) {
            chestCore.current.material.emissiveIntensity =
                0.75 + Math.sin(t * 2.4) * 0.2
        }
    })

    const armor = '#a99a85'
    const armorLight = '#c9b99f'
    const bronze = '#987044'

    return (
        <group ref={robot} position={[0, -0.2, 0]} scale={0.92}>
            <mesh position={[0, -1.48, -0.05]} scale={[0.85, 0.1, 0.5]}>
                <sphereGeometry args={[1, 32, 24]} />
                <meshBasicMaterial color="#5b4530" transparent opacity={0.12} />
            </mesh>

            <group position={[0, -0.78, 0]}>
                <RoundedBox args={[1.42, 1.42, 0.82]} radius={0.23} smoothness={8}>
                    <meshStandardMaterial color="#9d8b75" metalness={0.55} roughness={0.38} />
                </RoundedBox>

                <RoundedBox
                    args={[1.13, 1.12, 0.08]}
                    radius={0.18}
                    smoothness={6}
                    position={[0, 0, 0.43]}
                >
                    <meshStandardMaterial color="#d1c1a8" metalness={0.35} roughness={0.48} />
                </RoundedBox>

                <mesh position={[0, 0.12, 0.49]}>
                    <torusGeometry args={[0.25, 0.035, 16, 64]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <mesh ref={chestCore} position={[0, 0.12, 0.52]}>
                    <circleGeometry args={[0.17, 64]} />
                    <meshStandardMaterial
                        color="#b18a58"
                        emissive="#a66c31"
                        emissiveIntensity={0.8}
                        metalness={0.45}
                        roughness={0.25}
                    />
                </mesh>

                <mesh position={[0, 0.12, 0.535]}>
                    <circleGeometry args={[0.065, 32]} />
                    <meshBasicMaterial color="#ffe0a6" />
                </mesh>

                <mesh position={[0, -0.4, 0.49]} rotation={[0, 0, Math.PI]}>
                    <coneGeometry args={[0.3, 0.24, 3]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <mesh position={[-0.48, 0.46, 0.4]} rotation={[0, 0, -0.35]}>
                    <boxGeometry args={[0.12, 0.42, 0.05]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <mesh position={[0.48, 0.46, 0.4]} rotation={[0, 0, 0.35]}>
                    <boxGeometry args={[0.12, 0.42, 0.05]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <mesh position={[0, -0.58, 0.05]}>
                    <boxGeometry args={[0.68, 0.09, 0.55]} />
                    <meshStandardMaterial color="#211b17" metalness={0.65} roughness={0.35} />
                </mesh>
            </group>

            <group position={[0, 0.2, 0]}>
                <mesh>
                    <cylinderGeometry args={[0.2, 0.24, 0.28, 32]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <group ref={head} position={[0, 0.65, 0]}>
                    <RoundedBox args={[1.35, 1.18, 1.05]} radius={0.28} smoothness={8}>
                        <meshStandardMaterial color="#b7a58d" metalness={0.5} roughness={0.35} />
                    </RoundedBox>

                    <RoundedBox
                        args={[1.13, 0.73, 0.17]}
                        radius={0.19}
                        smoothness={8}
                        position={[0, -0.02, 0.51]}
                    >
                        <meshStandardMaterial color="#171513" metalness={0.75} roughness={0.2} />
                    </RoundedBox>

                    <RobotEye position={[-0.27, 0.02, 0.61]} />
                    <RobotEye position={[0.27, 0.02, 0.61]} />

                    <mesh position={[0, -0.23, 0.61]}>
                        <capsuleGeometry args={[0.022, 0.12, 4, 12]} />
                        <meshStandardMaterial color="#c49a62" />
                    </mesh>

                    <mesh position={[0, 0.62, 0]}>
                        <cylinderGeometry args={[0.055, 0.055, 0.2, 20]} />
                        <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                    </mesh>

                    <mesh position={[0, 0.74, 0]}>
                        <sphereGeometry args={[0.1, 24, 24]} />
                        <meshStandardMaterial
                            color="#718477"
                            emissive="#718477"
                            emissiveIntensity={0.8}
                        />
                    </mesh>

                    {[-0.72, 0.72].map((x) => (
                        <mesh key={x} position={[x, -0.02, 0]}>
                            <cylinderGeometry args={[0.19, 0.19, 0.14, 32]} />
                            <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                        </mesh>
                    ))}
                </group>
            </group>

            <group ref={leftArm} position={[-0.85, -0.35, 0]}>
                <mesh position={[0, -0.34, 0]}>
                    <sphereGeometry args={[0.2, 24, 24]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <mesh position={[0, -0.7, 0]}>
                    <capsuleGeometry args={[0.15, 0.5, 6, 16]} />
                    <meshStandardMaterial color={armor} metalness={0.58} roughness={0.34} />
                </mesh>

                <mesh position={[0, -1.02, 0]}>
                    <sphereGeometry args={[0.16, 24, 24]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <mesh position={[0, -1.17, 0.02]}>
                    <capsuleGeometry args={[0.1, 0.18, 4, 12]} />
                    <meshStandardMaterial color={armorLight} metalness={0.42} roughness={0.38} />
                </mesh>
            </group>

            <group ref={rightArm} position={[0.85, -0.3, 0]}>
                <mesh position={[0, -0.1, 0]}>
                    <sphereGeometry args={[0.22, 24, 24]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <mesh position={[0, -0.34, 0]}>
                    <capsuleGeometry args={[0.16, 0.48, 6, 16]} />
                    <meshStandardMaterial color={armor} metalness={0.58} roughness={0.34} />
                </mesh>

                <mesh position={[0, -0.65, 0]}>
                    <sphereGeometry args={[0.16, 24, 24]} />
                    <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                </mesh>

                <group ref={rightForearm} position={[0, -0.65, 0]}>
                    <mesh position={[0, -0.23, 0]}>
                        <capsuleGeometry args={[0.14, 0.42, 6, 16]} />
                        <meshStandardMaterial color={armorLight} metalness={0.42} roughness={0.38} />
                    </mesh>

                    <mesh position={[0, -0.48, 0]}>
                        <sphereGeometry args={[0.15, 24, 24]} />
                        <meshStandardMaterial color={bronze} metalness={0.82} roughness={0.27} />
                    </mesh>

                    <group ref={rightHand} position={[0, -0.55, 0]}>
                        <RoundedBox args={[0.3, 0.28, 0.14]} radius={0.1} smoothness={6}>
                            <meshStandardMaterial color={armorLight} metalness={0.42} roughness={0.38} />
                        </RoundedBox>

                        {[-0.1, -0.03, 0.04, 0.11].map((x, index) => (
                            <mesh key={index} position={[x, -0.16, 0.01]}>
                                <capsuleGeometry args={[0.035, 0.13, 4, 12]} />
                                <meshStandardMaterial color={armorLight} metalness={0.42} roughness={0.38} />
                            </mesh>
                        ))}

                        <mesh position={[0.2, -0.02, 0]} rotation={[0, 0, -0.8]}>
                            <capsuleGeometry args={[0.04, 0.15, 4, 12]} />
                            <meshStandardMaterial color={armorLight} metalness={0.42} roughness={0.38} />
                        </mesh>

                        <group ref={flowerHolder} position={[0, 0.02, 0.18]} rotation={[0.1, 0, 0.2]}>
                            <RoseFlower />
                        </group>
                    </group>
                </group>
            </group>

            <pointLight
                position={[0.5, 0.7, 1.2]}
                color="#d49b58"
                intensity={0.65}
                distance={2.2}
            />
        </group>
    )
}

function NeuralCharacter() {
    return (
        <div className="relative mx-auto h-[390px] w-full max-w-[500px] sm:h-[430px]">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a77b50]/15 blur-[75px]" />

            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[345px] w-[345px] max-w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b18a58]/25"
            >
                <span className="absolute -left-1 top-1/2 h-2.5 w-2.5 rounded-full bg-[#b18a58] shadow-[0_0_18px_#b18a58]" />
                <span className="absolute right-8 top-5 h-2 w-2 rounded-full bg-[#718477] shadow-[0_0_12px_#718477]" />
            </motion.div>

            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[265px] w-[265px] max-w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#8c9a89]/35"
            >
                <span className="absolute bottom-5 left-4 h-2 w-2 rounded-full bg-[#8c9a89]" />
                <span className="absolute right-2 top-1/3 h-1.5 w-1.5 rounded-full bg-[#b18a58]" />
            </motion.div>

            <div className="absolute inset-0 z-10">
                <Canvas
                    camera={{ position: [0, 0.1, 6.7], fov: 34 }}
                    dpr={[1, 1.5]}
                    gl={{
                        alpha: true,
                        antialias: true,
                        powerPreference: 'high-performance',
                        toneMapping: THREE.ACESFilmicToneMapping,
                        toneMappingExposure: 0.85
                    }}
                    onCreated={({ gl, scene }) => {
                        gl.setClearColor(0x000000, 0)
                        scene.background = null
                    }}
                    style={{ width: '100%', height: '100%', background: 'transparent' }}
                >
                    <ambientLight intensity={0.45} />
                    <hemisphereLight args={['#eadac4', '#463629', 0.55]} />

                    <directionalLight position={[4, 5, 5]} intensity={1.25} color="#fff0d9" />
                    <directionalLight position={[-4, 2, 3]} intensity={0.85} color="#b18a58" />
                    <directionalLight position={[0, 3, -4]} intensity={0.55} color="#a6aeb0" />

                    <spotLight
                        position={[0, 5, 4]}
                        intensity={0.55}
                        angle={0.5}
                        penumbra={0.8}
                        color="#fff0d9"
                    />

                    <Float speed={1.1} rotationIntensity={0.035} floatIntensity={0.12}>
                        <Robot />
                    </Float>

                    <Sparkles
                        count={35}
                        scale={[4, 4, 3]}
                        size={1.7}
                        speed={0.2}
                        opacity={0.55}
                        color="#b18a58"
                    />

                    <ContactShadows
                        position={[0, -1.75, 0]}
                        opacity={0.2}
                        scale={3.5}
                        blur={2.5}
                        far={3}
                        resolution={256}
                        color="#4d3827"
                    />

                    <Environment preset="studio" background={false} />
                </Canvas>
            </div>

            <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 1, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-0 top-7 z-20 rounded-2xl border border-[#e5d9c9] bg-[#fffdf9]/90 px-3.5 py-3 shadow-[0_12px_30px_rgba(74,54,35,.12)] backdrop-blur-xl"
            >
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute h-full w-full animate-ping rounded-full bg-[#718477] opacity-60" />
                        <span className="relative h-2 w-2 rounded-full bg-[#718477]" />
                    </span>
                    <span className="text-[9px] font-bold tracking-wider text-[#897966]">NEURAL CORE</span>
                </div>
                <p className="mt-1 text-sm font-bold tracking-wide text-[#392b20]">ONLINE</p>
                <p className="mt-0.5 text-[8px] text-[#a29484]">System active</p>
            </motion.div>

            <motion.div
                animate={{ y: [0, 7, 0], rotate: [0, -1, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-7 left-0 z-20 rounded-2xl border border-[#e5d9c9] bg-[#fffdf9]/90 px-3.5 py-3 shadow-[0_12px_30px_rgba(74,54,35,.12)] backdrop-blur-xl"
            >
                <p className="text-[9px] font-semibold tracking-wider text-[#a29484]">PROCESSING</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#392b20]">
                    2.4K <span className="text-[9px] font-medium text-[#718477]">req/s</span>
                </p>
                <div className="mt-2 flex items-center gap-1">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <motion.span
                            key={item}
                            animate={{ height: [5, 12 + item * 2, 5] }}
                            transition={{ duration: 0.8, repeat: Infinity, delay: item * 0.1 }}
                            className="w-1 rounded-full bg-[#a77b50]"
                        />
                    ))}
                </div>
            </motion.div>

            <motion.div
                animate={{ y: [0, -5, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute left-12 top-5 z-20 flex h-8 w-8 items-center justify-center rounded-xl border border-[#dfd0bc] bg-white/80 text-[#a77b50] shadow-lg"
            >
                <Flower2 size={14} />
            </motion.div>

            <motion.div
                animate={{ y: [0, 6, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-16 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[#dfd0bc] bg-white/85 text-[#718477] shadow-lg"
            >
                <Heart size={15} />
            </motion.div>
        </div>
    )
}

function HealthRing() {
    return (
        <div className="relative flex h-40 w-40 items-center justify-center">
            <div className="absolute inset-1 rounded-full border border-[#718477]/15" />

            <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                <circle cx="80" cy="80" r="65" fill="none" stroke="#eee9e1" strokeWidth="9" />
                <circle
                    cx="80"
                    cy="80"
                    r="65"
                    fill="none"
                    stroke="#718477"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray="408.4"
                    strokeDashoffset="12.25"
                />
            </svg>

            <div className="absolute text-center">
                <p className="text-4xl font-bold tracking-tighter text-[#382b20]">97%</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#718477]">
                    Excellent
                </p>
            </div>
        </div>
    )
}

/* -------------------- DASHBOARD -------------------- */

export default function AIAnalyticsPage() {
    const [range, setRange] = useState('7D')
    const [showAllLogs, setShowAllLogs] = useState(false)
    const [notifications, setNotifications] = useState(true)
    const [isRefreshing, setIsRefreshing] = useState(false)
    const [activeModel, setActiveModel] = useState(null)
    const [search, setSearch] = useState('')
    const [activeFilter, setActiveFilter] = useState('All')
    const [logs, setLogs] = useState(initialLogs)

    const chartData = useMemo(() => performanceData[range], [range])

    const filteredModels = useMemo(() => {
        return models.filter((model) => {
            const matchesSearch = model.name.toLowerCase().includes(search.toLowerCase())
            const matchesFilter = activeFilter === 'All' || model.status === activeFilter
            return matchesSearch && matchesFilter
        })
    }, [search, activeFilter])

    const displayedLogs = showAllLogs
        ? [...logs, ...initialLogs.slice(0, 3)]
        : logs

    const refreshDashboard = () => {
        setIsRefreshing(true)

        setTimeout(() => {
            setLogs((prev) => [
                {
                    time: new Date().toLocaleTimeString('en-GB'),
                    type: 'SUCCESS',
                    message: 'Dashboard data synchronized'
                },
                ...prev
            ])
            setIsRefreshing(false)
        }, 900)
    }

    const exportReport = () => {
        const rows = [
            ['Metric', 'Value'],
            ...metrics.map((metric) => [metric.title, metric.value]),
            ['Infrastructure uptime', '99.98%'],
            ['Model accuracy', '98.42%'],
            ['Total requests', '284,590']
        ]

        const csv = rows
            .map((row) => row.map((value) => `"${value}"`).join(','))
            .join('\n')

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        link.href = url
        link.download = 'nova-ai-analytics-report.csv'
        link.click()

        URL.revokeObjectURL(url)
    }

    const scrollToModels = () => {
        document.getElementById('ai-models')?.scrollIntoView({
            behavior: 'smooth'
        })
    }

    return (
        <div className="min-w-0 space-y-7 pb-8 text-[#382b20]">
            <Surface>
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[#9c7955]">
                            <SparklesIcon size={13} />
                            NOVA / INTELLIGENCE PLATFORM
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-[#382b20] sm:text-3xl">
                            AI Analytics
                        </h1>

                        <p className="mt-1.5 text-xs text-[#9b9085]">
                            Your intelligent command center for AI operations.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            onClick={() => setNotifications(!notifications)}
                            className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                                notifications
                                    ? 'border-[#e8ded1] bg-[#fffdfa] text-[#8d755c]'
                                    : 'border-[#e8ded1] bg-[#f3eee7] text-[#b3a99d]'
                            }`}
                        >
                            <Bell size={16} />
                            {notifications && (
                                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#a77b50]" />
                            )}
                        </button>

                        <button
                            onClick={refreshDashboard}
                            disabled={isRefreshing}
                            className="flex h-10 items-center gap-2 rounded-xl border border-[#e8ded1] bg-[#fffdfa] px-3 text-[11px] font-semibold text-[#796958] transition hover:border-[#c9b59c] disabled:opacity-60"
                        >
                            <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
                            Refresh
                        </button>

                        <button
                            onClick={exportReport}
                            className="flex h-10 items-center gap-2 rounded-xl bg-[#493728] px-4 text-[11px] font-semibold text-white shadow-lg shadow-[#493728]/10 transition hover:-translate-y-0.5 hover:bg-[#71543b]"
                        >
                            <Download size={14} />
                            Export report
                        </button>
                    </div>
                </div>
            </Surface>

            <Surface delay={0.05}>
                <section className="relative isolate overflow-hidden rounded-[28px] border border-[#ded0bd] bg-[#f5eee4] shadow-[0_18px_55px_rgba(74,54,35,.07)]">
                    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(177,138,88,0.16),transparent_38%),radial-gradient(ellipse_at_15%_90%,rgba(113,132,119,0.12),transparent_40%)]" />

                    <div className="absolute inset-0 -z-10 opacity-[0.18] [background-image:linear-gradient(rgba(130,105,78,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(130,105,78,0.12)_1px,transparent_1px)] [background-size:38px_38px]" />

                    <div className="grid items-center gap-3 px-5 pt-7 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:pt-8">
                        <div className="relative z-10">
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cdb99e] bg-white/50 px-3 py-1.5 text-[9px] font-bold tracking-[0.18em] text-[#806345] backdrop-blur-lg">
                                <SparklesIcon size={12} />
                                NEXT-GENERATION INTELLIGENCE
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#718477]" />
                            </div>

                            <h2 className="max-w-xl text-[38px] font-bold leading-[1.08] tracking-[-0.05em] text-[#392b20] sm:text-5xl xl:text-[58px]">
                                Intelligence
                                <span className="block text-[#a77b50]">
                                    Beyond Limits.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-lg text-xs leading-7 text-[#887969] sm:text-sm">
                                Meet your intelligent infrastructure. Monitor neural activity,
                                orchestrate advanced AI models and turn complex data into
                                meaningful decisions.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <button
                                    onClick={scrollToModels}
                                    className="group inline-flex items-center gap-2 rounded-xl bg-[#493728] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-[#493728]/15 transition hover:-translate-y-0.5 hover:bg-[#70543b]"
                                >
                                    <Rocket size={15} />
                                    Explore AI Models
                                    <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </button>
                            </div>

                            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#d9cbb9] pt-5">
                                <div className="flex items-center gap-2 text-[10px] text-[#887969]">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute h-full w-full animate-ping rounded-full bg-[#718477] opacity-60" />
                                        <span className="relative h-2 w-2 rounded-full bg-[#718477]" />
                                    </span>
                                    All systems operational
                                </div>

                                <div className="flex items-center gap-2 text-[10px] text-[#887969]">
                                    <ShieldCheck size={13} className="text-[#718477]" />
                                    Secure infrastructure
                                </div>

                                <div className="flex items-center gap-2 text-[10px] text-[#887969]">
                                    <Orbit size={13} className="text-[#a77b50]" />
                                    NOVA AI Core 4.2
                                </div>
                            </div>
                        </div>

                        <NeuralCharacter />
                    </div>

                    <div className="relative z-10 grid grid-cols-2 gap-2 border-t border-[#dfd2c1] bg-white/20 p-4 sm:grid-cols-4 sm:px-7">
                        {[
                            { label: 'AI Models', value: '04', icon: Boxes },
                            { label: 'Requests Today', value: '12.8K', icon: Activity },
                            { label: 'System Uptime', value: '99.98%', icon: Gauge },
                            { label: 'Active Pipelines', value: '08', icon: Workflow }
                        ].map((item) => {
                            const Icon = item.icon
                            return (
                                <div
                                    key={item.label}
                                    className="rounded-xl border border-[#e5d9c9] bg-white/45 p-3.5 backdrop-blur-lg transition hover:bg-white/75"
                                >
                                    <div className="flex items-center gap-2 text-[#998875]">
                                        <Icon size={13} />
                                        <span className="text-[10px]">{item.label}</span>
                                    </div>
                                    <p className="mt-2 text-xl font-bold tracking-tight text-[#443326]">
                                        {item.value}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </section>
            </Surface>

            <Surface delay={0.08}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#a77b50]">
                            INTELLIGENCE OVERVIEW
                        </p>
                        <h2 className="mt-1 text-xl font-bold tracking-tight text-[#382b20]">
                            AI Performance at a glance
                        </h2>
                        <p className="mt-1 text-xs text-[#a19487]">
                            A unified view of your intelligent infrastructure.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-[#e9e1d7] bg-[#fffdfa] px-3 py-2 text-[10px] font-medium text-[#958575]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#718477]" />
                        Analytics environment
                        <span className="text-[#d1c5b7]">·</span>
                        Dec 29, 2026
                    </div>
                </div>
            </Surface>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric, index) => (
                    <MetricCard key={metric.title} metric={metric} index={index} />
                ))}
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3">
                <Surface className="xl:col-span-2">
                    <div className="h-full min-w-0 rounded-[22px] border border-[#e9e1d7] bg-[#fffdfa] p-5 shadow-[0_8px_24px_rgba(74,54,35,.035)] sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3ece2] text-[#a77b50]">
                                        <ChartNoAxesCombined size={16} />
                                    </div>
                                    <h2 className="text-base font-bold text-[#382b20]">
                                        AI Activity Analytics
                                    </h2>
                                </div>
                                <p className="mt-2 text-xs text-[#a19487]">
                                    Inference volume and token consumption over time
                                </p>
                            </div>

                            <div className="flex items-center gap-1 rounded-xl bg-[#f2eee8] p-1">
                                {Object.keys(performanceData).map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => setRange(item)}
                                        className={`rounded-lg px-3 py-2 text-[10px] font-bold transition ${
                                            range === item
                                                ? 'bg-white text-[#8c6745] shadow-sm'
                                                : 'text-[#9b8e80] hover:text-[#493728]'
                                        }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4 sm:max-w-sm">
                            <div>
                                <p className="text-[10px] text-[#a19487]">Total requests</p>
                                <p className="mt-1 text-xl font-bold text-[#382b20]">284.5K</p>
                                <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#718477]">
                                    <TrendingUp size={11} /> +18.6%
                                </span>
                            </div>
                            <div>
                                <p className="text-[10px] text-[#a19487]">Processed tokens</p>
                                <p className="mt-1 text-xl font-bold text-[#a77b50]">1.82M</p>
                                <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#718477]">
                                    <TrendingUp size={11} /> +24.3%
                                </span>
                            </div>
                        </div>

                        <div className="mt-5 h-[260px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="requestGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#a77b50" stopOpacity={0.28} />
                                            <stop offset="95%" stopColor="#a77b50" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="tokenGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#718477" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#718477" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid stroke="#f0ebe4" strokeDasharray="4 5" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#aa9e91', fontSize: 10 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#aa9e91', fontSize: 10 }} tickFormatter={(value) => `${value / 1000}k`} />
                                    <Tooltip content={<ChartTooltip />} />

                                    <Area
                                        type="monotone"
                                        dataKey="requests"
                                        name="Requests"
                                        stroke="#a77b50"
                                        strokeWidth={2.5}
                                        fill="url(#requestGradient)"
                                        activeDot={{ r: 5, strokeWidth: 3, stroke: '#fff' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="tokens"
                                        name="Tokens"
                                        stroke="#718477"
                                        strokeWidth={2}
                                        fill="url(#tokenGradient)"
                                        activeDot={{ r: 5, strokeWidth: 3, stroke: '#fff' }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-5 border-t border-[#f0ebe4] pt-4">
                            <div className="flex items-center gap-2 text-[10px] text-[#928575]">
                                <span className="h-2 w-2 rounded-full bg-[#a77b50]" />
                                AI Requests
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-[#928575]">
                                <span className="h-2 w-2 rounded-full bg-[#718477]" />
                                Token Volume
                            </div>
                        </div>
                    </div>
                </Surface>

                <Surface delay={0.1}>
                    <div className="relative h-full overflow-hidden rounded-[22px] border border-[#4c3b2b] bg-[#30251d] p-5 text-[#f5eee4] shadow-xl shadow-[#493728]/10 sm:p-6">
                        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#b18a58]/15 blur-3xl" />

                        <div className="relative flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#b9a17f]">
                                    <Activity size={13} />
                                    SYSTEM MONITOR
                                </div>
                                <h2 className="mt-2 text-base font-bold">Infrastructure health</h2>
                                <p className="mt-1 text-[10px] text-[#b2a292]">
                                    Real-time performance overview
                                </p>
                            </div>
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#718477]/30 bg-[#718477]/15 text-[#a7c0a9]">
                                <ShieldCheck size={18} />
                            </div>
                        </div>

                        <div className="relative mt-6 flex justify-center">
                            <HealthRing />
                        </div>

                        <div className="relative mt-5 space-y-4">
                            {systemMetrics.map((item) => (
                                <div key={item.label}>
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-[10px] text-[#c0b3a4]">{item.label}</span>
                                        <span className="text-[10px] font-bold text-[#f5eee4]">{item.value}</span>
                                    </div>
                                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.progress}%` }}
                                            transition={{ duration: 1.2, delay: 0.2 }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: item.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="relative mt-6 flex items-center justify-between rounded-xl border border-[#718477]/25 bg-[#718477]/10 px-3 py-3">
                            <div className="flex items-center gap-2 text-[10px] font-medium text-[#b8cdb8]">
                                <CircleCheck size={14} />
                                All systems operational
                            </div>
                            <span className="text-[9px] text-[#b9a99a]">99.98% uptime</span>
                        </div>
                    </div>
                </Surface>
            </section>

            <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <Surface>
                    <div className="h-full rounded-[22px] border border-[#e9e1d7] bg-[#fffdfa] p-5 shadow-sm sm:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#edf0eb] text-[#718477]">
                                        <Database size={16} />
                                    </div>
                                    <h2 className="text-base font-bold text-[#382b20]">Token Intelligence</h2>
                                </div>
                                <p className="mt-2 text-xs text-[#a19487]">
                                    Input and output token consumption
                                </p>
                            </div>
                            <span className="rounded-lg bg-[#edf0eb] px-2.5 py-1.5 text-[10px] font-bold text-[#718477]">
                                THIS WEEK
                            </span>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-6">
                            <div>
                                <p className="text-[10px] text-[#a19487]">Input tokens</p>
                                <p className="mt-1 text-xl font-bold text-[#382b20]">482.6K</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-[#a19487]">Output tokens</p>
                                <p className="mt-1 text-xl font-bold text-[#718477]">326.4K</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-[#a19487]">Total usage</p>
                                <p className="mt-1 text-xl font-bold text-[#382b20]">809K</p>
                            </div>
                        </div>

                        <div className="mt-5 h-[190px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={tokenData} barGap={5} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                                    <CartesianGrid stroke="#f0ebe4" vertical={false} strokeDasharray="4 4" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#aa9e91', fontSize: 10 }} dy={8} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#aa9e91', fontSize: 9 }} />
                                    <Tooltip />
                                    <Bar dataKey="input" name="Input tokens" fill="#a77b50" radius={[5, 5, 0, 0]} />
                                    <Bar dataKey="output" name="Output tokens" fill="#9aaa9a" radius={[5, 5, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Surface>

                <Surface delay={0.08}>
                    <div className="h-full rounded-[22px] border border-[#e9e1d7] bg-[#fffdfa] p-5 shadow-sm sm:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f1ece5] text-[#a77b50]">
                                        <Network size={16} />
                                    </div>
                                    <h2 className="text-base font-bold text-[#382b20]">Request Distribution</h2>
                                </div>
                                <p className="mt-2 text-xs text-[#a19487]">
                                    Traffic across your AI access channels
                                </p>
                            </div>
                            <span className="rounded-lg bg-[#f5f1eb] px-2.5 py-1.5 text-[9px] font-semibold text-[#9a8976]">
                                CHANNELS
                            </span>
                        </div>

                        <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
                            <div className="relative h-[190px] w-full max-w-[220px] shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={trafficData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={58}
                                            outerRadius={83}
                                            paddingAngle={4}
                                            stroke="none"
                                        >
                                            {trafficData.map((item) => (
                                                <Cell key={item.name} fill={item.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => [`${value}%`, 'Traffic']} />
                                    </PieChart>
                                </ResponsiveContainer>

                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                    <p className="text-2xl font-bold text-[#382b20]">18.4K</p>
                                    <p className="text-[10px] text-[#a19487]">Total users</p>
                                </div>
                            </div>

                            <div className="w-full flex-1 space-y-4">
                                {trafficData.map((item) => (
                                    <div key={item.name}>
                                        <div className="mb-1.5 flex items-center justify-between gap-2">
                                            <div className="flex min-w-0 items-center gap-2">
                                                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                                                <span className="truncate text-[11px] text-[#8f8172]">{item.name}</span>
                                            </div>
                                            <span className="text-xs font-bold text-[#443528]">{item.value}%</span>
                                        </div>
                                        <div className="h-1.5 overflow-hidden rounded-full bg-[#f0ebe4]">
                                            <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Surface>
            </section>

            <section id="ai-models" className="scroll-mt-8">
                <SectionHeading
                    eyebrow="MODEL ORCHESTRATION"
                    title="Your AI model ecosystem"
                    description="Monitor the performance, utilization and health of every intelligence engine."
                    icon={Layers3}
                />

                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full sm:max-w-xs">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aa9d8f]" />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search AI models..."
                            className="h-10 w-full rounded-xl border border-[#e9e1d7] bg-[#fffdfa] pl-9 pr-3 text-xs text-[#493728] outline-none transition focus:border-[#b18a58]"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <SlidersHorizontal size={14} className="text-[#a19487]" />
                        {['All', 'Operational', 'Training'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`rounded-lg px-3 py-2 text-[10px] font-semibold transition ${
                                    activeFilter === filter
                                        ? 'bg-[#493728] text-white'
                                        : 'border border-[#e9e1d7] bg-[#fffdfa] text-[#8d7e6e] hover:border-[#cbb89f]'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {filteredModels.map((model, index) => {
                        const Icon = model.icon

                        return (
                            <Surface key={model.name} delay={index * 0.06}>
                                <div className="group relative h-full overflow-hidden rounded-[22px] border border-[#e9e1d7] bg-[#fffdfa] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#cbb89f] hover:shadow-[0_18px_40px_rgba(74,54,35,.08)]">
                                    <div
                                        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition group-hover:scale-150"
                                        style={{ backgroundColor: model.color }}
                                    />

                                    <div className="relative flex items-start justify-between">
                                        <div
                                            className="flex h-11 w-11 items-center justify-center rounded-2xl"
                                            style={{
                                                backgroundColor: `${model.color}17`,
                                                color: model.color
                                            }}
                                        >
                                            <Icon size={20} />
                                        </div>
                                        <span className={`rounded-full px-2 py-1 text-[9px] font-bold ${
                                            model.status === 'Operational'
                                                ? 'bg-[#edf2eb] text-[#718477]'
                                                : 'bg-[#f5eee2] text-[#a77b50]'
                                        }`}>
                                            {model.status}
                                        </span>
                                    </div>

                                    <div className="relative mt-5">
                                        <h3 className="text-sm font-bold text-[#382b20]">{model.name}</h3>
                                        <p className="mt-1 min-h-8 text-[10px] leading-4 text-[#a19487]">{model.subtitle}</p>
                                        <p className="mt-3 text-[9px] font-semibold tracking-wider text-[#b8ac9f]">{model.version}</p>
                                    </div>

                                    <div className="relative mt-5 grid grid-cols-2 gap-3 border-y border-[#f0ebe4] py-3">
                                        <div>
                                            <p className="text-[9px] text-[#a19487]">Requests</p>
                                            <p className="mt-1 text-sm font-bold text-[#443528]">{model.requests}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-[#a19487]">Accuracy</p>
                                            <p className="mt-1 text-sm font-bold text-[#443528]">{model.accuracy}</p>
                                        </div>
                                    </div>

                                    <div className="relative mt-4">
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className="text-[10px] text-[#a19487]">Resource utilization</span>
                                            <span className="text-[10px] font-bold text-[#5b4a39]">{model.usage}%</span>
                                        </div>
                                        <div className="h-1.5 overflow-hidden rounded-full bg-[#f0ebe4]">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${model.usage}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1 }}
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: model.color }}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setActiveModel(model)}
                                        className="relative mt-5 flex w-full items-center justify-between rounded-xl bg-[#f5f1eb] px-3 py-2.5 text-[10px] font-semibold text-[#76634e] transition hover:bg-[#ece3d7] hover:text-[#493728]"
                                    >
                                        Model details
                                        <ArrowUpRight size={13} />
                                    </button>
                                </div>
                            </Surface>
                        )
                    })}
                </div>

                {filteredModels.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#dfd2c1] bg-[#fffdfa] py-10 text-center text-xs text-[#a19487]">
                        No models found.
                    </div>
                )}
            </section>

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-5">
                <Surface className="xl:col-span-3">
                    <div className="h-full rounded-[22px] border border-[#e9e1d7] bg-[#fffdfa] p-5 shadow-sm sm:p-6">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3ece2] text-[#a77b50]">
                                        <WandSparkles size={16} />
                                    </div>
                                    <h2 className="text-base font-bold text-[#382b20]">
                                        AI Intelligence Insights
                                    </h2>
                                </div>
                                <p className="mt-2 text-xs text-[#a19487]">
                                    Smart observations generated from your analytics
                                </p>
                            </div>
                            <span className="rounded-full border border-[#e7d9c7] bg-[#f6f0e7] px-3 py-1.5 text-[9px] font-bold text-[#9a754f]">
                                03 NEW INSIGHTS
                            </span>
                        </div>

                        <div className="space-y-3">
                            {insights.map((insight) => {
                                const Icon = insight.icon

                                return (
                                    <div
                                        key={insight.title}
                                        className="group flex w-full gap-3 rounded-xl border border-[#f0ebe4] p-4 text-left transition hover:border-[#d7c4aa] hover:bg-[#faf7f2]"
                                    >
                                        <div
                                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                                            style={{
                                                color: insight.color,
                                                backgroundColor: `${insight.color}15`
                                            }}
                                        >
                                            <Icon size={18} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="mb-1 flex flex-wrap items-center gap-2">
                                                <span className="text-[9px] font-bold tracking-widest" style={{ color: insight.color }}>
                                                    {insight.tag}
                                                </span>
                                                <span className="rounded-md bg-[#f1eee9] px-1.5 py-0.5 text-[9px] text-[#938577]">
                                                    {insight.impact}
                                                </span>
                                            </div>
                                            <h3 className="text-xs font-bold text-[#493728]">{insight.title}</h3>
                                            <p className="mt-1.5 text-[11px] leading-5 text-[#948779]">{insight.description}</p>
                                        </div>

                                        <ChevronRight size={16} className="mt-1 shrink-0 text-[#c6b8a8]" />
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </Surface>

                <Surface delay={0.08} className="xl:col-span-2">
                    <div className="h-full rounded-[22px] border border-[#e9e1d7] bg-[#fffdfa] p-5 shadow-sm sm:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#edf0eb] text-[#718477]">
                                        <Activity size={16} />
                                    </div>
                                    <h2 className="text-base font-bold text-[#382b20]">System Activity</h2>
                                </div>
                                <p className="mt-2 text-xs text-[#a19487]">Latest AI infrastructure events</p>
                            </div>
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#718477]" />
                        </div>

                        <div className="mt-6 space-y-5">
                            {activities.map((activity, index) => {
                                const Icon = activity.icon

                                return (
                                    <div key={activity.title} className="relative flex gap-3">
                                        {index !== activities.length - 1 && (
                                            <span className="absolute left-[17px] top-10 h-8 w-px bg-[#eee8df]" />
                                        )}
                                        <div
                                            className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                                            style={{
                                                backgroundColor: `${activity.color}17`,
                                                color: activity.color
                                            }}
                                        >
                                            <Icon size={16} />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-semibold text-[#493728]">{activity.title}</p>
                                            <p className="mt-1 text-[10px] text-[#a19487]">{activity.description}</p>
                                            <p className="mt-1.5 text-[9px] font-medium text-[#a99d90]">{activity.time}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </Surface>
            </section>

            <Surface>
                <section className="overflow-hidden rounded-[22px] border border-[#49392b] bg-[#30251d] shadow-xl shadow-[#493728]/10">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b18a58]/15 text-[#d3b58e]">
                                <Terminal size={17} />
                            </div>
                            <div>
                                <h2 className="text-sm font-bold text-[#f5eee4]">Neural Activity Console</h2>
                                <p className="mt-1 text-[10px] text-[#b3a392]">
                                    System event stream · Diagnostic preview
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 rounded-full border border-[#718477]/25 bg-[#718477]/10 px-3 py-1.5 text-[9px] font-bold text-[#a9c1aa]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8aab8e]" />
                            STREAM ACTIVE
                        </div>
                    </div>

                    <div className="space-y-3 px-5 py-5 sm:px-6">
                        {displayedLogs.map((log, index) => (
                            <div key={`${log.time}-${index}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px]">
                                <span className="text-[#998a79]">{log.time}</span>
                                <span className={`w-14 font-bold ${
                                    log.type === 'SUCCESS'
                                        ? 'text-[#9fbd9f]'
                                        : log.type === 'INFO'
                                            ? 'text-[#c8ae89]'
                                            : 'text-[#d0b38c]'
                                }`}>
                                    {log.type}
                                </span>
                                <span className="text-[#e1d6c9]">{log.message}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3 sm:px-6">
                        <span className="text-[9px] text-[#a39483]">NOVA CORE / SYSTEM LOGS</span>
                        <button
                            onClick={() => setShowAllLogs(!showAllLogs)}
                            className="flex items-center gap-2 text-[10px] font-semibold text-[#d2b58e] transition hover:text-white"
                        >
                            {showAllLogs ? 'Show less' : 'View all events'}
                            <ArrowUpRight size={13} />
                        </button>
                    </div>
                </section>
            </Surface>

            <Surface>
                <section className="relative isolate overflow-hidden rounded-[22px] border border-[#dfd2c1] bg-[#f4eee5] p-5 sm:p-7">
                    <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[#b18a58]/15 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#718477]/10 blur-3xl" />

                    <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#493728] text-[#e5d1b3] shadow-lg shadow-[#493728]/15">
                                <SparklesIcon size={23} />
                            </div>
                            <div>
                                <span className="text-[9px] font-bold tracking-[0.2em] text-[#a77b50]">
                                    THE NEXT GENERATION OF AI
                                </span>
                                <h2 className="mt-1 text-lg font-bold tracking-tight text-[#382b20]">
                                    Turn intelligence into impact.
                                </h2>
                                <p className="mt-1 max-w-xl text-xs leading-5 text-[#928474]">
                                    Discover model performance, identify hidden opportunities,
                                    and build smarter workflows with your AI infrastructure.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={scrollToModels}
                            className="group flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#493728] px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#76583d]"
                        >
                            <WandSparkles size={15} />
                            Explore Models
                            <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                        </button>
                    </div>
                </section>
            </Surface>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8dfd4] pt-4 text-[10px] text-[#a19487]">
                <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#493728] text-[#e5d1b3]">
                        <BrainCircuit size={14} />
                    </div>
                    <span className="font-bold tracking-wider text-[#65513d]">NOVA AI</span>
                    <span>Intelligence Command Center</span>
                </div>
                <div className="flex items-center gap-3">
                    <span>Dashboard Preview</span>
                    <span className="h-1 w-1 rounded-full bg-[#c8b9a7]" />
                    <span>Version 4.2.1</span>
                </div>
            </footer>

            <AnimatePresence>
                {activeModel && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#211910]/45 p-4 backdrop-blur-sm"
                        onClick={() => setActiveModel(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.97 }}
                            onClick={(event) => event.stopPropagation()}
                            className="w-full max-w-md rounded-[25px] border border-[#e7dccf] bg-[#fffdf9] p-6 shadow-2xl"
                        >
                            <div className="flex items-start justify-between">
                                <div
                                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                                    style={{
                                        color: activeModel.color,
                                        backgroundColor: `${activeModel.color}18`
                                    }}
                                >
                                    <activeModel.icon size={23} />
                                </div>
                                <button
                                    onClick={() => setActiveModel(null)}
                                    className="rounded-xl p-2 text-[#988a7b] hover:bg-[#f3eee7]"
                                >
                                    <X size={17} />
                                </button>
                            </div>

                            <h2 className="mt-5 text-xl font-bold text-[#382b20]">
                                {activeModel.name}
                            </h2>
                            <p className="mt-1 text-xs text-[#9a8d7e]">
                                {activeModel.subtitle} · {activeModel.version}
                            </p>
                            <p className="mt-4 text-xs leading-6 text-[#807263]">
                                {activeModel.description}
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-[#f5f1eb] p-3">
                                    <p className="text-[10px] text-[#9a8d7e]">Requests</p>
                                    <p className="mt-1 text-lg font-bold text-[#493728]">{activeModel.requests}</p>
                                </div>
                                <div className="rounded-xl bg-[#f5f1eb] p-3">
                                    <p className="text-[10px] text-[#9a8d7e]">Accuracy</p>
                                    <p className="mt-1 text-lg font-bold text-[#493728]">{activeModel.accuracy}</p>
                                </div>
                            </div>

                            <div className="mt-5">
                                <div className="mb-2 flex justify-between text-[10px]">
                                    <span className="text-[#998a7b]">Resource utilization</span>
                                    <span className="font-bold text-[#493728]">{activeModel.usage}%</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-[#eee8df]">
                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: `${activeModel.usage}%`,
                                            backgroundColor: activeModel.color
                                        }}
                                    />
                                </div>
                            </div>

                            <button
                                onClick={() => setActiveModel(null)}
                                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#493728] py-3 text-xs font-bold text-white transition hover:bg-[#76583d]"
                            >
                                <CircleCheck size={14} />
                                Done
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
