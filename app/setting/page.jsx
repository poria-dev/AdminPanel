
'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import {
    Settings,
    UserRound,
    Building2,
    Bell,
    ShieldCheck,
    Palette,
    Globe2,
    Mail,
    LockKeyhole,
    Camera,
    Check,
    ChevronRight,
    Sparkles,
    Save,
    RotateCcw,
    Eye,
    EyeOff,
    Monitor,
    Moon,
    Sun,
    Smartphone,
    Laptop,
    KeyRound,
    LogOut,
    Trash2,
    AlertTriangle,
    CheckCircle2,
    X,
    CreditCard,
    Database,
    Clock3,
    Languages,
    CircleHelp,
    ArrowUpRight,
    SlidersHorizontal,
    Fingerprint,
    Shield,
    Zap
} from 'lucide-react'

const DEFAULT_SETTINGS = {
    profile: {
        name: 'Alex Morgan',
        email: 'alex.morgan@example.com',
        phone: '+1 202 555 0148',
        role: 'Workspace Administrator',
        location: 'New York, USA',
        bio: 'Building better experiences through technology.'
    },
    workspace: {
        name: 'NOVA Workspace',
        website: 'www.novaworkspace.com',
        timezone: 'America/New_York',
        language: 'English',
        dateFormat: 'MM/DD/YYYY'
    },
    notifications: {
        email: true,
        push: true,
        security: true,
        activity: false,
        marketing: false,
        weekly: true,
        updates: true
    },
    appearance: {
        theme: 'light',
        accent: 'bronze',
        compact: false,
        animations: true
    },
    security: {
        twoFactor: true,
        loginAlerts: true,
        sessionTimeout: '30',
        visibility: 'private'
    },
    preferences: {
        currency: 'USD',
        dashboard: 'Overview',
        weekStart: 'Monday'
    }
}

const NAV_ITEMS = [
    { id: 'profile', label: 'My profile', description: 'Personal information', icon: UserRound },
    { id: 'workspace', label: 'Workspace', description: 'Company preferences', icon: Building2 },
    { id: 'notifications', label: 'Notifications', description: 'Alerts and updates', icon: Bell },
    { id: 'appearance', label: 'Appearance', description: 'Theme and interface', icon: Palette },
    { id: 'security', label: 'Security', description: 'Account protection', icon: ShieldCheck },
    { id: 'preferences', label: 'Preferences', description: 'Language and region', icon: Globe2 }
]

const inputClass = 'h-11 w-full rounded-xl border border-zinc-200 bg-[#FAFAF9] px-3.5 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 focus:border-[#B18A58] focus:bg-white focus:ring-4 focus:ring-[#B18A58]/10'

function Toggle({ checked, onChange }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition duration-300 ${
                checked ? 'bg-[#9B7B52]' : 'bg-zinc-200'
            }`}
        >
            <motion.span
                animate={{ x: checked ? 20 : 2 }}
                className="absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm"
            />
        </button>
    )
}

function SectionTitle({ eyebrow, title, description, icon: Icon }) {
    return (
        <div className="mb-7 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F1EBE2] text-[#947650]">
                <Icon size={20} />
            </div>
            <div>
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#A18A69]">
                    {eyebrow}
                </p>
                <h2 className="text-xl font-bold tracking-tight text-zinc-900">
                    {title}
                </h2>
                <p className="mt-1 text-xs leading-5 text-zinc-400">
                    {description}
                </p>
            </div>
        </div>
    )
}

function Field({ label, description, children }) {
    return (
        <div className="grid gap-2 border-b border-zinc-100 py-5 last:border-0 sm:grid-cols-[1fr_1.15fr] sm:items-center">
            <div>
                <p className="text-xs font-semibold text-zinc-700">{label}</p>
                {description && (
                    <p className="mt-1 text-[10px] leading-5 text-zinc-400">
                        {description}
                    </p>
                )}
            </div>
            <div className="min-w-0">{children}</div>
        </div>
    )
}

function SettingToggle({ title, description, checked, onChange }) {
    return (
        <div className="flex items-center justify-between gap-4 border-b border-zinc-100 py-4 last:border-0">
            <div>
                <p className="text-xs font-semibold text-zinc-700">{title}</p>
                <p className="mt-1 text-[10px] leading-5 text-zinc-400">{description}</p>
            </div>
            <Toggle checked={checked} onChange={onChange} />
        </div>
    )
}

function ColorOption({ color, active, onClick, name }) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={name}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 transition ${
                active ? 'border-zinc-800 scale-105' : 'border-transparent hover:scale-105'
            }`}
        >
            <span className="h-6 w-6 rounded-lg" style={{ background: color }} />
            {active && <Check size={12} className="absolute text-white" />}
        </button>
    )
}

function Toast({ message, onClose }) {
    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-2xl"
                >
                    <CheckCircle2 size={19} className="text-emerald-500" />
                    <span className="text-xs font-semibold text-zinc-800">{message}</span>
                    <button onClick={onClose} className="ml-2 text-zinc-400">
                        <X size={15} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile')
    const [settings, setSettings] = useState(DEFAULT_SETTINGS)
    const [mounted, setMounted] = useState(false)
    const [toast, setToast] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [password, setPassword] = useState('')

    useEffect(() => {
        try {
            const saved = localStorage.getItem('nova-workspace-settings')
            if (saved) {
                const parsed = JSON.parse(saved)
                setSettings({
                    ...DEFAULT_SETTINGS,
                    ...parsed,
                    profile: { ...DEFAULT_SETTINGS.profile, ...parsed.profile },
                    workspace: { ...DEFAULT_SETTINGS.workspace, ...parsed.workspace },
                    notifications: { ...DEFAULT_SETTINGS.notifications, ...parsed.notifications },
                    appearance: { ...DEFAULT_SETTINGS.appearance, ...parsed.appearance },
                    security: { ...DEFAULT_SETTINGS.security, ...parsed.security },
                    preferences: { ...DEFAULT_SETTINGS.preferences, ...parsed.preferences }
                })
            }
        } catch {
            setSettings(DEFAULT_SETTINGS)
        }

        setMounted(true)
    }, [])

    useEffect(() => {
        if (mounted) {
            localStorage.setItem('nova-workspace-settings', JSON.stringify(settings))
        }
    }, [settings, mounted])

    useEffect(() => {
        if (!toast) return
        const timer = setTimeout(() => setToast(''), 3000)
        return () => clearTimeout(timer)
    }, [toast])

    const update = (section, key, value) => {
        setSettings((current) => ({
            ...current,
            [section]: {
                ...current[section],
                [key]: value
            }
        }))
    }

    const saveSettings = () => {
        localStorage.setItem('nova-workspace-settings', JSON.stringify(settings))
        setToast('Settings saved successfully.')
    }

    const resetSettings = () => {
        setSettings(DEFAULT_SETTINGS)
        localStorage.setItem('nova-workspace-settings', JSON.stringify(DEFAULT_SETTINGS))
        setToast('Settings restored to default.')
    }

    const activeItem = NAV_ITEMS.find((item) => item.id === activeTab)
    const ActiveIcon = activeItem?.icon || Settings

    const renderProfile = () => (
        <>
            <SectionTitle
                eyebrow="PERSONAL INFORMATION"
                title="Your profile"
                description="Manage your personal information and how others see you."
                icon={UserRound}
            />

            <div className="mb-7 flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-100 bg-[#FAFAF9] p-4">
                <div className="relative">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B18A58] to-[#6B5740] text-xl font-bold text-white shadow-lg">
                        {settings.profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                    </div>
                    <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white">
                        <Check size={11} />
                    </span>
                </div>

                <div className="flex-1">
                    <h3 className="text-sm font-bold text-zinc-800">{settings.profile.name}</h3>
                    <p className="mt-1 text-[10px] text-zinc-400">{settings.profile.role}</p>
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Verified account
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => setToast('Avatar upload requires a storage service.')}
                    className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-[10px] font-semibold text-zinc-600 hover:bg-zinc-50"
                >
                    <Camera size={14} />
                    Change photo
                </button>
            </div>

            <Field label="Full name" description="Your public display name.">
                <input
                    className={inputClass}
                    value={settings.profile.name}
                    onChange={(e) => update('profile', 'name', e.target.value)}
                />
            </Field>

            <Field label="Email address" description="Your primary account email.">
                <input
                    type="email"
                    className={inputClass}
                    value={settings.profile.email}
                    onChange={(e) => update('profile', 'email', e.target.value)}
                />
            </Field>

            <Field label="Phone number">
                <input
                    className={inputClass}
                    value={settings.profile.phone}
                    onChange={(e) => update('profile', 'phone', e.target.value)}
                />
            </Field>

            <Field label="Location">
                <input
                    className={inputClass}
                    value={settings.profile.location}
                    onChange={(e) => update('profile', 'location', e.target.value)}
                />
            </Field>

            <Field label="About you" description="A short introduction about yourself.">
                <textarea
                    rows={3}
                    className={`${inputClass} h-auto resize-none py-3`}
                    value={settings.profile.bio}
                    onChange={(e) => update('profile', 'bio', e.target.value)}
                />
            </Field>
        </>
    )

    const renderWorkspace = () => (
        <>
            <SectionTitle
                eyebrow="WORKSPACE CONFIGURATION"
                title="Workspace settings"
                description="Customize your organization and workspace details."
                icon={Building2}
            />

            <div className="mb-6 flex items-center gap-3 rounded-2xl bg-[#29251F] p-5 text-white">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8BD95] text-[#29251F]">
                    <Building2 size={22} />
                </div>
                <div>
                    <p className="text-sm font-bold">{settings.workspace.name}</p>
                    <p className="mt-1 text-[10px] text-white/40">Professional workspace</p>
                </div>
                <span className="ml-auto rounded-full bg-emerald-400/10 px-3 py-1.5 text-[9px] font-semibold text-emerald-300">
                    Active
                </span>
            </div>

            <Field label="Workspace name">
                <input
                    className={inputClass}
                    value={settings.workspace.name}
                    onChange={(e) => update('workspace', 'name', e.target.value)}
                />
            </Field>

            <Field label="Website">
                <input
                    className={inputClass}
                    value={settings.workspace.website}
                    onChange={(e) => update('workspace', 'website', e.target.value)}
                />
            </Field>

            <Field label="Default language">
                <select
                    className={inputClass}
                    value={settings.workspace.language}
                    onChange={(e) => update('workspace', 'language', e.target.value)}
                >
                    <option>English</option>
                    <option>German</option>
                    <option>French</option>
                    <option>Spanish</option>
                    <option>Persian</option>
                </select>
            </Field>

            <Field label="Timezone">
                <select
                    className={inputClass}
                    value={settings.workspace.timezone}
                    onChange={(e) => update('workspace', 'timezone', e.target.value)}
                >
                    <option value="America/New_York">New York (UTC-5)</option>
                    <option value="Europe/London">London (UTC+0)</option>
                    <option value="Europe/Berlin">Berlin (UTC+1)</option>
                    <option value="Asia/Dubai">Dubai (UTC+4)</option>
                    <option value="Asia/Tehran">Tehran (UTC+3:30)</option>
                    <option value="Asia/Tokyo">Tokyo (UTC+9)</option>
                </select>
            </Field>

            <Field label="Date format">
                <select
                    className={inputClass}
                    value={settings.workspace.dateFormat}
                    onChange={(e) => update('workspace', 'dateFormat', e.target.value)}
                >
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                </select>
            </Field>
        </>
    )

    const renderNotifications = () => (
        <>
            <SectionTitle
                eyebrow="STAY INFORMED"
                title="Notifications"
                description="Choose what you want to be notified about."
                icon={Bell}
            />

            <div className="mb-6 rounded-2xl border border-[#E9DDCB] bg-[#F8F5F0] p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#9B7B52]">
                        <Mail size={18} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-zinc-800">Notification preferences</p>
                        <p className="mt-1 text-[10px] text-zinc-500">Control how NOVA communicates with you.</p>
                    </div>
                </div>
            </div>

            <SettingToggle
                title="Email notifications"
                description="Receive important account updates through email."
                checked={settings.notifications.email}
                onChange={(v) => update('notifications', 'email', v)}
            />

            <SettingToggle
                title="Push notifications"
                description="Receive browser and device notifications."
                checked={settings.notifications.push}
                onChange={(v) => update('notifications', 'push', v)}
            />

            <SettingToggle
                title="Security alerts"
                description="Get notified about unusual login activity."
                checked={settings.notifications.security}
                onChange={(v) => update('notifications', 'security', v)}
            />

            <SettingToggle
                title="Team activity"
                description="Updates when members make important changes."
                checked={settings.notifications.activity}
                onChange={(v) => update('notifications', 'activity', v)}
            />

            <SettingToggle
                title="Weekly summary"
                description="A weekly overview of workspace performance."
                checked={settings.notifications.weekly}
                onChange={(v) => update('notifications', 'weekly', v)}
            />

            <SettingToggle
                title="Product updates"
                description="News about new features and improvements."
                checked={settings.notifications.updates}
                onChange={(v) => update('notifications', 'updates', v)}
            />

            <SettingToggle
                title="Marketing emails"
                description="Occasional announcements and special offers."
                checked={settings.notifications.marketing}
                onChange={(v) => update('notifications', 'marketing', v)}
            />
        </>
    )

    const renderAppearance = () => (
        <>
            <SectionTitle
                eyebrow="MAKE IT YOURS"
                title="Appearance"
                description="Personalize the look and feel of your workspace."
                icon={Palette}
            />

            <Field label="Interface theme" description="Choose your preferred appearance.">
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { id: 'light', label: 'Light', icon: Sun },
                        { id: 'dark', label: 'Dark', icon: Moon },
                        { id: 'system', label: 'System', icon: Monitor }
                    ].map((item) => {
                        const Icon = item.icon
                        const active = settings.appearance.theme === item.id

                        return (
                            <button
                                key={item.id}
                                onClick={() => update('appearance', 'theme', item.id)}
                                className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition ${
                                    active
                                        ? 'border-[#B18A58] bg-[#F8F5F0] text-[#8B704C]'
                                        : 'border-zinc-200 text-zinc-500 hover:bg-zinc-50'
                                }`}
                            >
                                <Icon size={19} />
                                <span className="text-[10px] font-semibold">{item.label}</span>
                            </button>
                        )
                    })}
                </div>
            </Field>

            <Field label="Accent color" description="Choose your interface accent.">
                <div className="flex flex-wrap items-center gap-2">
                    {[
                        { id: 'bronze', color: '#B18A58', label: 'Bronze' },
                        { id: 'olive', color: '#647B75', label: 'Olive' },
                        { id: 'violet', color: '#8B75D7', label: 'Violet' },
                        { id: 'blue', color: '#6299C5', label: 'Blue' },
                        { id: 'rose', color: '#C27C91', label: 'Rose' }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => update('appearance', 'accent', item.id)}
                            title={item.label}
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 transition ${
                                settings.appearance.accent === item.id
                                    ? 'border-zinc-800 scale-105'
                                    : 'border-transparent hover:scale-105'
                            }`}
                        >
                            <span className="h-6 w-6 rounded-lg" style={{ background: item.color }} />
                        </button>
                    ))}
                </div>
            </Field>

            <SettingToggle
                title="Compact layout"
                description="Use a denser layout to fit more content on screen."
                checked={settings.appearance.compact}
                onChange={(v) => update('appearance', 'compact', v)}
            />

            <SettingToggle
                title="Interface animations"
                description="Enable smooth transitions and motion effects."
                checked={settings.appearance.animations}
                onChange={(v) => update('appearance', 'animations', v)}
            />

            <div className="mt-6 rounded-2xl border border-zinc-100 bg-zinc-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold text-zinc-700">
                    <Sparkles size={15} className="text-[#B18A58]" />
                    Interface preview
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                    <div className="h-9 w-9 rounded-xl bg-[#B18A58]" />
                    <div className="flex-1">
                        <div className="h-2 w-24 rounded-full bg-zinc-800" />
                        <div className="mt-2 h-2 w-16 rounded-full bg-zinc-200" />
                    </div>
                    <div className="rounded-lg bg-[#B18A58] px-3 py-2 text-[9px] font-bold text-white">
                        Button
                    </div>
                </div>
            </div>
        </>
    )

    const renderSecurity = () => (
        <>
            <SectionTitle
                eyebrow="PROTECT YOUR ACCOUNT"
                title="Security & privacy"
                description="Keep your account secure and manage access."
                icon={ShieldCheck}
            />

            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-600">
                    <ShieldCheck size={21} />
                </div>
                <div>
                    <p className="text-xs font-bold text-emerald-800">Your account is protected</p>
                    <p className="mt-1 text-[10px] text-emerald-700/70">Keep your security settings up to date.</p>
                </div>
            </div>

            <SettingToggle
                title="Two-factor authentication"
                description="Require an additional verification step when signing in."
                checked={settings.security.twoFactor}
                onChange={(v) => update('security', 'twoFactor', v)}
            />

            <SettingToggle
                title="Login notifications"
                description="Receive alerts when a new device signs into your account."
                checked={settings.security.loginAlerts}
                onChange={(v) => update('security', 'loginAlerts', v)}
            />

            <Field label="Session timeout" description="Automatically end inactive sessions.">
                <select
                    className={inputClass}
                    value={settings.security.sessionTimeout}
                    onChange={(e) => update('security', 'sessionTimeout', e.target.value)}
                >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                    <option value="never">Never</option>
                </select>
            </Field>

            <Field label="Profile visibility">
                <select
                    className={inputClass}
                    value={settings.security.visibility}
                    onChange={(e) => update('security', 'visibility', e.target.value)}
                >
                    <option value="private">Private</option>
                    <option value="team">Workspace members</option>
                    <option value="public">Public</option>
                </select>
            </Field>

            <div className="mt-7 rounded-2xl border border-zinc-200 p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600">
                        <KeyRound size={18} />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs font-bold text-zinc-800">Change password</p>
                        <p className="mt-1 text-[10px] text-zinc-400">Update your account password.</p>
                    </div>
                </div>

                <div className="relative mt-4">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter a new password"
                        className={`${inputClass} pr-11`}
                    />
                    <button
                        onClick={() => setShowPassword((value) => !value)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                    >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                </div>

                <button
                    onClick={() => {
                        if (password.length < 8) {
                            setToast('Password must be at least 8 characters.')
                            return
                        }
                        setPassword('')
                        setToast('Password change requires backend authentication.')
                    }}
                    className="mt-3 rounded-xl bg-zinc-900 px-4 py-2.5 text-[10px] font-semibold text-white hover:bg-[#806B4D]"
                >
                    Update password
                </button>
            </div>

            <div className="mt-5 rounded-2xl border border-rose-100 bg-rose-50/50 p-4">
                <div className="flex items-start gap-3">
                    <AlertTriangle size={18} className="mt-0.5 shrink-0 text-rose-500" />
                    <div>
                        <p className="text-xs font-bold text-rose-700">Danger zone</p>
                        <p className="mt-1 text-[10px] leading-5 text-rose-600/70">
                            Account deletion and active session management require server-side authentication.
                        </p>
                        <button
                            onClick={() => setToast('Account deletion is not available in local demo mode.')}
                            className="mt-3 flex items-center gap-2 rounded-lg border border-rose-200 bg-white px-3 py-2 text-[10px] font-semibold text-rose-600"
                        >
                            <Trash2 size={13} />
                            Delete account
                        </button>
                    </div>
                </div>
            </div>
        </>
    )

    const renderPreferences = () => (
        <>
            <SectionTitle
                eyebrow="REGIONAL SETTINGS"
                title="Preferences"
                description="Configure your language, currency and dashboard behavior."
                icon={Globe2}
            />

            <Field label="Language" description="Your preferred interface language.">
                <select
                    className={inputClass}
                    value={settings.workspace.language}
                    onChange={(e) => update('workspace', 'language', e.target.value)}
                >
                    <option>English</option>
                    <option>German</option>
                    <option>French</option>
                    <option>Spanish</option>
                    <option>Persian</option>
                </select>
            </Field>

            <Field label="Currency" description="Default currency for financial information.">
                <select
                    className={inputClass}
                    value={settings.preferences.currency}
                    onChange={(e) => update('preferences', 'currency', e.target.value)}
                >
                    <option value="USD">USD — US Dollar</option>
                    <option value="EUR">EUR — Euro</option>
                    <option value="GBP">GBP — British Pound</option>
                    <option value="AED">AED — UAE Dirham</option>
                    <option value="IRR">IRR — Iranian Rial</option>
                </select>
            </Field>

            <Field label="Default dashboard">
                <select
                    className={inputClass}
                    value={settings.preferences.dashboard}
                    onChange={(e) => update('preferences', 'dashboard', e.target.value)}
                >
                    <option>Overview</option>
                    <option>Analytics</option>
                    <option>Payments</option>
                    <option>Users</option>
                    <option>Real Estate</option>
                </select>
            </Field>

            <Field label="First day of the week">
                <select
                    className={inputClass}
                    value={settings.preferences.weekStart}
                    onChange={(e) => update('preferences', 'weekStart', e.target.value)}
                >
                    <option>Monday</option>
                    <option>Sunday</option>
                    <option>Saturday</option>
                </select>
            </Field>

            <div className="mt-7 rounded-2xl bg-[#29251F] p-5 text-white">
                <div className="flex items-center gap-3">
                    <Globe2 size={20} className="text-[#D8BD95]" />
                    <div>
                        <p className="text-xs font-bold">Regional configuration</p>
                        <p className="mt-1 text-[10px] text-white/40">Your current workspace preferences</p>
                    </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/[0.07] p-3">
                        <p className="text-[9px] text-white/40">Language</p>
                        <p className="mt-2 text-xs font-semibold">{settings.workspace.language}</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.07] p-3">
                        <p className="text-[9px] text-white/40">Currency</p>
                        <p className="mt-2 text-xs font-semibold">{settings.preferences.currency}</p>
                    </div>
                </div>
            </div>
        </>
    )

    const renderContent = () => {
        switch (activeTab) {
            case 'profile':
                return renderProfile()
            case 'workspace':
                return renderWorkspace()
            case 'notifications':
                return renderNotifications()
            case 'appearance':
                return renderAppearance()
            case 'security':
                return renderSecurity()
            case 'preferences':
                return renderPreferences()
            default:
                return renderProfile()
        }
    }

    return (
        <div className="min-h-screen bg-[#FAFAF9] px-4 pb-12 pt-6 text-zinc-900 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1450px]">

                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A18A69]">
                            <Settings size={14} />
                            NOVA / CONFIGURATION
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Settings
                        </h1>
                        <p className="mt-2 text-sm text-zinc-400">
                            Manage your account, workspace and preferences.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={resetSettings}
                            className="flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-500 transition hover:bg-zinc-50"
                        >
                            <RotateCcw size={14} />
                            <span className="hidden sm:inline">Reset</span>
                        </button>
                        <button
                            onClick={saveSettings}
                            className="flex h-10 items-center gap-2 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white shadow-lg shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:bg-[#806B4D]"
                        >
                            <Save size={14} />
                            Save changes
                        </button>
                    </div>
                </div>

                <motion.section
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative mb-7 overflow-hidden rounded-[26px] bg-[#29251F] p-6 text-white shadow-[0_20px_60px_rgba(41,37,31,0.12)] sm:p-8"
                >
                    <div className="absolute -right-20 -top-36 h-80 w-80 rounded-full border border-white/[0.07]" />
                    <div className="absolute -right-4 -top-24 h-64 w-64 rounded-full border border-white/[0.07]" />
                    <div className="absolute -bottom-24 left-[40%] h-52 w-52 rounded-full bg-[#B18A58]/15 blur-[70px]" />

                    <div className="relative flex flex-wrap items-center justify-between gap-6">
                        <div className="max-w-lg">
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[9px] font-bold tracking-wider text-[#D8BD95]">
                                <Sparkles size={12} />
                                CONTROL CENTER
                            </div>
                            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                                Everything,
                                <br />
                                <span className="text-[#D8BD95]">under your control.</span>
                            </h2>
                            <p className="mt-3 max-w-sm text-xs leading-6 text-white/45">
                                Your workspace is personal. Shape every detail to match the way you work.
                            </p>
                        </div>

                        <div className="relative flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40">
                            <div className="absolute inset-0 rounded-full border border-white/10" />
                            <div className="absolute inset-4 rounded-full border border-white/10" />
                            <div className="absolute inset-8 rounded-full bg-[#D8BD95]/10 blur-xl" />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-2 rounded-full border border-dashed border-[#D8BD95]/40"
                            />
                            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] shadow-2xl backdrop-blur-xl sm:h-20 sm:w-20">
                                <Settings size={34} className="text-[#D8BD95]" />
                            </div>
                            <Sparkles size={16} className="absolute right-1 top-7 text-[#D8BD95]" />
                            <Zap size={14} className="absolute bottom-4 left-2 text-[#D8BD95]" />
                        </div>
                    </div>
                </motion.section>

                <div className="grid items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">

                    <aside className="rounded-2xl border border-zinc-200/80 bg-white p-3 shadow-sm">
                        <div className="px-3 pb-4 pt-3">
                            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                                GENERAL SETTINGS
                            </p>
                        </div>

                        <div className="space-y-1">
                            {NAV_ITEMS.map((item) => {
                                const Icon = item.icon
                                const active = activeTab === item.id

                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                                            active
                                                ? 'bg-[#F4EFE7] text-[#876B46]'
                                                : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800'
                                        }`}
                                    >
                                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                                            active
                                                ? 'bg-white text-[#9B7B52] shadow-sm'
                                                : 'bg-zinc-50 text-zinc-400 group-hover:bg-white'
                                        }`}>
                                            <Icon size={17} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold">{item.label}</p>
                                            <p className={`mt-1 text-[9px] ${
                                                active ? 'text-[#A18A69]' : 'text-zinc-400'
                                            }`}>
                                                {item.description}
                                            </p>
                                        </div>

                                        {active && <ChevronRight size={15} />}
                                    </button>
                                )
                            })}
                        </div>

                        <div className="mt-5 rounded-xl bg-[#29251F] p-4 text-white">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#D8BD95]">
                                <CircleHelp size={16} />
                            </div>
                            <p className="mt-3 text-xs font-bold">Need some help?</p>
                            <p className="mt-1 text-[10px] leading-5 text-white/40">
                                Explore workspace support and documentation.
                            </p>
                            <button
                                onClick={() => setToast('Help center is not connected yet.')}
                                className="mt-3 flex items-center gap-1 text-[10px] font-semibold text-[#D8BD95]"
                            >
                                Visit help center
                                <ArrowUpRight size={12} />
                            </button>
                        </div>
                    </aside>

                    <main className="min-w-0 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 sm:px-7">
                            <div className="flex items-center gap-2 text-[10px] font-medium text-zinc-400">
                                Settings
                                <ChevronRight size={12} />
                                <span className="font-bold text-zinc-700">{activeItem?.label}</span>
                            </div>
                            <span className="flex items-center gap-1.5 text-[9px] font-semibold text-emerald-600">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Local changes
                            </span>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                transition={{ duration: 0.18 }}
                                className="p-5 sm:p-7 lg:p-8"
                            >
                                {renderContent()}
                            </motion.div>
                        </AnimatePresence>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 bg-zinc-50/50 px-5 py-4 sm:px-7">
                            <p className="text-[10px] text-zinc-400">
                                Changes are stored locally in this browser.
                            </p>
                            <button
                                onClick={saveSettings}
                                className="flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-[10px] font-bold text-white transition hover:bg-[#806B4D]"
                            >
                                <Check size={13} />
                                Save preferences
                            </button>
                        </div>
                    </main>
                </div>

                <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 text-[10px] text-zinc-400">
                    <p>© 2026 NOVA Workspace. All rights reserved.</p>
                    <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        All systems operational
                        <span>·</span>
                        Settings v2.0
                    </div>
                </footer>
            </div>

            <Toast message={toast} onClose={() => setToast('')} />
        </div>
    )
}
