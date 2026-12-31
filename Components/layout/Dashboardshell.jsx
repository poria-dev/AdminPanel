
'use client'

import { useState } from 'react'
import { Menu } from 'lucide-react'
import Footer from './Footer'
import Sidebar from './Sidebar'
import Header from './Header'
import NOVAChatWidget from '@/Components/AI/NOVAChatWidget'

export default function DashboardShell({ children }) {
    const [collapsed, setCollapsed] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    const toggleSidebar = () => {
        setCollapsed((prev) => !prev)
    }

    const closeSidebar = () => {
        setMobileOpen(false)
    }

    return (
        <div className="min-h-screen bg-[#FAFAFA]">
            <Sidebar
                collapsed={collapsed}
                onToggle={toggleSidebar}
                mobileOpen={mobileOpen}
                onClose={closeSidebar}
            />

            <main
                className={`min-h-screen transition-[margin] duration-300 ease-in-out ${collapsed
                        ? 'lg:ml-[88px]'
                        : 'lg:ml-[260px]'
                    }`}
            >
                <div className="flex h-[60px] items-center gap-3 border-b border-zinc-200 bg-white px-5 lg:hidden">
                    <button
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open sidebar"
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
                    >
                        <Menu size={21} />
                    </button>

                    <span className="text-sm font-bold tracking-tight text-zinc-900">
                        NOVA
                    </span>
                </div>

                <Header />

                <div className="mx-auto w-full max-w-[1800px] px-5 py-7 sm:px-6 lg:px-8 lg:py-8">
                    {children}
                    <Footer />
                </div>
            </main>

            <NOVAChatWidget />
        </div>
    )
}
