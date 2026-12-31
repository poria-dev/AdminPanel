
'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
    Bot,
    X,
    Send,
    Sparkles,
    Plus,
    MessageCircle,
    Minimize2,
    ArrowUp,
    Circle,
    Zap,
    RotateCcw
} from 'lucide-react'

const suggestions = [
    'وضعیت کلی سیستم چطوره؟',
    'عملکرد هوش مصنوعی رو تحلیل کن',
    'چطور فروش رو افزایش بدم؟'
]

function NovaAvatar({ size = 48 }) {
    return (
        <div
            className="relative shrink-0"
            style={{ width: size, height: size }}
        >
            <div className="absolute inset-0 rounded-full bg-[#B18A58]/20 blur-xl" />

            <svg viewBox="0 0 100 100" className="relative h-full w-full">
                <defs>
                    <linearGradient id="novaBody" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#F4E6D0" />
                        <stop offset="55%" stopColor="#C5A477" />
                        <stop offset="100%" stopColor="#76563C" />
                    </linearGradient>

                    <linearGradient id="novaFace" x1="0" y1="0" x2="0.8" y2="1">
                        <stop offset="0%" stopColor="#4D392D" />
                        <stop offset="100%" stopColor="#211B17" />
                    </linearGradient>

                    <linearGradient id="novaEye" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#D8C19B" />
                        <stop offset="100%" stopColor="#9A754B" />
                    </linearGradient>

                    <filter id="novaGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <ellipse cx="50" cy="91" rx="29" ry="6" fill="#4B382A" opacity=".15" />

                <path
                    d="M50 5 L50 16"
                    stroke="#B18A58"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                <circle cx="50" cy="7" r="5" fill="#C5A477" />

                <rect
                    x="17"
                    y="20"
                    width="66"
                    height="61"
                    rx="25"
                    fill="url(#novaBody)"
                    stroke="#E8D4B5"
                    strokeWidth="2"
                />

                <rect
                    x="23"
                    y="27"
                    width="54"
                    height="46"
                    rx="19"
                    fill="url(#novaFace)"
                />

                <ellipse cx="36" cy="45" rx="6" ry="7" fill="url(#novaEye)" filter="url(#novaGlow)" />
                <ellipse cx="64" cy="45" rx="6" ry="7" fill="url(#novaEye)" filter="url(#novaGlow)" />

                <path
                    d="M42 59 Q50 65 58 59"
                    stroke="#D8C19B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                />

                <path
                    d="M17 43 Q7 43 9 54"
                    stroke="#B18A58"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                />

                <path
                    d="M83 43 Q93 43 91 54"
                    stroke="#B18A58"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                />

                <circle cx="50" cy="78" r="3" fill="#F1DFC2" />
            </svg>
        </div>
    )
}

export default function NOVAChatWidget() {
    const [open, setOpen] = useState(false)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            text: 'سلام! من NOVA هستم؛ دستیار هوشمند پنل شما. می‌تونم در تحلیل اطلاعات، بررسی عملکرد سیستم و پیدا کردن فرصت‌های بهتر کمکت کنم. ✨'
        }
    ])

    const sendMessage = async (value = message) => {
        const text = value.trim()

        if (!text || loading) return

        setMessages(prev => [...prev, { role: 'user', text }])
        setMessage('')
        setLoading(true)

        setTimeout(() => {
            const answer = `درخواستت رو دریافت کردم. برای «${text}» می‌تونم یک تحلیل دقیق‌تر ارائه بدم. در نسخه فعلی، پاسخ‌ها به‌صورت آزمایشی تولید می‌شن و برای تحلیل واقعی اطلاعات پنل باید سرویس هوش مصنوعی به بک‌اند متصل بشه.`

            setMessages(prev => [
                ...prev,
                { role: 'assistant', text: answer }
            ])

            setLoading(false)
        }, 1100)
    }

    const resetChat = () => {
        setMessages([
            {
                role: 'assistant',
                text: 'گفت‌وگوی جدید شروع شد! چه کاری برات انجام بدم؟ ✨'
            }
        ])
    }

    return (
        <div className="fixed bottom-5 right-5 z-[9999] font-sans sm:bottom-7 sm:right-7">
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 25, scale: .94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: .95 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 25 }}
                        className="mb-4 flex h-[min(650px,calc(100dvh-120px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-[28px] border border-[#E7E1D8] bg-[#FAF9F6] shadow-[0_25px_80px_rgba(54,39,28,0.2)]"
                    >
                        <div className="relative overflow-hidden bg-[#39291F] px-5 pb-5 pt-5 text-white">
                            <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-[#B18A58]/20 blur-3xl" />
                            <div className="absolute -bottom-16 left-10 h-32 w-32 rounded-full bg-[#8C7660]/20 blur-3xl" />

                            <div className="relative flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <NovaAvatar size={54} />
                                        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#39291F] bg-[#91A58A]" />
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-bold tracking-wide">NOVA</h3>
                                            <Sparkles size={14} className="text-[#D6B98D]" />
                                        </div>
                                        <p className="mt-1 text-[11px] text-[#D8C9B8]">
                                            AI Intelligence Assistant
                                        </p>
                                        <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-[#BFD0B5]">
                                            <Circle size={6} fill="currentColor" />
                                            Online assistant
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={resetChat}
                                        title="گفت‌وگوی جدید"
                                        className="rounded-xl p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
                                    >
                                        <RotateCcw size={16} />
                                    </button>
                                    <button
                                        onClick={() => setOpen(false)}
                                        title="بستن"
                                        className="rounded-xl p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
                                    >
                                        <X size={19} />
                                    </button>
                                </div>
                            </div>

                            <div className="relative mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2.5">
                                <Zap size={14} className="text-[#D6B98D]" />
                                <span className="text-[11px] text-[#E8DED2]">
                                    آماده کمک به مدیریت هوشمند کسب‌وکار شما
                                </span>
                            </div>
                        </div>

                        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
                            {messages.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-2.5 ${item.role === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    {item.role === 'assistant' && (
                                        <div className="mt-1">
                                            <NovaAvatar size={32} />
                                        </div>
                                    )}

                                    <div
                                        className={`max-w-[84%] rounded-2xl px-3.5 py-3 text-[12px] leading-7 ${
                                            item.role === 'user'
                                                ? 'rounded-tr-sm bg-[#493529] text-white'
                                                : 'rounded-tl-sm border border-[#EAE4DA] bg-white text-[#51463D] shadow-sm'
                                        }`}
                                    >
                                        {item.text}
                                    </div>
                                </motion.div>
                            ))}

                            {loading && (
                                <div className="flex items-center gap-2.5">
                                    <NovaAvatar size={32} />
                                    <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-[#EAE4DA] bg-white px-4 py-4">
                                        {[0, 1, 2].map(i => (
                                            <motion.span
                                                key={i}
                                                animate={{ y: [0, -4, 0] }}
                                                transition={{
                                                    duration: .6,
                                                    repeat: Infinity,
                                                    delay: i * .15
                                                }}
                                                className="h-1.5 w-1.5 rounded-full bg-[#B18A58]"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {messages.length === 1 && (
                            <div className="px-4 pb-3">
                                <p className="mb-2 text-[10px] font-semibold text-[#938477]">
                                    پیشنهادهای شروع گفتگو
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {suggestions.map(item => (
                                        <button
                                            key={item}
                                            onClick={() => sendMessage(item)}
                                            className="rounded-xl border border-[#E8E0D5] bg-white px-3 py-2 text-[10px] text-[#665547] transition hover:border-[#B18A58] hover:bg-[#F5F0E8]"
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="border-t border-[#EAE4DA] bg-white p-3">
                            <form
                                onSubmit={e => {
                                    e.preventDefault()
                                    sendMessage()
                                }}
                                className="flex items-center gap-2 rounded-2xl border border-[#E9E2D8] bg-[#FAF9F6] p-2"
                            >
                                <input
                                    value={message}
                                    onChange={e => setMessage(e.target.value)}
                                    placeholder="از NOVA چیزی بپرس..."
                                    className="min-w-0 flex-1 bg-transparent px-2 text-xs text-[#493529] outline-none placeholder:text-[#AA9E91]"
                                />

                                <button
                                    type="submit"
                                    disabled={!message.trim() || loading}
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#493529] text-white transition hover:bg-[#654936] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ArrowUp size={17} />
                                </button>
                            </form>
                            <p className="mt-2 text-center text-[9px] text-[#A69B8F]">
                                NOVA AI · Intelligent workspace assistant
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex justify-end">
                <motion.button
                    onClick={() => setOpen(prev => !prev)}
                    whileHover={{ scale: 1.06, y: -3 }}
                    whileTap={{ scale: .94 }}
                    className="group relative flex h-[66px] w-[66px] items-center justify-center rounded-[23px] border border-[#D8C5A9] bg-gradient-to-br from-[#F5E9D7] via-[#D6BD98] to-[#A47D53] shadow-[0_10px_35px_rgba(75,53,35,.25)]"
                >
                    <span className="absolute inset-1 rounded-[19px] border border-white/40" />

                    {!open && (
                        <motion.span
                            animate={{ scale: [1, 1.2, 1], opacity: [.5, .15, .5] }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                            className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-[#FAF9F6] bg-[#91A58A]"
                        />
                    )}

                    {open ? (
                        <X size={24} className="relative text-[#39291F]" />
                    ) : (
                        <div className="relative">
                            <NovaAvatar size={53} />
                        </div>
                    )}
                </motion.button>
            </div>

            {!open && (
                <motion.div
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="absolute bottom-3 right-[76px] whitespace-nowrap rounded-xl border border-[#E8E0D5] bg-white px-3 py-2 text-[11px] font-semibold text-[#493529] shadow-lg"
                >
                    Chat with NOVA
                </motion.div>
            )}
        </div>
    )
}
