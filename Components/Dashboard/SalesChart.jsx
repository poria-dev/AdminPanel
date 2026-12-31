
'use client'

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'

const data = [
    { day: 'Mon', revenue: 3200, orders: 24 },
    { day: 'Tue', revenue: 4500, orders: 32 },
    { day: 'Wed', revenue: 3800, orders: 28 },
    { day: 'Thu', revenue: 6200, orders: 45 },
    { day: 'Fri', revenue: 5100, orders: 38 },
    { day: 'Sat', revenue: 7800, orders: 56 },
    { day: 'Sun', revenue: 6900, orders: 49 }
]

export default function SalesChart() {
    return (
        <div className="min-w-0 overflow-hidden rounded-[24px] border border-[#E7E5E4] bg-[#FAFAF9] p-5 shadow-[0_4px_20px_rgba(60,45,32,0.035)] md:p-6">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-base font-bold text-[#3B2A22]">
                        Sales Overview
                    </h2>

                    <p className="mt-1 text-xs text-[#9A9188]">
                        Revenue performance during the last 7 days
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#EAE4DA] bg-white px-3 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#9A7652]" />
                    <span className="text-xs font-medium text-[#74675B]">
                        Revenue
                    </span>
                </div>
            </div>

            <div className="h-[280px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 8, left: 0, bottom: 5 }}
                    >
                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#A47D53" stopOpacity={0.24} />
                                <stop offset="95%" stopColor="#A47D53" stopOpacity={0.01} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="#EEEAE4"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#A69B90', fontSize: 11 }}
                            dy={12}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#A69B90', fontSize: 10 }}
                            tickFormatter={value => `$${value}`}
                            width={55}
                        />

                        <Tooltip
                            cursor={{ stroke: '#C8B49A', strokeDasharray: '4 4' }}
                            contentStyle={{
                                borderRadius: '14px',
                                border: '1px solid #E7E0D7',
                                background: '#FFFEFC',
                                boxShadow: '0 10px 30px rgba(60,45,32,0.09)',
                                fontSize: '12px'
                            }}
                            formatter={value => [`$${value}`, 'Revenue']}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#9A7652"
                            strokeWidth={2.8}
                            fill="url(#revenueGradient)"
                            activeDot={{
                                r: 5,
                                fill: '#9A7652',
                                stroke: '#FFFEFC',
                                strokeWidth: 3
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
