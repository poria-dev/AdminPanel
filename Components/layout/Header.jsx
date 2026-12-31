
'use client'

import {
    Search,
    Bell,
    ChevronDown,
    Menu,
    Command
} from 'lucide-react'

export default function Header() {
    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-zinc-200 bg-white/90 px-5 backdrop-blur-xl md:px-8">
            <div className="flex items-center gap-4">

                <div className="hidden items-center gap-2 text-sm text-zinc-400 sm:flex">
                    <span>Workspace</span>
                    <span>/</span>
                    <span className="font-semibold text-zinc-900">
                        Overview
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-5">
                <div className="hidden h-10 w-[240px] items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 transition focus-within:border-zinc-400 md:flex">
                    <Search size={17} className="text-zinc-400" />

                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="w-full bg-transparent text-xs text-zinc-800 outline-none placeholder:text-zinc-400"
                    />

                    <div className="flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-1.5 py-1 text-[10px] text-zinc-400">
                        <Command size={10} />
                        K
                    </div>
                </div>

                <button className="relative flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900">
                    <Bell size={19} />
                    <span className="absolute right-[9px] top-[8px] h-2 w-2 rounded-full border-2 border-white bg-red-500" />
                </button>

                <div className="hidden h-8 w-px bg-zinc-200 sm:block" />

                <button className="flex items-center gap-2.5 rounded-xl p-1.5 transition hover:bg-zinc-50">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-xs font-bold text-white">
                        AD
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className="text-xs font-semibold text-zinc-900">
                            Admin User
                        </p>
                        <p className="mt-0.5 text-[10px] text-zinc-400">
                            Super Admin
                        </p>
                    </div>

                    <ChevronDown size={15} className="hidden text-zinc-400 sm:block" />
                </button>
            </div>
        </header>
    )
}
