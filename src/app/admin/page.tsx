'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaUser, FaLock, FaSignOutAlt, FaHome, FaShoppingBag, FaUsers, FaChartLine, FaCog, FaEnvelope, FaBell, FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaCheck, FaTimes, FaSave, FaBoxOpen, FaHandshake, FaMapMarkerAlt, FaPhone, FaFilePdf, FaGlobe, FaChartBar, FaDesktop, FaMobileAlt, FaTabletAlt, FaClock, FaCalendarAlt, FaSpinner, FaDatabase } from 'react-icons/fa'
import { HiSparkles, HiMenuAlt2 } from 'react-icons/hi'
import Link from 'next/link'
import { 
  ProductsAPI, OrdersAPI, CustomersAPI, MessagesAPI, AgentRequestsAPI, VisitsAPI, SettingsAPI,
  Product, Order, Customer, Message, AgentRequest, Visit, VisitsStats, SiteSettings
} from '@/lib/dbApi'

// Categories & Badges
const categories = ['أنظمة نقاط البيع', 'إدارة المخزون', 'المحاسبة', 'الأجهزة', 'الباقات']
const badges = ['', 'الأكثر مبيعاً', 'جديد', 'شائع', 'متميز', 'عرض خاص']

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [dataSeeded, setDataSeeded] = useState(false)
  
  // Data States
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [agentRequests, setAgentRequests] = useState<AgentRequest[]>([])
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [visits, setVisits] = useState<Visit[]>([])
  const [visitsStats, setVisitsStats] = useState<VisitsStats | null>(null)
  
  // Modal States
  const [showProductModal, setShowProductModal] = useState(false)
  const [showMessageModal, setShowMessageModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  
  // Form States
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: 0, category: 'أنظمة نقاط البيع', badge: '', rating: 5, reviews: 0
  })

  // Stats
  const stats = {
    totalProducts: products.length,
    totalOrders: orders.length,
    totalCustomers: customers.length,
    newOrders: orders.filter(o => o.status === 'جديد').length,
    unreadMessages: messages.filter(m => !m.read).length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
  }

  // Seed database with default data
  const seedDatabase = async () => {
    try {
      setLoading(true)
      await fetch('/api/seed', { method: 'POST' })
      setDataSeeded(true)
      await loadData()
    } catch (error) {
      console.error('Error seeding database:', error)
    } finally {
      setLoading(false)
    }
  }

  // Load data from API
  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      
      const [productsData, ordersData, customersData, messagesData, agentRequestsData, visitsData, settingsData] = await Promise.all([
        ProductsAPI.getAll().catch(() => []),
        OrdersAPI.getAll().catch(() => []),
        CustomersAPI.getAll().catch(() => []),
        MessagesAPI.getAll().catch(() => []),
        AgentRequestsAPI.getAll().catch(() => []),
        VisitsAPI.getWithStats().catch(() => ({ visits: [], stats: null })),
        SettingsAPI.get().catch(() => null),
      ])
      
      setProducts(productsData)
      setOrders(ordersData)
      setCustomers(customersData)
      setMessages(messagesData)
      setAgentRequests(agentRequestsData)
      setVisits(visitsData.visits || [])
      setVisitsStats(visitsData.stats || null)
      setSettings(settingsData)
      
      // Check if we need to seed
      if (productsData.length === 0 && !dataSeeded) {
        await seedDatabase()
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }, [dataSeeded])

  useEffect(() => {
    if (isLoggedIn) {
      loadData()
    }
  }, [isLoggedIn, loadData])

  // التحقق من تسجيل الدخول المحفوظ
  useEffect(() => {
    localStorage.removeItem('adminLoggedIn') // بقايا الطريقة القديمة
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => setIsLoggedIn(data.authenticated === true))
      .catch(() => setIsLoggedIn(false))
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        setError(data?.error || 'تعذر تسجيل الدخول')
        return
      }
      setError('')
      setPassword('')
      setIsLoggedIn(true)
    } catch {
      setError('تعذر الاتصال بالسيرفر')
    }
  }

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      if (!res.ok) throw new Error('Logout failed')
    } catch {
      alert('تعذر تسجيل الخروج، حاول مرة أخرى')
      return
    }
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
  }

  // Product Functions
  const openProductModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product)
      setProductForm({
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        badge: product.badge || '',
        rating: product.rating,
        reviews: product.reviews
      })
    } else {
      setEditingProduct(null)
      setProductForm({ name: '', description: '', price: 0, category: 'أنظمة نقاط البيع', badge: '', rating: 5, reviews: 0 })
    }
    setShowProductModal(true)
  }

  const saveProduct = async () => {
    if (!productForm.name || !productForm.description) {
      alert('يرجى ملء جميع الحقول المطلوبة')
      return
    }
    
    try {
      setLoading(true)
      if (editingProduct) {
        await ProductsAPI.update(editingProduct.id, productForm)
      } else {
        await ProductsAPI.create(productForm)
      }
      
      setShowProductModal(false)
      await loadData()
    } catch (error) {
      console.error('Error saving product:', error)
      alert('حدث خطأ أثناء حفظ المنتج')
    } finally {
      setLoading(false)
    }
  }

  const deleteProduct = async (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      try {
        setLoading(true)
        await ProductsAPI.delete(id)
        await loadData()
      } catch (error) {
        console.error('Error deleting product:', error)
        alert('حدث خطأ أثناء حذف المنتج')
      } finally {
        setLoading(false)
      }
    }
  }

  // Order Functions
  const updateOrderStatus = async (id: string, status: string) => {
    try {
      setLoading(true)
      await OrdersAPI.update(id, { status })
      await loadData()
    } catch (error) {
      console.error('Error updating order:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteOrder = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
      try {
        setLoading(true)
        await OrdersAPI.delete(id)
        await loadData()
      } catch (error) {
        console.error('Error deleting order:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  // Message Functions
  const openMessageModal = async (message: Message) => {
    setSelectedMessage(message)
    try {
      await MessagesAPI.markAsRead(message.id)
      setShowMessageModal(true)
      await loadData()
    } catch (error) {
      console.error('Error marking message as read:', error)
    }
  }

  const markAsReplied = async (id: number) => {
    try {
      await MessagesAPI.markAsReplied(id)
      await loadData()
    } catch (error) {
      console.error('Error marking message as replied:', error)
    }
  }

  const deleteMessage = async (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
      try {
        setLoading(true)
        await MessagesAPI.delete(id)
        setShowMessageModal(false)
        await loadData()
      } catch (error) {
        console.error('Error deleting message:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  // Settings Functions
  const saveSettings = async () => {
    if (settings) {
      try {
        setLoading(true)
        await SettingsAPI.update(settings)
        alert('تم حفظ الإعدادات بنجاح')
      } catch (error) {
        console.error('Error saving settings:', error)
        alert('حدث خطأ أثناء حفظ الإعدادات')
      } finally {
        setLoading(false)
      }
    }
  }

  // Agent Request Functions
  const updateAgentRequestStatus = async (id: number, status: string) => {
    try {
      setLoading(true)
      await AgentRequestsAPI.updateStatus(id, status)
      await loadData()
    } catch (error) {
      console.error('Error updating agent request:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteAgentRequest = async (id: number) => {
    if (confirm('هل أنت متأكد من حذف طلب الوكالة؟')) {
      try {
        setLoading(true)
        await AgentRequestsAPI.delete(id)
        await loadData()
      } catch (error) {
        console.error('Error deleting agent request:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  const sidebarItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: FaChartLine },
    { id: 'visits', label: 'سجل الزيارات', icon: FaChartBar, count: visitsStats?.todayVisits },
    { id: 'orders', label: 'الطلبات', icon: FaShoppingBag, count: stats?.newOrders },
    { id: 'products', label: 'المنتجات', icon: FaBoxOpen },
    { id: 'customers', label: 'العملاء', icon: FaUsers },
    { id: 'agentRequests', label: 'طلبات الوكالة', icon: FaHandshake, count: agentRequests.filter(r => !r.read).length || undefined },
    { id: 'messages', label: 'الرسائل', icon: FaEnvelope, count: stats?.unreadMessages },
    { id: 'settings', label: 'الإعدادات', icon: FaCog },
  ]

  // صفحة تسجيل الدخول
  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 hero-pattern">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px]"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 right-10 w-20 h-20 bg-primary-500/20 rounded-2xl rotate-12 animate-float"></div>
        <div className="absolute bottom-1/4 left-10 w-16 h-16 bg-primary-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="bg-white rounded-[2rem] p-10 w-full max-w-md shadow-2xl relative z-10"
        >
          {/* Logo */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary-500/30">
              <HiSparkles className="text-4xl text-white" />
            </div>
            <h1 className="text-3xl font-bold text-secondary-800 mb-2">لوحة التحكم</h1>
            <p className="text-secondary-500">تسجيل الدخول للوصول إلى لوحة الإدارة</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-secondary-700 mb-2">اسم المستخدم</label>
              <div className="relative">
                <FaUser className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input-field pr-12"
                  placeholder="أدخل اسم المستخدم"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-secondary-700 mb-2">كلمة المرور</label>
              <div className="relative">
                <FaLock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pr-12"
                  placeholder="أدخل كلمة المرور"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium flex items-center gap-2"
              >
                <FaTimes />
                {error}
              </motion.div>
            )}

            {/* Submit Button */}
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-3 text-lg">
              <FaLock />
              تسجيل الدخول
            </button>
          </form>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <Link href="/" className="text-primary-500 hover:text-primary-600 font-medium inline-flex items-center gap-2">
              <FaHome />
              العودة للرئيسية
            </Link>
          </div>
        </motion.div>
      </main>
    )
  }

  // لوحة التحكم
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-secondary-800 to-secondary-900 min-h-screen fixed right-0 top-0 z-50 transition-all duration-300`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <HiSparkles className="text-2xl text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <h2 className="text-white font-bold text-lg">NineSoft</h2>
                <p className="text-gray-400 text-xs">لوحة التحكم</p>
              </div>
            )}
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeTab === item.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="text-xl" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </div>
              {sidebarOpen && item.count !== undefined && item.count > 0 && (
                <span className="bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all"
          >
            <FaSignOutAlt className="text-xl" />
            {sidebarOpen && <span className="font-medium">تسجيل الخروج</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={`flex-1 ${sidebarOpen ? 'mr-64' : 'mr-20'} transition-all duration-300`}>
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-40">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <HiMenuAlt2 className="text-xl" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors">
                <FaBell className="text-lg text-gray-600" />
                {stats?.unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {stats.unreadMessages}
                  </span>
                )}
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                  <FaUser className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-secondary-800">المدير</p>
                  <p className="text-xs text-gray-500">admin</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          {/* Dashboard */}
          {activeTab === 'dashboard' && stats && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold text-secondary-800 mb-8">لوحة التحكم</h1>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                      <FaChartLine className="text-xl text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-secondary-800 mb-1">{stats.totalRevenue.toLocaleString()}</h3>
                  <p className="text-gray-500">إجمالي المبيعات (ع.د)</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                      <FaShoppingBag className="text-xl text-white" />
                    </div>
                    {stats.newOrders > 0 && (
                      <span className="text-blue-500 text-sm font-semibold bg-blue-50 px-2 py-1 rounded-lg">+{stats.newOrders} جديد</span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold text-secondary-800 mb-1">{stats.totalOrders}</h3>
                  <p className="text-gray-500">إجمالي الطلبات</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                      <FaUsers className="text-xl text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-secondary-800 mb-1">{stats.totalCustomers}</h3>
                  <p className="text-gray-500">العملاء</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                      <FaEnvelope className="text-xl text-white" />
                    </div>
                    {stats.unreadMessages > 0 && (
                      <span className="text-orange-500 text-sm font-semibold bg-orange-50 px-2 py-1 rounded-lg">+{stats.unreadMessages} جديد</span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold text-secondary-800 mb-1">{messages.length}</h3>
                  <p className="text-gray-500">الرسائل</p>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-secondary-800">أحدث الطلبات</h2>
                  <button onClick={() => setActiveTab('orders')} className="text-primary-500 text-sm font-medium hover:underline">
                    عرض الكل
                  </button>
                </div>
                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.slice(0, 5).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                          <p className="font-semibold text-secondary-800">{order.customerName}</p>
                          <p className="text-sm text-gray-500">{order.id}</p>
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-secondary-800">{order.total.toLocaleString()} ع.د</p>
                          <span className={`text-xs px-2 py-1 rounded-lg ${
                            order.status === 'مكتمل' ? 'bg-green-100 text-green-600' :
                            order.status === 'جديد' ? 'bg-blue-100 text-blue-600' :
                            order.status === 'ملغي' ? 'bg-red-100 text-red-600' :
                            'bg-yellow-100 text-yellow-600'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">لا توجد طلبات حتى الآن</p>
                )}
              </div>
            </motion.div>
          )}

          {/* Visits Log */}
          {activeTab === 'visits' && visitsStats && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-secondary-800">سجل الزيارات</h1>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FaDatabase className="text-primary-500" />
                  <span>متصل بقاعدة البيانات</span>
                </div>
              </div>

              {/* إحصائيات سريعة */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <FaEye className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-800">{visitsStats.todayVisits}</h3>
                  <p className="text-gray-500 text-sm">زيارات اليوم</p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <FaChartLine className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-800">{visitsStats.totalVisits}</h3>
                  <p className="text-gray-500 text-sm">إجمالي الزيارات</p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <FaUsers className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-800">{visitsStats.uniqueSessions}</h3>
                  <p className="text-gray-500 text-sm">جلسات فريدة</p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <FaClock className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-800">{Math.floor(visitsStats.avgDuration / 60)}:{(visitsStats.avgDuration % 60).toString().padStart(2, '0')}</h3>
                  <p className="text-gray-500 text-sm">متوسط المدة</p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                      <FaDesktop className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-800">{visitsStats.deviceStats.desktop || 0}</h3>
                  <p className="text-gray-500 text-sm">كمبيوتر</p>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <FaMobileAlt className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-800">{visitsStats.deviceStats.mobile || 0}</h3>
                  <p className="text-gray-500 text-sm">موبايل</p>
                </div>
              </div>

              {/* الرسوم البيانية */}
              <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {/* زيارات الأسبوع */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-secondary-800 mb-4">زيارات آخر 7 أيام</h3>
                  <div className="flex items-end gap-2 h-40">
                    {Object.entries(visitsStats.dailyStats).slice(-7).map(([date, count], i) => {
                      const maxCount = Math.max(...Object.values(visitsStats.dailyStats), 1)
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center">
                          <div 
                            className="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg transition-all"
                            style={{ 
                              height: `${Math.max(10, ((count as number) / maxCount) * 100)}%`,
                              minHeight: '10px'
                            }}
                          />
                          <span className="text-xs text-gray-500 mt-2 whitespace-nowrap">{date.slice(0, 5)}</span>
                          <span className="text-xs font-bold text-secondary-800">{count as number}</span>
                        </div>
                      )
                    })}
                    {Object.keys(visitsStats.dailyStats).length === 0 && (
                      <p className="text-center text-gray-500 py-4 w-full">لا توجد بيانات</p>
                    )}
                  </div>
                </div>

                {/* إحصائيات الأجهزة */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-secondary-800 mb-4">الأجهزة المستخدمة</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <FaDesktop className="text-blue-500 text-xl" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-secondary-800 font-medium">كمبيوتر</span>
                          <span className="text-gray-500">{visitsStats.deviceStats.desktop || 0}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full transition-all"
                            style={{ width: `${((visitsStats.deviceStats.desktop || 0) / visitsStats.totalVisits) * 100 || 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <FaMobileAlt className="text-green-500 text-xl" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-secondary-800 font-medium">موبايل</span>
                          <span className="text-gray-500">{visitsStats.deviceStats.mobile || 0}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500 rounded-full transition-all"
                            style={{ width: `${((visitsStats.deviceStats.mobile || 0) / visitsStats.totalVisits) * 100 || 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <FaTabletAlt className="text-purple-500 text-xl" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-secondary-800 font-medium">تابلت</span>
                          <span className="text-gray-500">{visitsStats.deviceStats.tablet || 0}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-purple-500 rounded-full transition-all"
                            style={{ width: `${((visitsStats.deviceStats.tablet || 0) / visitsStats.totalVisits) * 100 || 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* إحصائيات الصفحات والمتصفحات */}
              <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {/* الصفحات الأكثر زيارة */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-secondary-800 mb-4">الصفحات الأكثر زيارة</h3>
                  <div className="space-y-3">
                    {Object.entries(visitsStats.pageStats)
                      .sort((a, b) => (b[1] as number) - (a[1] as number))
                      .slice(0, 6)
                      .map(([page, count], i) => (
                        <div key={page} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center text-sm font-bold">{i + 1}</span>
                            <span className="text-secondary-800">{page}</span>
                          </div>
                          <span className="font-bold text-primary-500">{count as number}</span>
                        </div>
                      ))}
                    {Object.keys(visitsStats.pageStats).length === 0 && (
                      <p className="text-center text-gray-500 py-4">لا توجد بيانات</p>
                    )}
                  </div>
                </div>

                {/* المتصفحات */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-secondary-800 mb-4">المتصفحات المستخدمة</h3>
                  <div className="space-y-3">
                    {Object.entries(visitsStats.browserStats)
                      .sort((a, b) => (b[1] as number) - (a[1] as number))
                      .slice(0, 6)
                      .map(([browser, count]) => (
                        <div key={browser} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                          <span className="text-secondary-800">{browser}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
                                style={{ width: `${((count as number) / visitsStats.totalVisits) * 100}%` }}
                              />
                            </div>
                            <span className="font-bold text-secondary-800 w-8 text-left">{count as number}</span>
                          </div>
                        </div>
                      ))}
                    {Object.keys(visitsStats.browserStats).length === 0 && (
                      <p className="text-center text-gray-500 py-4">لا توجد بيانات</p>
                    )}
                  </div>
                </div>
              </div>

              {/* سجل الزيارات التفصيلي */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-secondary-800 mb-4">آخر الزيارات</h3>
                {visits.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="py-3 px-4 text-right text-sm font-semibold text-gray-500">الصفحة</th>
                          <th className="py-3 px-4 text-right text-sm font-semibold text-gray-500">الجهاز</th>
                          <th className="py-3 px-4 text-right text-sm font-semibold text-gray-500">المتصفح</th>
                          <th className="py-3 px-4 text-right text-sm font-semibold text-gray-500">النظام</th>
                          <th className="py-3 px-4 text-right text-sm font-semibold text-gray-500">المدة</th>
                          <th className="py-3 px-4 text-right text-sm font-semibold text-gray-500">التاريخ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visits.slice(0, 20).map((visit) => (
                          <tr key={visit.id} className="border-b border-gray-50 hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <span className="text-secondary-800 font-medium">{visit.pageName}</span>
                                <span className="text-xs text-gray-400">{visit.page}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`inline-flex items-center gap-1 text-sm px-2 py-1 rounded-lg ${
                                visit.device === 'desktop' ? 'bg-blue-100 text-blue-600' :
                                visit.device === 'mobile' ? 'bg-green-100 text-green-600' :
                                'bg-purple-100 text-purple-600'
                              }`}>
                                {visit.device === 'desktop' ? <FaDesktop /> : 
                                 visit.device === 'mobile' ? <FaMobileAlt /> : <FaTabletAlt />}
                                {visit.device === 'desktop' ? 'كمبيوتر' : 
                                 visit.device === 'mobile' ? 'موبايل' : 'تابلت'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{visit.browser}</td>
                            <td className="py-3 px-4 text-gray-600">{visit.os}</td>
                            <td className="py-3 px-4 text-gray-600">
                              {Math.floor(visit.duration / 60)}:{(visit.duration % 60).toString().padStart(2, '0')}
                            </td>
                            <td className="py-3 px-4 text-gray-500 text-sm">
                              {new Date(visit.createdAt).toLocaleDateString('ar-IQ', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <FaChartBar className="text-2xl text-gray-400" />
                    </div>
                    <p className="text-gray-500">لا توجد زيارات مسجلة حتى الآن</p>
                    <p className="text-gray-400 text-sm mt-1">ستظهر الزيارات هنا تلقائياً</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Products */}
          {activeTab === 'products' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-secondary-800">إدارة المنتجات</h1>
                <button onClick={() => openProductModal()} className="btn-primary flex items-center gap-2">
                  <FaPlus />
                  إضافة منتج
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-right py-4 px-6 text-gray-500 font-medium">المنتج</th>
                      <th className="text-right py-4 px-6 text-gray-500 font-medium">التصنيف</th>
                      <th className="text-right py-4 px-6 text-gray-500 font-medium">السعر</th>
                      <th className="text-right py-4 px-6 text-gray-500 font-medium">التقييم</th>
                      <th className="text-right py-4 px-6 text-gray-500 font-medium">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-t border-gray-100">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                              <span className="text-white font-bold">{product.id}</span>
                            </div>
                            <div>
                              <p className="font-semibold text-secondary-800">{product.name}</p>
                              {product.badge && (
                                <span className="text-xs bg-primary-100 text-primary-600 px-2 py-0.5 rounded">{product.badge}</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-600">{product.category}</td>
                        <td className="py-4 px-6 font-bold text-primary-500">{product.price.toLocaleString()} ع.د</td>
                        <td className="py-4 px-6">
                          <span className="text-yellow-500">★</span> {product.rating} ({product.reviews})
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <button onClick={() => openProductModal(product)} className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-200">
                              <FaEdit size={14} />
                            </button>
                            <button onClick={() => deleteProduct(product.id)} className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-200">
                              <FaTrash size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Orders */}
          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold text-secondary-800 mb-8">إدارة الطلبات</h1>

              {orders.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">رقم الطلب</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">العميل</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">المنتجات</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">المبلغ</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">الحالة</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">التاريخ</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-t border-gray-100">
                          <td className="py-4 px-6 font-medium">{order.id}</td>
                          <td className="py-4 px-6">
                            <p className="font-semibold">{order.customerName}</p>
                            <p className="text-sm text-gray-500">{order.customerPhone}</p>
                            {order.customerEmail && <p className="text-sm text-gray-500">{order.customerEmail}</p>}
                          </td>
                          <td className="py-4 px-6">
                            {order.items.map((item) => (
                              <p key={item.id}>{item.productName} × {item.quantity}</p>
                            ))}
                            {order.notes && <p className="text-sm text-gray-500 whitespace-pre-line mt-1">{order.notes}</p>}
                          </td>
                          <td className="py-4 px-6 font-bold text-primary-500">{order.total.toLocaleString()} ع.د</td>
                          <td className="py-4 px-6">
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                                order.status === 'مكتمل' ? 'bg-green-100 text-green-600' :
                                order.status === 'جديد' ? 'bg-blue-100 text-blue-600' :
                                order.status === 'ملغي' ? 'bg-red-100 text-red-600' :
                                'bg-yellow-100 text-yellow-600'
                              }`}
                            >
                              <option value="جديد">جديد</option>
                              <option value="قيد التنفيذ">قيد التنفيذ</option>
                              <option value="مكتمل">مكتمل</option>
                              <option value="ملغي">ملغي</option>
                            </select>
                          </td>
                          <td className="py-4 px-6 text-gray-500 text-sm">
                            {new Date(order.createdAt).toLocaleDateString('ar-IQ')}
                          </td>
                          <td className="py-4 px-6">
                            <button onClick={() => deleteOrder(order.id)} className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-200">
                              <FaTrash size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <FaShoppingBag className="text-3xl text-gray-400" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-800 mb-2">لا توجد طلبات</h2>
                  <p className="text-gray-500">ستظهر الطلبات هنا عند استلامها</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Customers */}
          {activeTab === 'customers' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold text-secondary-800 mb-8">إدارة العملاء</h1>

              {customers.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">العميل</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">البريد</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">الهاتف</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">الطلبات</th>
                        <th className="text-right py-4 px-6 text-gray-500 font-medium">إجمالي الإنفاق</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map((customer) => (
                        <tr key={customer.id} className="border-t border-gray-100">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold">{customer.name.charAt(0)}</span>
                              </div>
                              <span className="font-semibold">{customer.name}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-600">{customer.email}</td>
                          <td className="py-4 px-6 text-gray-600">{customer.phone}</td>
                          <td className="py-4 px-6 font-medium">{customer.ordersCount}</td>
                          <td className="py-4 px-6 font-bold text-primary-500">{customer.totalSpent.toLocaleString()} ع.د</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <FaUsers className="text-3xl text-gray-400" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-800 mb-2">لا يوجد عملاء</h2>
                  <p className="text-gray-500">سيظهر العملاء هنا عند تسجيلهم</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Agent Requests */}
          {activeTab === 'agentRequests' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold text-secondary-800 mb-8">طلبات الوكالة</h1>

              {agentRequests.length > 0 ? (
                <div className="space-y-4">
                  {agentRequests.map((request) => {
                    const isInsideIraq = request.region === 'inside'
                    
                    return (
                      <div
                        key={request.id}
                        className={`bg-white rounded-2xl p-6 shadow-lg border-2 transition-all hover:shadow-xl ${
                          !request.read ? 'border-primary-300 bg-primary-50/50' : 'border-transparent'
                        }`}
                      >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                              isInsideIraq 
                                ? 'bg-gradient-to-br from-green-500 to-green-600' 
                                : 'bg-gradient-to-br from-blue-500 to-blue-600'
                            }`}>
                              {isInsideIraq ? (
                                <FaMapMarkerAlt className="text-2xl text-white" />
                              ) : (
                                <FaGlobe className="text-2xl text-white" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-3">
                                <h3 className="text-lg font-bold text-secondary-800">{request.fullName}</h3>
                                {!request.read && (
                                  <span className="text-xs bg-primary-500 text-white px-3 py-1 rounded-full animate-pulse">جديد</span>
                                )}
                                <span className={`text-xs px-3 py-1 rounded-full ${
                                  isInsideIraq 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-blue-100 text-blue-700'
                                }`}>
                                  {isInsideIraq ? 'داخل العراق' : 'خارج العراق'}
                                </span>
                                <span className={`text-xs px-3 py-1 rounded-full ${
                                  request.status === 'جديد' ? 'bg-yellow-100 text-yellow-700' :
                                  request.status === 'قيد المراجعة' ? 'bg-blue-100 text-blue-700' :
                                  request.status === 'مقبول' ? 'bg-green-100 text-green-700' :
                                  'bg-red-100 text-red-700'
                                }`}>
                                  {request.status}
                                </span>
                              </div>
                              <p className="text-sm text-gray-500 mt-1">
                                {new Date(request.createdAt).toLocaleDateString('ar-IQ', { 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <select
                              value={request.status}
                              onChange={(e) => updateAgentRequestStatus(request.id, e.target.value)}
                              className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500"
                            >
                              <option value="جديد">جديد</option>
                              <option value="قيد المراجعة">قيد المراجعة</option>
                              <option value="مقبول">مقبول</option>
                              <option value="مرفوض">مرفوض</option>
                            </select>
                            <button
                              onClick={() => deleteAgentRequest(request.id)}
                              className="p-2 rounded-lg bg-gray-100 text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors"
                              title="حذف"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>

                        {/* Contact Info */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                            <FaEnvelope className="text-primary-500" />
                            <div>
                              <p className="text-xs text-gray-500">البريد الإلكتروني</p>
                              <p className="text-sm font-medium text-secondary-800">{request.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                            <FaPhone className="text-primary-500" />
                            <div>
                              <p className="text-xs text-gray-500">رقم الهاتف</p>
                              <p className="text-sm font-medium text-secondary-800 dir-ltr">{request.phone}</p>
                            </div>
                          </div>
                          {isInsideIraq ? (
                            <>
                              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                <FaMapMarkerAlt className="text-primary-500" />
                                <div>
                                  <p className="text-xs text-gray-500">المحافظة</p>
                                  <p className="text-sm font-medium text-secondary-800">{request.governorate}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                <FaMapMarkerAlt className="text-primary-500" />
                                <div>
                                  <p className="text-xs text-gray-500">القضاء</p>
                                  <p className="text-sm font-medium text-secondary-800">{request.district}</p>
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                <FaGlobe className="text-primary-500" />
                                <div>
                                  <p className="text-xs text-gray-500">الدولة</p>
                                  <p className="text-sm font-medium text-secondary-800">{request.country}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                <FaHandshake className="text-primary-500" />
                                <div>
                                  <p className="text-xs text-gray-500">اسم الشركة</p>
                                  <p className="text-sm font-medium text-secondary-800">{request.companyName || '-'}</p>
                                </div>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Details */}
                        <div className="bg-gray-50 rounded-xl p-4">
                          <h4 className="font-bold text-secondary-800 mb-3 flex items-center gap-2">
                            <FaFilePdf className="text-red-500" />
                            تفاصيل الطلب
                          </h4>
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">العنوان: </span>
                              <span className="text-secondary-800">{request.address}</span>
                            </div>
                            {request.cvFileName && (
                              <div>
                                <span className="text-gray-500">ملف السيرة: </span>
                                <span className="text-primary-600">{request.cvFileName}</span>
                              </div>
                            )}
                            {request.notes && (
                              <div className="md:col-span-2">
                                <span className="text-gray-500">ملاحظات: </span>
                                <span className="text-secondary-800">{request.notes}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
                          <a
                            href={`mailto:${request.email}?subject=رد على طلب الوكالة - NineSoft`}
                            className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors text-sm font-medium"
                          >
                            <FaEnvelope />
                            إرسال بريد
                          </a>
                          <a
                            href={`tel:${request.phone}`}
                            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors text-sm font-medium"
                          >
                            <FaPhone />
                            اتصال
                          </a>
                          <a
                            href={`https://wa.me/${request.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-xl hover:bg-[#128C7E] transition-colors text-sm font-medium"
                          >
                            واتساب
                          </a>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <FaHandshake className="text-3xl text-gray-400" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-800 mb-2">لا توجد طلبات وكالة</h2>
                  <p className="text-gray-500">ستظهر طلبات الوكالة هنا عند استلامها</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Messages */}
          {activeTab === 'messages' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold text-secondary-800 mb-8">الرسائل الواردة</h1>

              {messages.length > 0 ? (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      onClick={() => openMessageModal(message)}
                      className={`bg-white rounded-2xl p-6 shadow-lg cursor-pointer hover:shadow-xl transition-shadow ${
                        !message.read ? 'border-2 border-primary-200' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold">{message.name.charAt(0)}</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-secondary-800">{message.name}</p>
                              {!message.read && <span className="text-xs bg-primary-500 text-white px-2 py-0.5 rounded">جديد</span>}
                              {message.replied && <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded">تم الرد</span>}
                            </div>
                            <p className="text-sm text-gray-500">{message.email}</p>
                          </div>
                        </div>
                        <div className="text-left">
                          <p className="text-sm text-gray-500">{new Date(message.createdAt).toLocaleDateString('ar-IQ')}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-secondary-700 font-medium">{message.subject}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <FaEnvelope className="text-3xl text-gray-400" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-800 mb-2">لا توجد رسائل</h2>
                  <p className="text-gray-500">ستظهر الرسائل هنا عند استلامها</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && settings && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold text-secondary-800 mb-8">إعدادات الموقع</h1>

              <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">اسم الموقع</label>
                    <input
                      type="text"
                      value={settings.siteName}
                      onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">رقم الهاتف</label>
                    <input
                      type="text"
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">واتساب</label>
                    <input
                      type="text"
                      value={settings.whatsapp}
                      onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">العنوان</label>
                    <input
                      type="text"
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">وصف الموقع</label>
                    <textarea
                      value={settings.siteDescription}
                      onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                      className="input-field h-24"
                    />
                  </div>
                  
                  <div className="md:col-span-2 border-t pt-6 mt-4">
                    <h3 className="font-bold text-secondary-800 mb-4">روابط التواصل الاجتماعي</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-secondary-700 mb-2">فيسبوك</label>
                        <input
                          type="url"
                          value={settings.facebook}
                          onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-secondary-700 mb-2">انستغرام</label>
                        <input
                          type="url"
                          value={settings.instagram}
                          onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-secondary-700 mb-2">تويتر</label>
                        <input
                          type="url"
                          value={settings.twitter}
                          onChange={(e) => setSettings({ ...settings, twitter: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-secondary-700 mb-2">تيليغرام</label>
                        <input
                          type="url"
                          value={settings.telegram}
                          onChange={(e) => setSettings({ ...settings, telegram: e.target.value })}
                          className="input-field"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button onClick={saveSettings} className="btn-primary mt-8 flex items-center gap-2">
                  <FaSave />
                  حفظ التغييرات
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Product Modal */}
      <AnimatePresence>
        {showProductModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowProductModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-secondary-800 mb-6">
                {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-secondary-700 mb-2">اسم المنتج *</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="input-field"
                    placeholder="أدخل اسم المنتج"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary-700 mb-2">الوصف *</label>
                  <textarea
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="input-field h-24"
                    placeholder="أدخل وصف المنتج"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">السعر (ع.د)</label>
                    <input
                      type="number"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: parseInt(e.target.value) || 0 })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">التصنيف</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="input-field"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">الشارة</label>
                    <select
                      value={productForm.badge}
                      onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                      className="input-field"
                    >
                      {badges.map((badge) => (
                        <option key={badge} value={badge}>{badge || 'بدون'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 mb-2">التقييم</label>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="0.1"
                      value={productForm.rating}
                      onChange={(e) => setProductForm({ ...productForm, rating: parseFloat(e.target.value) || 5 })}
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button onClick={saveProduct} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <FaSave />
                  حفظ
                </button>
                <button onClick={() => setShowProductModal(false)} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200">
                  إلغاء
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message Modal */}
      <AnimatePresence>
        {showMessageModal && selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowMessageModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">{selectedMessage.name.charAt(0)}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-secondary-800">{selectedMessage.name}</h2>
                  <p className="text-gray-500">{selectedMessage.email}</p>
                  <p className="text-gray-500">{selectedMessage.phone}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h3 className="font-bold text-secondary-800 mb-2">{selectedMessage.subject}</h3>
                <p className="text-secondary-600 leading-relaxed">{selectedMessage.message}</p>
              </div>

              <div className="flex gap-4">
                {!selectedMessage.replied && (
                  <button
                    onClick={() => markAsReplied(selectedMessage.id)}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    <FaCheck />
                    تم الرد
                  </button>
                )}
                <button
                  onClick={() => deleteMessage(selectedMessage.id)}
                  className="flex-1 bg-red-100 text-red-600 py-3 rounded-xl font-medium hover:bg-red-200 flex items-center justify-center gap-2"
                >
                  <FaTrash />
                  حذف
                </button>
                <button onClick={() => setShowMessageModal(false)} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200">
                  إغلاق
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
