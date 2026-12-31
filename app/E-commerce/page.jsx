'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import {
    Activity,
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    Bell,
    Boxes,
    CheckCircle2,
    ChevronDown,
    CircleDollarSign,
    Clock3,
    Download,
    Edit3,
    Eye,
    LayoutDashboard,
    Package,
    Plus,
    Search,
    ShoppingBag,
    ShoppingCart,
    TrendingUp,
    Truck,
    Users,
    X,
    AlertTriangle,
    Layers3,
    RefreshCw,
    ImagePlus,
    Minus,
    CalendarDays,
    Wallet,
    Archive,
    Menu,
    Trash2
} from 'lucide-react'

const STORAGE_KEY = 'storeflow-3d-products'
const ORDERS_KEY = 'storeflow-admin-orders'
const ACTIVITY_KEY = 'storeflow-admin-activity'

const iconMap = {
    Activity,
    ShoppingBag,
    Package,
    Users,
    Truck,
    Plus,
    Trash2,
    CheckCircle2
}

const initialProducts = [
    {
        id: 1,
        name: 'Nike Air Max 270',
        category: 'Lifestyle',
        price: 150,
        oldPrice: 180,
        stock: 24,
        sold: 48,
        status: 'Active',
        sku: 'NK-270-001',
        image: '/11.avif',
        color: 'Red / White'
    },
    {
        id: 2,
        name: 'Nike Dunk Low',
        category: 'Lifestyle',
        price: 120,
        oldPrice: 145,
        stock: 8,
        sold: 36,
        status: 'Active',
        sku: 'NK-DNK-002',
        image: '/22.avif',
        color: 'White / Grey'
    },
    {
        id: 3,
        name: 'Nike Air Force 1',
        category: 'Basketball',
        price: 110,
        oldPrice: 0,
        stock: 3,
        sold: 62,
        status: 'Active',
        sku: 'NK-AF1-003',
        image: '/33.avif',
        color: 'Triple White'
    },
    {
        id: 4,
        name: 'Nike Pegasus 41',
        category: 'Running',
        price: 140,
        oldPrice: 160,
        stock: 0,
        sold: 21,
        status: 'Draft',
        sku: 'NK-PG-004',
        image: '/44.avif',
        color: 'Black / White'
    },
    {
        id: 5,
        name: 'Nike ZoomX Invincible',
        category: 'Running',
        price: 175,
        oldPrice: 0,
        stock: 16,
        sold: 29,
        status: 'Active',
        sku: 'NK-ZX-005',
        image: '/55.avif',
        color: 'Cream / Beige'
    },
    {
        id: 6,
        name: 'Nike Metcon 9',
        category: 'Training',
        price: 130,
        oldPrice: 150,
        stock: 12,
        sold: 18,
        status: 'Active',
        sku: 'NK-MC-006',
        image: '/66.avif',
        color: 'Black / Gold'
    }
]

const initialOrders = [
    { id: 'ORD-2048', customer: 'Alex Morgan', email: 'alex@email.com', date: 'Dec 31, 2026', total: 280, items: 2, status: 'Processing' },
    { id: 'ORD-2047', customer: 'Sarah Wilson', email: 'sarah@email.com', date: 'Dec 30, 2026', total: 150, items: 1, status: 'Shipped' },
    { id: 'ORD-2046', customer: 'James Miller', email: 'james@email.com', date: 'Dec 30, 2026', total: 390, items: 3, status: 'Delivered' },
    { id: 'ORD-2045', customer: 'Emily Davis', email: 'emily@email.com', date: 'Dec 29, 2026', total: 120, items: 1, status: 'Pending' },
    { id: 'ORD-2044', customer: 'Daniel Brown', email: 'daniel@email.com', date: 'Dec 28, 2026', total: 260, items: 2, status: 'Delivered' }
]

const initialCustomers = [
    { id: 1, name: 'Alex Morgan', email: 'alex@email.com', orders: 8, spent: 1240, initials: 'AM' },
    { id: 2, name: 'Sarah Wilson', email: 'sarah@email.com', orders: 5, spent: 890, initials: 'SW' },
    { id: 3, name: 'James Miller', email: 'james@email.com', orders: 12, spent: 2150, initials: 'JM' },
    { id: 4, name: 'Emily Davis', email: 'emily@email.com', orders: 3, spent: 420, initials: 'ED' },
    { id: 5, name: 'Daniel Brown', email: 'daniel@email.com', orders: 6, spent: 980, initials: 'DB' }
]

const initialActivity = [
    { id: 1, title: 'New order received', description: 'Order #ORD-2048 was placed', time: '12 min ago', icon: 'ShoppingBag' },
    { id: 2, title: 'Product stock updated', description: 'Nike Dunk Low · Stock changed to 8', time: '38 min ago', icon: 'Package' },
    { id: 3, title: 'New customer registered', description: 'Sarah Wilson joined your store', time: '1 hour ago', icon: 'Users' },
    { id: 4, title: 'Order delivered', description: 'Order #ORD-2046 was completed', time: '3 hours ago', icon: 'Truck' }
]

const chartData = [
    { day: 'Mon', value: 42 },
    { day: 'Tue', value: 65 },
    { day: 'Wed', value: 48 },
    { day: 'Thu', value: 82 },
    { day: 'Fri', value: 58 },
    { day: 'Sat', value: 92 },
    { day: 'Sun', value: 74 }
]

const currency = (value) => `$${Number(value || 0).toLocaleString('en-US')}`

function readStoredArray(key, fallback) {
    try {
        const value = localStorage.getItem(key)

        if (!value) return fallback

        const parsed = JSON.parse(value)

        return Array.isArray(parsed) ? parsed : fallback
    } catch {
        return fallback
    }
}

function StatusBadge({ status }) {
    const styles = {
        Active: 'bg-[#edf3ed] text-[#647b68]',
        Draft: 'bg-[#f3f0e9] text-[#92836b]',
        Processing: 'bg-[#f6f0e5] text-[#aa8651]',
        Pending: 'bg-[#f6f0e5] text-[#aa8651]',
        Shipped: 'bg-[#edf0f5] text-[#71829c]',
        Delivered: 'bg-[#edf3ed] text-[#647b68]',
        Cancelled: 'bg-[#f7eded] text-[#b16d6d]'
    }

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${styles[status] || 'bg-stone-100 text-stone-600'}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {status}
        </span>
    )
}

function MetricCard({ title, value, change, icon: Icon, positive = true, subtitle }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[22px] border border-[#eae7e0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(64,54,37,0.06)]"
        >
            <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#f5f2ec] text-[#a78a60]">
                    <Icon size={19} strokeWidth={1.7} />
                </div>

                <span className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${positive ? 'bg-[#edf3ed] text-[#718873]' : 'bg-[#f7eded] text-[#b16d6d]'}`}>
                    {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {change}
                </span>
            </div>

            <p className="mt-5 text-sm text-[#99958b]">{title}</p>
            <h3 className="mt-1 text-[27px] font-semibold tracking-tight text-[#292822]">{value}</h3>
            {subtitle && <p className="mt-1 text-[11px] text-[#aaa69d]">{subtitle}</p>}
        </motion.div>
    )
}

function EmptyState({ title, description, icon: Icon = Package }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5f2ec] text-[#a78a60]">
                <Icon size={23} />
            </div>
            <h3 className="text-sm font-semibold text-[#49463e]">{title}</h3>
            <p className="mt-1 text-xs text-[#a09b90]">{description}</p>
        </div>
    )
}

function ProductModal({ product, onClose, onSave }) {
    const [form, setForm] = useState(() => product || {
        name: '',
        category: 'Lifestyle',
        price: '',
        oldPrice: '',
        stock: '',
        status: 'Active',
        sku: '',
        image: '',
        color: ''
    })

    const [preview, setPreview] = useState(product?.image || '')

    const update = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }))
    }

    const handleImage = (event) => {
        const file = event.target.files?.[0]

        if (!file) return

        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file.')
            return
        }

        if (file.size > 1024 * 1024) {
            alert('Image must be smaller than 1MB.')
            return
        }

        const reader = new FileReader()

        reader.onload = () => {
            const result = typeof reader.result === 'string' ? reader.result : ''

            setPreview(result)
            update('image', result)
        }

        reader.onerror = () => {
            alert('Unable to read this image.')
        }

        reader.readAsDataURL(file)
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        if (!form.name.trim() || !form.price || !form.sku.trim()) {
            alert('Please complete the required fields.')
            return
        }

        if (Number(form.price) < 0 || Number(form.oldPrice || 0) < 0 || Number(form.stock || 0) < 0) {
            alert('Values cannot be negative.')
            return
        }

        onSave({
            ...form,
            name: form.name.trim(),
            sku: form.sku.trim(),
            price: Number(form.price),
            oldPrice: Number(form.oldPrice || 0),
            stock: Number(form.stock || 0),
            image: form.image || preview,
            id: product?.id || Date.now()
        })
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#292822]/35 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.98 }}
                className="my-auto w-full max-w-[560px] overflow-hidden rounded-[26px] border border-[#eae7e0] bg-white shadow-2xl"
            >
                <div className="flex items-center justify-between border-b border-[#efede8] px-6 py-5">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a58a65]">
                            Product management
                        </p>
                        <h3 className="mt-1 text-xl font-semibold text-[#292822]">
                            {product ? 'Edit product' : 'Add new product'}
                        </h3>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full bg-[#f5f3ef] p-2 text-[#777267] transition hover:bg-[#ece9e2]"
                    >
                        <X size={17} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="max-h-[75vh] space-y-5 overflow-y-auto p-6">
                    <div className="flex items-center gap-4">
                        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#eae7e0] bg-[#f7f6f2]">
                            {preview ? (
                                <img src={preview} alt="Product preview" className="h-full w-full object-cover" />
                            ) : (
                                <ImagePlus size={25} className="text-[#b4aa98]" />
                            )}
                        </div>

                        <div>
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e8e3d9] bg-white px-4 py-2.5 text-xs font-semibold text-[#665b49] transition hover:bg-[#f8f6f2]">
                                <ImagePlus size={14} />
                                Upload image
                                <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                            </label>
                            <p className="mt-2 text-[10px] text-[#aaa69d]">JPG, PNG or WEBP · Max 1MB</p>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">Product name *</label>
                            <input
                                value={form.name}
                                onChange={(e) => update('name', e.target.value)}
                                placeholder="Enter product name"
                                className="admin-input"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">SKU *</label>
                            <input
                                value={form.sku}
                                onChange={(e) => update('sku', e.target.value)}
                                placeholder="e.g. NK-001"
                                className="admin-input"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">Category</label>
                            <select value={form.category} onChange={(e) => update('category', e.target.value)} className="admin-input">
                                <option>Lifestyle</option>
                                <option>Running</option>
                                <option>Basketball</option>
                                <option>Training</option>
                                <option>Football</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">Price ($) *</label>
                            <input type="number" min="0" value={form.price} onChange={(e) => update('price', e.target.value)} placeholder="150" className="admin-input" />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">Compare at price ($)</label>
                            <input type="number" min="0" value={form.oldPrice} onChange={(e) => update('oldPrice', e.target.value)} placeholder="180" className="admin-input" />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">Stock quantity</label>
                            <input type="number" min="0" value={form.stock} onChange={(e) => update('stock', e.target.value)} placeholder="20" className="admin-input" />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">Color</label>
                            <input value={form.color} onChange={(e) => update('color', e.target.value)} placeholder="Black / White" className="admin-input" />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#6c675d]">Product status</label>
                            <select value={form.status} onChange={(e) => update('status', e.target.value)} className="admin-input">
                                <option>Active</option>
                                <option>Draft</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 border-t border-[#efede8] pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-[#eae7e0] px-5 py-3 text-xs font-semibold text-[#777267] transition hover:bg-[#f8f6f2]"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-[#a98a60] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#92754e]"
                        >
                            {product ? 'Save changes' : 'Create product'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    )
}

export default function EcommercePage() {
    const [products, setProducts] = useState(initialProducts)
    const [orders, setOrders] = useState(initialOrders)
    const [customers] = useState(initialCustomers)
    const [activity, setActivity] = useState(initialActivity)

    const [activeTab, setActiveTab] = useState('Overview')
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')
    const [productStatus, setProductStatus] = useState('All')
    const [orderStatus, setOrderStatus] = useState('All')
    const [modalProduct, setModalProduct] = useState(null)
    const [modalOpen, setModalOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [showNotifications, setShowNotifications] = useState(false)
    const [loaded, setLoaded] = useState(false)
    const [period, setPeriod] = useState('Last 7 days')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const savedProducts = readStoredArray(STORAGE_KEY, initialProducts)
        const savedOrders = readStoredArray(ORDERS_KEY, initialOrders)
        const savedActivity = readStoredArray(ACTIVITY_KEY, initialActivity)

        setProducts(savedProducts)
        setOrders(savedOrders)

        setActivity(
            savedActivity.map((item, index) => ({
                ...item,
                id: item.id ?? `activity-${index}`,
                icon: typeof item.icon === 'string' ? item.icon : 'Activity'
            }))
        )

        setLoaded(true)
    }, [])

    useEffect(() => {
        if (!loaded) return

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
            localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
            localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity))
        } catch (error) {
            console.error('Unable to save store data:', error)
        }
    }, [products, orders, activity, loaded])

    const categories = useMemo(() => {
        return ['All', ...new Set(products.map((item) => item.category).filter(Boolean))]
    }, [products])

    const filteredProducts = useMemo(() => {
        const query = search.toLowerCase()

        return products.filter((product) => {
            const matchesSearch =
                String(product.name || '').toLowerCase().includes(query) ||
                String(product.sku || '').toLowerCase().includes(query)

            const matchesCategory = category === 'All' || product.category === category
            const matchesStatus = productStatus === 'All' || product.status === productStatus

            return matchesSearch && matchesCategory && matchesStatus
        })
    }, [products, search, category, productStatus])

    const filteredOrders = useMemo(() => {
        const query = search.toLowerCase()

        return orders.filter((order) => {
            const matchesSearch =
                String(order.id || '').toLowerCase().includes(query) ||
                String(order.customer || '').toLowerCase().includes(query)

            return matchesSearch && (orderStatus === 'All' || order.status === orderStatus)
        })
    }, [orders, search, orderStatus])

    const totalStock = products.reduce((sum, item) => sum + Number(item.stock || 0), 0)
    const lowStock = products.filter((item) => Number(item.stock) > 0 && Number(item.stock) <= 5).length
    const outOfStock = products.filter((item) => Number(item.stock) === 0).length

    const totalRevenue = orders
        .filter((item) => item.status !== 'Cancelled')
        .reduce((sum, item) => sum + Number(item.total || 0), 0)

    const pendingOrders = orders.filter(
        (item) => item.status === 'Pending' || item.status === 'Processing'
    ).length

    const addActivity = (title, description, icon = 'Activity') => {
        setActivity((prev) => [
            {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                title,
                description,
                time: 'Just now',
                icon
            },
            ...prev
        ].slice(0, 8))
    }

    const saveProduct = (product) => {
        const exists = products.some((item) => item.id === product.id)

        if (exists) {
            setProducts((prev) => prev.map((item) => item.id === product.id ? product : item))
            addActivity('Product updated', `${product.name} details were updated`, 'Package')
        } else {
            setProducts((prev) => [product, ...prev])
            addActivity('New product added', `${product.name} was added to your catalog`, 'Plus')
        }

        setModalOpen(false)
        setModalProduct(null)
    }

    const deleteProduct = (product) => {
        const confirmed = window.confirm(`Delete "${product.name}"? This action cannot be undone.`)

        if (!confirmed) return

        setProducts((prev) => prev.filter((item) => item.id !== product.id))
        setSelectedProduct(null)
        addActivity('Product deleted', `${product.name} was removed from your catalog`, 'Trash2')
    }

    const updateStock = (productId, amount) => {
        setProducts((prev) => prev.map((item) => {
            if (item.id !== productId) return item

            return {
                ...item,
                stock: Math.max(0, Number(item.stock || 0) + amount)
            }
        }))

        const product = products.find((item) => item.id === productId)

        if (product) {
            addActivity('Inventory updated', `${product.name} stock was adjusted`, 'Package')
        }
    }

    const updateOrderStatus = (orderId, status) => {
        setOrders((prev) => prev.map((item) => (
            item.id === orderId ? { ...item, status } : item
        )))

        addActivity('Order status updated', `${orderId} is now ${status}`, 'Truck')
    }

    const exportCSV = (type) => {
        let rows = []
        let filename = ''

        if (type === 'products') {
            rows = [
                ['Name', 'SKU', 'Category', 'Price', 'Stock', 'Status'],
                ...products.map((item) => [
                    item.name,
                    item.sku,
                    item.category,
                    item.price,
                    item.stock,
                    item.status
                ])
            ]

            filename = 'products-export.csv'
        } else {
            rows = [
                ['Order ID', 'Customer', 'Date', 'Total', 'Items', 'Status'],
                ...orders.map((item) => [
                    item.id,
                    item.customer,
                    item.date,
                    item.total,
                    item.items,
                    item.status
                ])
            ]

            filename = 'orders-export.csv'
        }

        const csv = rows
            .map((row) => row
                .map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`)
                .join(',')
            )
            .join('\n')

        const blob = new Blob(['\uFEFF' + csv], {
            type: 'text/csv;charset=utf-8;'
        })

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        link.href = url
        link.download = filename
        document.body.appendChild(link)
        link.click()
        link.remove()

        URL.revokeObjectURL(url)
    }

    const navigation = [
        { name: 'Overview', icon: LayoutDashboard },
        { name: 'Products', icon: Package },
        { name: 'Orders', icon: ShoppingBag },
        { name: 'Inventory', icon: Archive },
        { name: 'Customers', icon: Users }
    ]

    const openAddProduct = () => {
        setModalProduct(null)
        setModalOpen(true)
    }

    const openEditProduct = (product) => {
        setModalProduct(product)
        setModalOpen(true)
    }

    const handleTab = (tab) => {
        setActiveTab(tab)
        setSearch('')
        setMobileMenuOpen(false)
        setShowNotifications(false)
    }

    return (
        <main className="min-h-screen bg-[#FAFAF9] text-[#292822]">
            <style jsx global>{`
                .admin-input {
                    width: 100%;
                    border: 1px solid #eae7e0;
                    background: #fbfaf8;
                    border-radius: 12px;
                    padding: 12px 13px;
                    outline: none;
                    font-size: 12px;
                    color: #49463e;
                    transition: border-color .2s, box-shadow .2s;
                }

                .admin-input:focus {
                    border-color: #b18a58;
                    box-shadow: 0 0 0 3px rgba(177,138,88,.10);
                }

                .admin-input::placeholder {
                    color: #b8b3a9;
                }

                .admin-scrollbar::-webkit-scrollbar {
                    width: 5px;
                    height: 5px;
                }

                .admin-scrollbar::-webkit-scrollbar-thumb {
                    background: #ded9cf;
                    border-radius: 20px;
                }

                button {
                    -webkit-tap-highlight-color: transparent;
                }
            `}</style>

            <div className="mx-auto max-w-[1600px] px-4 pb-12 sm:px-6 lg:px-10">
                <header className="sticky top-0 z-40 -mx-4 border-b border-[#eae7e0]/80 bg-[#FAFAF9]/90 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
                    <div className="flex h-[76px] items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#a98a60] text-white shadow-[0_5px_15px_rgba(169,138,96,.2)]">
                                <ShoppingBag size={19} strokeWidth={1.8} />
                            </div>

                            <div>
                                <h1 className="text-[17px] font-bold tracking-[-0.04em] text-[#292822]">
                                    STORE<span className="font-normal text-[#a98a60]">FLOW.</span>
                                </h1>
                                <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#aaa69d]">
                                    Commerce management
                                </p>
                            </div>
                        </div>

                        <nav className="hidden items-center gap-1 rounded-2xl border border-[#eae7e0] bg-white/70 p-1.5 lg:flex">
                            {navigation.map((item) => {
                                const Icon = item.icon
                                const active = activeTab === item.name

                                return (
                                    <button
                                        key={item.name}
                                        onClick={() => handleTab(item.name)}
                                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                                            active
                                                ? 'bg-[#a98a60] text-white shadow-sm'
                                                : 'text-[#888276] hover:bg-[#f5f2ec] hover:text-[#4f4a40]'
                                        }`}
                                    >
                                        <Icon size={15} />
                                        {item.name}
                                    </button>
                                )
                            })}
                        </nav>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowNotifications((prev) => !prev)}
                                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#eae7e0] bg-white text-[#817b70] transition hover:bg-[#f5f2ec]"
                            >
                                <Bell size={17} />
                                {pendingOrders > 0 && (
                                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#b18a58]" />
                                )}
                            </button>

                            <div className="hidden items-center gap-2.5 rounded-xl border border-[#eae7e0] bg-white py-1.5 pl-2 pr-3 sm:flex">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eee8dd] text-[11px] font-bold text-[#917650]">
                                    AD
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold text-[#514d44]">Admin User</p>
                                    <p className="text-[9px] text-[#aaa69d]">Store owner</p>
                                </div>
                                <ChevronDown size={13} className="ml-1 text-[#aaa69d]" />
                            </div>

                            <button
                                onClick={() => setMobileMenuOpen((prev) => !prev)}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#eae7e0] bg-white text-[#817b70] lg:hidden"
                            >
                                <Menu size={18} />
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {mobileMenuOpen && (
                            <motion.nav
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden border-t border-[#eae7e0] py-3 lg:hidden"
                            >
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                    {navigation.map((item) => {
                                        const Icon = item.icon

                                        return (
                                            <button
                                                key={item.name}
                                                onClick={() => handleTab(item.name)}
                                                className={`flex items-center gap-2 rounded-xl px-3 py-3 text-xs font-semibold ${
                                                    activeTab === item.name
                                                        ? 'bg-[#a98a60] text-white'
                                                        : 'bg-white text-[#817b70]'
                                                }`}
                                            >
                                                <Icon size={15} />
                                                {item.name}
                                            </button>
                                        )
                                    })}
                                </div>
                            </motion.nav>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                className="absolute right-4 top-[66px] z-50 w-[300px] rounded-2xl border border-[#eae7e0] bg-white p-4 shadow-xl sm:right-10"
                            >
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="text-sm font-semibold">Notifications</h3>
                                    <button onClick={() => setShowNotifications(false)}>
                                        <X size={15} className="text-[#99958b]" />
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {activity.slice(0, 3).map((item) => {
                                        const Icon = iconMap[item.icon] || Activity

                                        return (
                                            <div key={item.id} className="flex gap-3">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f5f2ec] text-[#a98a60]">
                                                    <Icon size={14} />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-[#514d44]">{item.title}</p>
                                                    <p className="mt-0.5 text-[10px] text-[#99958b]">{item.description}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </header>

                <div className="mb-8 mt-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#a58a65]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#a98a60]" />
                            Store management
                        </div>

                        <h2 className="text-[30px] font-semibold tracking-[-0.05em] text-[#292822] sm:text-[34px]">
                            {activeTab === 'Overview' ? 'Good morning, Admin.' : activeTab}
                        </h2>

                        <p className="mt-1.5 text-sm text-[#99958b]">
                            {activeTab === 'Overview' && 'Here’s what’s happening with your store today.'}
                            {activeTab === 'Products' && 'Manage your catalog, product details and pricing.'}
                            {activeTab === 'Orders' && 'Track and manage all customer orders.'}
                            {activeTab === 'Inventory' && 'Keep track of stock levels and product availability.'}
                            {activeTab === 'Customers' && 'Get to know your customers and their purchase activity.'}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        {activeTab === 'Overview' && (
                            <div className="flex items-center gap-2 rounded-xl border border-[#eae7e0] bg-white px-3 py-2.5">
                                <CalendarDays size={14} className="text-[#a98a60]" />
                                <select
                                    value={period}
                                    onChange={(e) => setPeriod(e.target.value)}
                                    className="bg-transparent text-[11px] font-semibold text-[#777267] outline-none"
                                >
                                    <option>Last 7 days</option>
                                    <option>Last 30 days</option>
                                    <option>Last 90 days</option>
                                </select>
                            </div>
                        )}

                        {activeTab === 'Products' && (
                            <button
                                onClick={openAddProduct}
                                className="flex items-center gap-2 rounded-xl bg-[#a98a60] px-4 py-3 text-xs font-semibold text-white shadow-[0_5px_15px_rgba(169,138,96,.15)] transition hover:bg-[#92754e]"
                            >
                                <Plus size={15} />
                                Add product
                            </button>
                        )}

                        {activeTab === 'Orders' && (
                            <button
                                onClick={() => exportCSV('orders')}
                                className="flex items-center gap-2 rounded-xl border border-[#eae7e0] bg-white px-4 py-3 text-xs font-semibold text-[#777267] transition hover:bg-[#f5f2ec]"
                            >
                                <Download size={15} />
                                Export orders
                            </button>
                        )}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'Overview' && (
                        <motion.div
                            key="overview"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="space-y-7"
                        >
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                <MetricCard title="Total revenue" value={currency(totalRevenue)} change="+12.8%" icon={CircleDollarSign} subtitle="Compared to previous period" />
                                <MetricCard title="Total orders" value={orders.length.toString().padStart(2, '0')} change="+8.2%" icon={ShoppingCart} subtitle={`${pendingOrders} orders need attention`} />
                                <MetricCard title="Total products" value={products.length.toString().padStart(2, '0')} change="+4.5%" icon={Package} subtitle={`${totalStock} units in inventory`} />
                                <MetricCard title="Total customers" value={customers.length.toString().padStart(2, '0')} change="+6.1%" icon={Users} subtitle="Registered customers" />
                            </div>

                            <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
                                <section className="rounded-[24px] border border-[#eae7e0] bg-white p-5 sm:p-6">
                                    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-base font-semibold text-[#38352e]">Revenue overview</h3>
                                            <p className="mt-1 text-[11px] text-[#aaa69d]">Your store performance this week</p>
                                        </div>

                                        <div className="flex items-center gap-2 text-[10px] text-[#99958b]">
                                            <span className="h-2 w-2 rounded-full bg-[#b18a58]" />
                                            Revenue
                                        </div>
                                    </div>

                                    <div className="flex h-[210px] items-end gap-3 sm:gap-5">
                                        {chartData.map((item, index) => (
                                            <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                                                <div className="flex h-full w-full items-end justify-center">
                                                    <motion.div
                                                        initial={{ height: 0 }}
                                                        animate={{ height: `${item.value}%` }}
                                                        transition={{ duration: .7, delay: index * .06 }}
                                                        className={`group relative w-full max-w-[42px] rounded-t-[9px] ${
                                                            index === 5 ? 'bg-[#a98a60]' : 'bg-[#e9e3d8]'
                                                        }`}
                                                    >
                                                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#292822] px-2 py-1 text-[9px] text-white opacity-0 transition group-hover:opacity-100">
                                                            ${item.value * 12}
                                                        </div>
                                                    </motion.div>
                                                </div>
                                                <span className="text-[10px] font-medium text-[#aaa69d]">{item.day}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-[#f0eee9] pt-5">
                                        <div>
                                            <p className="text-[10px] text-[#aaa69d]">Average daily revenue</p>
                                            <p className="mt-1 text-lg font-semibold text-[#38352e]">$780.00</p>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#718873]">
                                            <TrendingUp size={14} />
                                            12.8% growth
                                        </div>
                                    </div>
                                </section>

                                <section className="rounded-[24px] border border-[#eae7e0] bg-white p-5 sm:p-6">
                                    <div className="mb-5 flex items-center justify-between">
                                        <div>
                                            <h3 className="text-base font-semibold text-[#38352e]">Inventory health</h3>
                                            <p className="mt-1 text-[11px] text-[#aaa69d]">Current stock overview</p>
                                        </div>
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f5f2ec] text-[#a98a60]">
                                            <Layers3 size={17} />
                                        </div>
                                    </div>

                                    <div className="mb-6 rounded-2xl bg-[#f8f7f4] p-4">
                                        <div className="flex items-end justify-between">
                                            <div>
                                                <p className="text-[10px] text-[#99958b]">Available units</p>
                                                <h4 className="mt-1 text-3xl font-semibold tracking-tight text-[#38352e]">{totalStock}</h4>
                                            </div>
                                            <span className="text-[10px] text-[#99958b]">{products.length} products</span>
                                        </div>

                                        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e9e5dc]">
                                            <div
                                                className="h-full rounded-full bg-[#829486]"
                                                style={{
                                                    width: `${totalStock ? Math.max(5, (totalStock - outOfStock) / totalStock * 100) : 0}%`
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2.5">
                                                <span className="h-2 w-2 rounded-full bg-[#829486]" />
                                                <span className="text-xs text-[#777267]">In stock</span>
                                            </div>
                                            <span className="text-xs font-semibold text-[#49463e]">
                                                {products.filter((p) => Number(p.stock) > 5).length} products
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2.5">
                                                <span className="h-2 w-2 rounded-full bg-[#b18a58]" />
                                                <span className="text-xs text-[#777267]">Low stock</span>
                                            </div>
                                            <span className="text-xs font-semibold text-[#49463e]">{lowStock} products</span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2.5">
                                                <span className="h-2 w-2 rounded-full bg-[#bd8580]" />
                                                <span className="text-xs text-[#777267]">Out of stock</span>
                                            </div>
                                            <span className="text-xs font-semibold text-[#49463e]">{outOfStock} products</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleTab('Inventory')}
                                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#eae7e0] py-3 text-[11px] font-semibold text-[#82745e] transition hover:bg-[#f8f6f2]"
                                    >
                                        Manage inventory
                                        <ArrowRight size={14} />
                                    </button>
                                </section>
                            </div>

                            <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
                                <section className="overflow-hidden rounded-[24px] border border-[#eae7e0] bg-white">
                                    <div className="flex items-center justify-between px-5 py-5 sm:px-6">
                                        <div>
                                            <h3 className="text-base font-semibold text-[#38352e]">Recent orders</h3>
                                            <p className="mt-1 text-[11px] text-[#aaa69d]">Your latest customer transactions</p>
                                        </div>

                                        <button onClick={() => handleTab('Orders')} className="flex items-center gap-1 text-[11px] font-semibold text-[#a98a60]">
                                            View all <ArrowRight size={13} />
                                        </button>
                                    </div>

                                    <div className="admin-scrollbar overflow-x-auto">
                                        <table className="w-full min-w-[560px] text-left">
                                            <thead>
                                                <tr className="border-y border-[#f0eee9] bg-[#fbfaf8]">
                                                    <th className="px-6 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Order</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Customer</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Amount</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Status</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {orders.slice(0, 4).map((order) => (
                                                    <tr key={order.id} className="border-b border-[#f4f2ed] last:border-0">
                                                        <td className="px-6 py-4 text-xs font-semibold text-[#5a554b]">{order.id}</td>
                                                        <td className="px-4 py-4 text-xs text-[#777267]">{order.customer}</td>
                                                        <td className="px-4 py-4 text-xs font-semibold text-[#49463e]">{currency(order.total)}</td>
                                                        <td className="px-4 py-4"><StatusBadge status={order.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </section>

                                <section className="rounded-[24px] border border-[#eae7e0] bg-white p-5 sm:p-6">
                                    <div className="mb-5 flex items-center justify-between">
                                        <div>
                                            <h3 className="text-base font-semibold text-[#38352e]">Recent activity</h3>
                                            <p className="mt-1 text-[11px] text-[#aaa69d]">Latest store updates</p>
                                        </div>
                                        <Activity size={17} className="text-[#a98a60]" />
                                    </div>

                                    <div className="space-y-5">
                                        {activity.slice(0, 4).map((item) => {
                                            const Icon = iconMap[item.icon] || Activity

                                            return (
                                                <div key={item.id} className="flex gap-3">
                                                    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5f2ec] text-[#a98a60]">
                                                        <Icon size={15} />
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex flex-wrap items-center justify-between gap-1">
                                                            <p className="text-xs font-semibold text-[#514d44]">{item.title}</p>
                                                            <span className="text-[9px] text-[#b2ada3]">{item.time}</span>
                                                        </div>
                                                        <p className="mt-1 text-[10px] text-[#99958b]">{item.description}</p>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </section>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'Products' && (
                        <motion.div
                            key="products"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="space-y-5"
                        >
                            <div className="grid gap-3 sm:grid-cols-3">
                                <div className="rounded-2xl border border-[#eae7e0] bg-white p-4">
                                    <p className="text-[11px] text-[#99958b]">All products</p>
                                    <p className="mt-1 text-2xl font-semibold">{products.length}</p>
                                </div>

                                <div className="rounded-2xl border border-[#eae7e0] bg-white p-4">
                                    <p className="text-[11px] text-[#99958b]">Active products</p>
                                    <p className="mt-1 text-2xl font-semibold">
                                        {products.filter((p) => p.status === 'Active').length}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-[#eae7e0] bg-white p-4">
                                    <p className="text-[11px] text-[#99958b]">Low stock alerts</p>
                                    <p className="mt-1 text-2xl font-semibold text-[#a98a60]">{lowStock + outOfStock}</p>
                                </div>
                            </div>

                            <section className="overflow-hidden rounded-[24px] border border-[#eae7e0] bg-white">
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0eee9] p-5">
                                    <div>
                                        <h3 className="text-sm font-semibold text-[#49463e]">Product catalog</h3>
                                        <p className="mt-1 text-[10px] text-[#aaa69d]">Manage your products and availability</p>
                                    </div>

                                    <button
                                        onClick={() => exportCSV('products')}
                                        className="flex items-center gap-2 rounded-xl border border-[#eae7e0] px-3.5 py-2.5 text-[10px] font-semibold text-[#777267] transition hover:bg-[#f8f6f2]"
                                    >
                                        <Download size={13} />
                                        Export CSV
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-3 border-b border-[#f0eee9] p-4">
                                    <div className="relative min-w-[200px] flex-1">
                                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa69d]" />
                                        <input
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Search products or SKU..."
                                            className="admin-input pl-9"
                                        />
                                    </div>

                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="admin-input w-auto min-w-[130px]"
                                    >
                                        {categories.map((item) => <option key={item}>{item}</option>)}
                                    </select>

                                    <select
                                        value={productStatus}
                                        onChange={(e) => setProductStatus(e.target.value)}
                                        className="admin-input w-auto min-w-[120px]"
                                    >
                                        <option value="All">All statuses</option>
                                        <option value="Active">Active</option>
                                        <option value="Draft">Draft</option>
                                    </select>
                                </div>

                                {filteredProducts.length === 0 ? (
                                    <EmptyState title="No products found" description="Try changing your search or filters." />
                                ) : (
                                    <div className="admin-scrollbar overflow-x-auto">
                                        <table className="w-full min-w-[760px] text-left">
                                            <thead>
                                                <tr className="bg-[#fbfaf8]">
                                                    <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Product</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">SKU</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Category</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Price</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Stock</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Status</th>
                                                    <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {filteredProducts.map((product) => (
                                                    <tr key={product.id} className="border-t border-[#f1efe9] transition hover:bg-[#fdfcfb]">
                                                        <td className="px-5 py-3.5">
                                                            <div className="flex items-center gap-3">
                                                                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#f5f3ef]">
                                                                    {product.image && (
                                                                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                                                                    )}
                                                                </div>

                                                                <div>
                                                                    <p className="text-xs font-semibold text-[#514d44]">{product.name}</p>
                                                                    <p className="mt-1 text-[10px] text-[#aaa69d]">{product.color || '—'}</p>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td className="px-4 py-4 text-[11px] text-[#898478]">{product.sku}</td>
                                                        <td className="px-4 py-4 text-[11px] text-[#898478]">{product.category}</td>

                                                        <td className="px-4 py-4">
                                                            <p className="text-xs font-semibold text-[#514d44]">{currency(product.price)}</p>
                                                            {Number(product.oldPrice) > 0 && (
                                                                <p className="mt-0.5 text-[10px] text-[#b7b1a6] line-through">
                                                                    {currency(product.oldPrice)}
                                                                </p>
                                                            )}
                                                        </td>

                                                        <td className="px-4 py-4">
                                                            <span className={`text-xs font-semibold ${Number(product.stock) <= 5 ? 'text-[#b18a58]' : 'text-[#647b68]'}`}>
                                                                {product.stock} units
                                                            </span>
                                                        </td>

                                                        <td className="px-4 py-4"><StatusBadge status={product.status} /></td>

                                                        <td className="px-4 py-4">
                                                            <div className="flex justify-end gap-1">
                                                                <button
                                                                    onClick={() => setSelectedProduct(product)}
                                                                    className="rounded-lg p-2 text-[#99958b] transition hover:bg-[#f5f2ec] hover:text-[#a98a60]"
                                                                    title="View product"
                                                                >
                                                                    <Eye size={15} />
                                                                </button>

                                                                <button
                                                                    onClick={() => openEditProduct(product)}
                                                                    className="rounded-lg p-2 text-[#99958b] transition hover:bg-[#f5f2ec] hover:text-[#a98a60]"
                                                                    title="Edit product"
                                                                >
                                                                    <Edit3 size={15} />
                                                                </button>

                                                                <button
                                                                    onClick={() => deleteProduct(product)}
                                                                    className="rounded-lg p-2 text-[#b4a19a] transition hover:bg-[#f8eded] hover:text-[#b16d6d]"
                                                                    title="Delete product"
                                                                >
                                                                    <Trash2 size={15} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f0eee9] px-5 py-4">
                                    <p className="text-[10px] text-[#aaa69d]">
                                        Showing {filteredProducts.length} of {products.length} products
                                    </p>

                                    <button onClick={openAddProduct} className="flex items-center gap-1.5 text-[11px] font-semibold text-[#a98a60]">
                                        <Plus size={13} />
                                        Add another product
                                    </button>
                                </div>
                            </section>
                        </motion.div>
                    )}

                    {activeTab === 'Orders' && (
                        <motion.div
                            key="orders"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="space-y-5"
                        >
                            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                                <MetricCard title="All orders" value={orders.length} change="+8.2%" icon={ShoppingBag} />
                                <MetricCard title="Pending" value={orders.filter((o) => o.status === 'Pending').length} change="Needs review" icon={Clock3} positive={false} />
                                <MetricCard title="Processing" value={orders.filter((o) => o.status === 'Processing').length} change="In progress" icon={RefreshCw} />
                                <MetricCard title="Delivered" value={orders.filter((o) => o.status === 'Delivered').length} change="Completed" icon={CheckCircle2} />
                            </div>

                            <section className="overflow-hidden rounded-[24px] border border-[#eae7e0] bg-white">
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0eee9] p-5">
                                    <div>
                                        <h3 className="text-sm font-semibold text-[#49463e]">All orders</h3>
                                        <p className="mt-1 text-[10px] text-[#aaa69d]">Review and update order status</p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        <div className="relative">
                                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa69d]" />
                                            <input
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                placeholder="Search orders..."
                                                className="admin-input w-[190px] pl-9"
                                            />
                                        </div>

                                        <select
                                            value={orderStatus}
                                            onChange={(e) => setOrderStatus(e.target.value)}
                                            className="admin-input w-auto"
                                        >
                                            <option value="All">All statuses</option>
                                            <option>Pending</option>
                                            <option>Processing</option>
                                            <option>Shipped</option>
                                            <option>Delivered</option>
                                            <option>Cancelled</option>
                                        </select>
                                    </div>
                                </div>

                                {filteredOrders.length === 0 ? (
                                    <EmptyState title="No orders found" description="There are no orders matching your filters." icon={ShoppingBag} />
                                ) : (
                                    <div className="admin-scrollbar overflow-x-auto">
                                        <table className="w-full min-w-[760px] text-left">
                                            <thead>
                                                <tr className="bg-[#fbfaf8]">
                                                    <th className="px-6 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Order ID</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Customer</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Date</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Items</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Total</th>
                                                    <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Status</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {filteredOrders.map((order) => (
                                                    <tr key={order.id} className="border-t border-[#f1efe9]">
                                                        <td className="px-6 py-4 text-xs font-semibold text-[#514d44]">{order.id}</td>

                                                        <td className="px-4 py-4">
                                                            <p className="text-xs font-semibold text-[#514d44]">{order.customer}</p>
                                                            <p className="mt-1 text-[10px] text-[#aaa69d]">{order.email}</p>
                                                        </td>

                                                        <td className="px-4 py-4 text-[11px] text-[#898478]">{order.date}</td>
                                                        <td className="px-4 py-4 text-xs text-[#777267]">{order.items}</td>
                                                        <td className="px-4 py-4 text-xs font-semibold text-[#514d44]">{currency(order.total)}</td>

                                                        <td className="px-4 py-4">
                                                            <select
                                                                value={order.status}
                                                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                                className="rounded-lg border border-[#eae7e0] bg-[#fbfaf8] px-2 py-2 text-[10px] font-semibold text-[#777267] outline-none"
                                                            >
                                                                <option>Pending</option>
                                                                <option>Processing</option>
                                                                <option>Shipped</option>
                                                                <option>Delivered</option>
                                                                <option>Cancelled</option>
                                                            </select>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </section>
                        </motion.div>
                    )}

                    {activeTab === 'Inventory' && (
                        <motion.div
                            key="inventory"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="space-y-5"
                        >
                            <div className="grid gap-4 sm:grid-cols-3">
                                <MetricCard title="Total units" value={totalStock} change="Current stock" icon={Boxes} />
                                <MetricCard title="Low stock items" value={lowStock} change="Below 6 units" icon={AlertTriangle} positive={false} />
                                <MetricCard title="Out of stock" value={outOfStock} change="Restock needed" icon={Archive} positive={false} />
                            </div>

                            {(lowStock > 0 || outOfStock > 0) && (
                                <div className="flex items-start gap-3 rounded-2xl border border-[#eadfcb] bg-[#f8f4ec] p-4">
                                    <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#a98a60]" />

                                    <div>
                                        <p className="text-xs font-semibold text-[#79664b]">Inventory attention required</p>
                                        <p className="mt-1 text-[11px] leading-5 text-[#9b896e]">
                                            {lowStock + outOfStock} products need your attention. Review stock levels and update quantities to avoid unavailable products.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <section className="overflow-hidden rounded-[24px] border border-[#eae7e0] bg-white">
                                <div className="border-b border-[#f0eee9] p-5">
                                    <h3 className="text-sm font-semibold text-[#49463e]">Stock management</h3>
                                    <p className="mt-1 text-[10px] text-[#aaa69d]">Adjust product quantities directly</p>
                                </div>

                                <div className="admin-scrollbar overflow-x-auto">
                                    <table className="w-full min-w-[650px] text-left">
                                        <thead>
                                            <tr className="bg-[#fbfaf8]">
                                                <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Product</th>
                                                <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">SKU</th>
                                                <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Stock level</th>
                                                <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Availability</th>
                                                <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Adjust quantity</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {products.map((product) => (
                                                <tr key={product.id} className="border-t border-[#f1efe9]">
                                                    <td className="px-5 py-4">
                                                        <div className="flex items-center gap-3">
                                                            {product.image ? (
                                                                <img
                                                                    src={product.image}
                                                                    alt={product.name}
                                                                    className="h-10 w-10 rounded-xl bg-[#f5f3ef] object-cover"
                                                                />
                                                            ) : (
                                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f3ef] text-[#a98a60]">
                                                                    <Package size={16} />
                                                                </div>
                                                            )}

                                                            <span className="text-xs font-semibold text-[#514d44]">{product.name}</span>
                                                        </div>
                                                    </td>

                                                    <td className="px-4 py-4 text-[11px] text-[#99958b]">{product.sku}</td>

                                                    <td className="px-4 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <span className="w-5 text-xs font-semibold text-[#514d44]">{product.stock}</span>

                                                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#eeeae2]">
                                                                <div
                                                                    className={`h-full rounded-full ${Number(product.stock) <= 5 ? 'bg-[#b18a58]' : 'bg-[#829486]'}`}
                                                                    style={{ width: `${Math.min(100, Number(product.stock || 0) * 4)}%` }}
                                                                />
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-4 py-4">
                                                        {Number(product.stock) === 0 ? (
                                                            <span className="text-[10px] font-semibold text-[#b16d6d]">Out of stock</span>
                                                        ) : Number(product.stock) <= 5 ? (
                                                            <span className="text-[10px] font-semibold text-[#b18a58]">Low stock</span>
                                                        ) : (
                                                            <span className="text-[10px] font-semibold text-[#718873]">In stock</span>
                                                        )}
                                                    </td>

                                                    <td className="px-4 py-4">
                                                        <div className="flex justify-end gap-2">
                                                            <button
                                                                onClick={() => updateStock(product.id, -1)}
                                                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#eae7e0] text-[#827b6e] transition hover:bg-[#f5f2ec]"
                                                            >
                                                                <Minus size={13} />
                                                            </button>

                                                            <button
                                                                onClick={() => updateStock(product.id, 1)}
                                                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#eae7e0] text-[#827b6e] transition hover:bg-[#f5f2ec]"
                                                            >
                                                                <Plus size={13} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </motion.div>
                    )}

                    {activeTab === 'Customers' && (
                        <motion.div
                            key="customers"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="space-y-5"
                        >
                            <div className="grid gap-4 sm:grid-cols-3">
                                <MetricCard title="Total customers" value={customers.length} change="+6.1%" icon={Users} />
                                <MetricCard title="Returning customers" value="68%" change="+4.3%" icon={RefreshCw} />
                                <MetricCard
                                    title="Average customer value"
                                    value={currency(customers.length ? customers.reduce((sum, item) => sum + item.spent, 0) / customers.length : 0)}
                                    change="+9.5%"
                                    icon={Wallet}
                                />
                            </div>

                            <section className="overflow-hidden rounded-[24px] border border-[#eae7e0] bg-white">
                                <div className="border-b border-[#f0eee9] p-5">
                                    <h3 className="text-sm font-semibold text-[#49463e]">Customer directory</h3>
                                    <p className="mt-1 text-[10px] text-[#aaa69d]">Your store's customer information</p>
                                </div>

                                <div className="admin-scrollbar overflow-x-auto">
                                    <table className="w-full min-w-[600px] text-left">
                                        <thead>
                                            <tr className="bg-[#fbfaf8]">
                                                <th className="px-6 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Customer</th>
                                                <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Orders</th>
                                                <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Total spent</th>
                                                <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#aaa69d]">Customer type</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {customers.map((customer) => (
                                                <tr key={customer.id} className="border-t border-[#f1efe9]">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eee8dd] text-[11px] font-bold text-[#917650]">
                                                                {customer.initials}
                                                            </div>

                                                            <div>
                                                                <p className="text-xs font-semibold text-[#514d44]">{customer.name}</p>
                                                                <p className="mt-1 text-[10px] text-[#aaa69d]">{customer.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-4 py-4 text-xs text-[#777267]">{customer.orders} orders</td>
                                                    <td className="px-4 py-4 text-xs font-semibold text-[#514d44]">{currency(customer.spent)}</td>

                                                    <td className="px-4 py-4">
                                                        <span className={`rounded-full px-3 py-1.5 text-[10px] font-semibold ${customer.orders >= 7 ? 'bg-[#edf3ed] text-[#718873]' : 'bg-[#f5f2ec] text-[#a98a60]'}`}>
                                                            {customer.orders >= 7 ? 'Loyal customer' : 'Regular customer'}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </motion.div>
                    )}
                </AnimatePresence>

                <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#eae7e0] pt-5">
                    <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#a98a60] text-white">
                            <ShoppingBag size={12} />
                        </div>
                        <span className="text-[10px] font-bold tracking-wide text-[#716b5f]">STOREFLOW.</span>
                        <span className="text-[10px] text-[#b3aea4]">Commerce dashboard</span>
                    </div>

                    <p className="text-[10px] text-[#aaa69d]">
                        Your changes are saved locally in this browser.
                    </p>
                </footer>
            </div>

            <AnimatePresence>
                {modalOpen && (
                    <ProductModal
                        product={modalProduct}
                        onClose={() => {
                            setModalOpen(false)
                            setModalProduct(null)
                        }}
                        onSave={saveProduct}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {selectedProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[90] flex items-center justify-center bg-[#292822]/35 p-4 backdrop-blur-sm"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) setSelectedProduct(null)
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 15, scale: .98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="w-full max-w-[440px] overflow-hidden rounded-[25px] border border-[#eae7e0] bg-white shadow-2xl"
                        >
                            <div className="relative h-[220px] bg-[#f5f3ef]">
                                {selectedProduct.image && (
                                    <img
                                        src={selectedProduct.image}
                                        alt={selectedProduct.name}
                                        className="h-full w-full object-cover"
                                    />
                                )}

                                <button
                                    onClick={() => setSelectedProduct(null)}
                                    className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#6f695e] backdrop-blur"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="p-6">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a98a60]">
                                            {selectedProduct.category}
                                        </p>
                                        <h3 className="mt-1 text-xl font-semibold text-[#38352e]">
                                            {selectedProduct.name}
                                        </h3>
                                        <p className="mt-1 text-[11px] text-[#aaa69d]">{selectedProduct.sku}</p>
                                    </div>

                                    <StatusBadge status={selectedProduct.status} />
                                </div>

                                <div className="mt-6 grid grid-cols-3 gap-3">
                                    <div className="rounded-xl bg-[#f8f7f4] p-3">
                                        <p className="text-[9px] text-[#aaa69d]">Price</p>
                                        <p className="mt-1 text-sm font-semibold text-[#49463e]">
                                            {currency(selectedProduct.price)}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#f8f7f4] p-3">
                                        <p className="text-[9px] text-[#aaa69d]">Stock</p>
                                        <p className="mt-1 text-sm font-semibold text-[#49463e]">
                                            {selectedProduct.stock}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#f8f7f4] p-3">
                                        <p className="text-[9px] text-[#aaa69d]">Sold</p>
                                        <p className="mt-1 text-sm font-semibold text-[#49463e]">
                                            {selectedProduct.sold || 0}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 flex gap-2">
                                    <button
                                        onClick={() => {
                                            openEditProduct(selectedProduct)
                                            setSelectedProduct(null)
                                        }}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#a98a60] py-3 text-xs font-semibold text-white transition hover:bg-[#92754e]"
                                    >
                                        <Edit3 size={14} />
                                        Edit product
                                    </button>

                                    <button
                                        onClick={() => deleteProduct(selectedProduct)}
                                        className="flex items-center justify-center gap-2 rounded-xl border border-[#efdfdc] px-4 py-3 text-xs font-semibold text-[#b16d6d] transition hover:bg-[#f8eded]"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    )
}