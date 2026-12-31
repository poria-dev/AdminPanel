
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    CreditCard,
    Building2,
    BrainCircuit,
    Settings,
    HelpCircle,
    PanelLeftClose,
    PanelLeftOpen,
    X,
    ChevronRight
} from 'lucide-react'

const menuItems = [
    {
        title: 'MAIN MENU',
        items: [
            { name: 'Dashboard', href: '/', icon: LayoutDashboard },
            { name: 'E-commerce', href: '/E-commerce', icon: ShoppingBag },
            { name: 'AI Analytics', href: '/AI-Analytics', icon: BrainCircuit },
            { name: 'Payment Dashboard', href: '/Payment-Dashboard', icon: CreditCard },
            { name: 'Real Estate', href: '/Real-Estate', icon: Building2 },
            { name: 'Users', href: '/UserList', icon: Users }
        ]
    }
]

export default function Sidebar({
    collapsed,
    onToggle,
    mobileOpen,
    onClose
}) {
    const pathname = usePathname()
    const currentPath = decodeURIComponent(pathname)

    return (
        <>
            <div
                onClick={onClose}
                className={`fixed inset-0 z-40 bg-zinc-950/30 backdrop-blur-[2px] transition-opacity duration-300 ease-out lg:hidden ${mobileOpen
                    ? 'visible opacity-100'
                    : 'pointer-events-none invisible opacity-0'
                    }`}
            />

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex h-dvh flex-col border-r border-zinc-200/80 bg-white shadow-xl shadow-zinc-950/[0.03] lg:shadow-none will-change-transform ${collapsed ? 'lg:w-[88px]' : 'lg:w-[260px]'
                    } w-[280px] max-w-[85vw] transition-[transform,width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileOpen
                        ? 'translate-x-0'
                        : '-translate-x-full lg:translate-x-0'
                    }`}
            >
                <div
                    className={`flex h-[72px] shrink-0 items-center border-b border-zinc-100 ${collapsed
                        ? 'lg:justify-center lg:px-3'
                        : 'justify-between px-5'
                        }`}
                >
                    <Link
                        href="/"
                        onClick={onClose}
                        className="flex min-w-0 items-center"
                    >
                        <div className={`min-w-0 ${collapsed ? 'lg:hidden' : ''}`}>
                            <h1 className="text-xl font-bold tracking-[-1px] text-zinc-950">
                                NOVA
                            </h1>
                            <p className="mt-0.5 text-[9px] font-semibold tracking-[2.4px] text-zinc-400">
                                ADMIN PANEL
                            </p>
                        </div>
                    </Link>

                    <button
                        onClick={onToggle}
                        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                        className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-900 active:scale-95 lg:flex"
                    >
                        {collapsed ? (
                            <PanelLeftOpen size={18} strokeWidth={1.8} />
                        ) : (
                            <PanelLeftClose size={18} strokeWidth={1.8} />
                        )}
                    </button>

                    <button
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-900 active:scale-95 lg:hidden"
                    >
                        <X size={19} strokeWidth={1.8} />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-6">
                    {menuItems.map((group) => (
                        <div key={group.title}>
                            <p
                                className={`mb-3 px-3 text-[10px] font-semibold tracking-[1.4px] text-zinc-400 transition-opacity duration-200 ${collapsed ? 'lg:opacity-0' : ''
                                    }`}
                            >
                                {group.title}
                            </p>

                            <div className="space-y-1 px-2">
                                {group.items.map((item) => {
                                    const Icon = item.icon
                                    const itemPath = decodeURIComponent(item.href)

                                    const active =
                                        itemPath === '/'
                                            ? currentPath === '/'
                                            : currentPath === itemPath ||
                                            currentPath.startsWith(`${itemPath}/`)

                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={onClose}
                                            title={collapsed ? item.name : ''}
                                            className={`group relative flex h-10 items-center rounded-lg px-3 text-[13px] font-medium transition-[background-color,color,padding] duration-200 ease-out ${collapsed
                                                ? 'lg:justify-center lg:px-0'
                                                : 'gap-3'
                                                } ${active
                                                    ? 'bg-zinc-100 text-zinc-950'
                                                    : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-950'
                                                }`}
                                        >
                                            {active && (
                                                <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-zinc-950" />
                                            )}

                                            <Icon
                                                size={18}
                                                strokeWidth={active ? 2 : 1.7}
                                                className={`shrink-0 transition-colors mx-2 duration-200 ${active
                                                    ? 'text-zinc-950'
                                                    : 'text-zinc-400 group-hover:text-zinc-700'
                                                    }`}
                                            />

                                            <span
                                                className={`min-w-0 flex-1 truncate transition-[opacity] duration-200 ${collapsed
                                                    ? 'lg:pointer-events-none lg:w-0 lg:opacity-0'
                                                    : 'opacity-100'
                                                    }`}
                                            >
                                                {item.name}
                                            </span>

                                            {active && !collapsed && (
                                                <ChevronRight
                                                    size={15}
                                                    className="shrink-0 text-zinc-400"
                                                />
                                            )}
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                <div className="shrink-0 border-t border-zinc-100 p-3">
                    <Link
                        href="/setting"
                        onClick={onClose}
                        title={collapsed ? 'Settings' : ''}
                        className={`mb-1 flex h-10 items-center rounded-lg px-3 text-[13px] font-medium text-zinc-500 transition-colors duration-200 hover:bg-zinc-50 hover:text-zinc-950 ${collapsed
                            ? 'lg:justify-center lg:px-0'
                            : 'gap-3'
                            }`}
                    >
                        <Settings size={18} strokeWidth={1.7} className="shrink-0" />
                        <span className={collapsed ? 'lg:hidden' : ''}>
                            Settings
                        </span>
                    </Link>

                    <button
                        title={collapsed ? 'Help & Support' : ''}
                        className={`flex h-10 w-full items-center rounded-lg px-3 text-[13px] font-medium text-zinc-500 transition-colors duration-200 hover:bg-zinc-50 hover:text-zinc-950 ${collapsed
                            ? 'lg:justify-center lg:px-0'
                            : 'gap-3'
                            }`}
                    >
                        <HelpCircle size={18} strokeWidth={1.7} className="shrink-0" />
                        <span className={`flex-1 whitespace-nowrap text-left ${collapsed ? 'lg:hidden' : ''}`}>
                            Help & Support
                        </span>
                    </button>

                    <div className={`mt-3 border-t border-zinc-100 pt-3 ${collapsed ? 'lg:hidden' : ''}`}>
                        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
                                PR
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-zinc-900">
                                    Admin User
                                </p>
                                <p className="mt-0.5 truncate text-[10px] text-zinc-400">
                                    Administrator
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    )
}
