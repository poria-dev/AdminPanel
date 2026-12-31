
'use client'

import Link from 'next/link'

import {
    ArrowUpRight,
    Code2,
    Heart,
    Sparkles,
    ArrowUp,
    ExternalLink
} from 'lucide-react'

const socialLinks = [
    {
        name: 'GitHub',
        username: 'github.com/poria-dev',
        href: 'https://github.com/poria-dev',
        symbol: 'GH'
    },
    {
        name: 'Instagram',
        username: '@poria.frontend',
        href: 'https://instagram.com/poria.frontend',
        symbol: 'IG'
    },
    {
        name: 'Telegram',
        username: '@pori_07',
        href: 'https://t.me/pori_07',
        symbol: 'TG'
    },
    {
        name: 'LinkedIn',
        username: 'Pooria Rezaee',
        href: 'https://linkedin.com/in/pooria-rezaee',
        symbol: 'IN'
    }
]

export default function Footer() {
    return (
        <footer className="relative mt-12 overflow-hidden border-t border-[#e7e5e4] bg-transparent">

            <div className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12">

                <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">

                    <div className="flex flex-col items-center text-center md:items-start md:text-left">

                        <div className="group relative h-52 w-52 overflow-hidden rounded-2xl border border-[#e7e5e4] bg-[#f5f5f4] shadow-sm sm:h-60 sm:w-60">

                            <img
                                src="/me.png"
                                alt="Pooria Rezaee"
                                className="absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-25 blur-2xl"
                            />

                            <img
                                src="/me.png"
                                alt="Pooria Rezaee"
                                className="relative z-10 h-full w-full object-contain object-center transition duration-500 group-hover:scale-105"
                            />

                            <div className="absolute bottom-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/70 bg-white/90 text-[#8b7355] shadow-sm backdrop-blur">
                                <Code2 size={17} />
                            </div>

                        </div>

                        <h2 className="mt-4 text-2xl font-black tracking-[3px] text-[#292524]">
                            PORIA <span className="text-[#a88960]">DEV.</span>
                        </h2>

                        <p className="mt-1 text-xs font-medium tracking-[2px] text-[#78716c]">
                            FRONT-END DEVELOPER
                        </p>

                        <div className="mt-3 flex items-center gap-2 text-xs text-[#78716c]">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Available for opportunities
                        </div>

                    </div>

                    <div className="min-w-0">

                        <div className="mb-3 flex items-center gap-2 text-[#a88960]">
                            <Sparkles size={15} />
                            <span className="text-[11px] font-bold tracking-[2px]">
                                LET'S CONNECT
                            </span>
                        </div>

                        <h3 className="text-2xl font-bold tracking-tight text-[#292524] sm:text-3xl">
                            Let's Build Something Great.
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#78716c]">
                            Thanks for visiting my workspace. I enjoy creating modern,
                            interactive and user-friendly digital experiences.
                            Feel free to connect with me.
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">

                            {socialLinks.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex min-w-0 items-center gap-3 rounded-xl border border-[#e7e5e4] bg-white/50 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c5a77d] hover:shadow-sm"
                                >

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f5f5f4] text-[11px] font-bold text-[#a88960] transition group-hover:bg-[#a88960] group-hover:text-white">
                                        {item.symbol}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-bold text-[#292524]">
                                            {item.name}
                                        </p>

                                        <p className="mt-1 truncate text-[10px] text-[#78716c]">
                                            {item.username}
                                        </p>
                                    </div>

                                    <ArrowUpRight
                                        size={15}
                                        className="shrink-0 text-[#a8a29e] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a88960]"
                                    />

                                </Link>
                            ))}

                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-4">

                            <a
                                href="https://github.com/poria-dev"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#292524] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#a88960]"
                            >
                                Explore My Projects
                                <ExternalLink size={14} />
                            </a>

                            <a
                                href="https://t.me/pori_07"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-medium text-[#78716c] transition hover:text-[#a88960]"
                            >
                                Get In Touch
                                <ArrowUpRight size={14} />
                            </a>

                        </div>

                    </div>

                </div>

                <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-[#e7e5e4] pt-5 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-[#78716c]">
                        © 2026 Poria Dev. All rights reserved.
                    </p>

                    <div className="flex items-center gap-1.5 text-xs text-[#78716c]">
                        Designed & Developed with
                        <Heart size={13} className="fill-[#a88960] text-[#a88960]" />
                        by Pooria
                    </div>






                    <button
                        type="button"
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        })}
                        aria-label="Back to top"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e7e5e4] text-[#78716c] transition hover:border-[#a88960] hover:bg-[#a88960] hover:text-white"
                    >
                        <ArrowUp size={16} />
                    </button>

                </div>

            </div>
        </footer>
    )
}
