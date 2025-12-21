// Admin Store - Data Management System

export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  badge?: string
  rating: number
  reviews: number
  createdAt: string
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  products: { productId: number; productName: string; quantity: number; price: number }[]
  total: number
  status: 'new' | 'processing' | 'completed' | 'cancelled'
  createdAt: string
  notes?: string
}

export interface Customer {
  id: number
  name: string
  email: string
  phone: string
  ordersCount: number
  totalSpent: number
  createdAt: string
}

export interface Message {
  id: number
  name: string
  email: string
  phone: string
  subject: string
  message: string
  read: boolean
  replied: boolean
  createdAt: string
}

export interface Visit {
  id: number
  page: string
  pageName: string
  referrer: string
  userAgent: string
  device: 'desktop' | 'mobile' | 'tablet'
  browser: string
  os: string
  country: string
  city: string
  ip: string
  sessionId: string
  duration: number
  createdAt: string
}

export interface SiteSettings {
  siteName: string
  siteDescription: string
  email: string
  phone: string
  whatsapp: string
  address: string
  facebook: string
  instagram: string
  twitter: string
  telegram: string
}

// Default Data
const defaultProducts: Product[] = [
  {
    id: 1,
    name: 'Hesabati ERP System',
    description: 'Integrated accounting system for managing accounts, inventory, and sales',
    price: 2500000,
    category: 'Integrated Systems',
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 156,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Delegates App',
    description: 'Integrated application for managing delegates and external orders',
    price: 1800000,
    category: 'Mobile Apps',
    badge: 'New',
    rating: 4.8,
    reviews: 89,
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    name: 'Restaurant & Cafe System',
    description: 'Specialized POS system for restaurants and cafes',
    price: 3200000,
    category: 'Integrated Systems',
    badge: 'Popular',
    rating: 4.9,
    reviews: 234,
    createdAt: new Date().toISOString()
  }
]

const defaultSettings: SiteSettings = {
  siteName: 'NineSoft',
  siteDescription: 'The Complete Tech Partner for Retail Merchants in Iraq',
  email: 'info@nine-soft.com',
  phone: '+964 770 000 0000',
  whatsapp: '+964 770 000 0000',
  address: 'Iraq - Baghdad',
  facebook: 'https://facebook.com/ninesoft',
  instagram: 'https://instagram.com/ninesoft',
  twitter: 'https://twitter.com/ninesoft',
  telegram: 'https://t.me/ninesoft'
}

// Data Management Functions
class AdminStore {
  private getItem<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  }

  private setItem<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(key, JSON.stringify(value))
  }

  // Products
  getProducts(): Product[] {
    return this.getItem<Product[]>('admin_products', defaultProducts)
  }

  addProduct(product: Omit<Product, 'id' | 'createdAt'>): Product {
    const products = this.getProducts()
    const newProduct: Product = {
      ...product,
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      createdAt: new Date().toISOString()
    }
    products.push(newProduct)
    this.setItem('admin_products', products)
    return newProduct
  }

  updateProduct(id: number, updates: Partial<Product>): Product | null {
    const products = this.getProducts()
    const index = products.findIndex(p => p.id === id)
    if (index === -1) return null
    products[index] = { ...products[index], ...updates }
    this.setItem('admin_products', products)
    return products[index]
  }

  deleteProduct(id: number): boolean {
    const products = this.getProducts()
    const filtered = products.filter(p => p.id !== id)
    if (filtered.length === products.length) return false
    this.setItem('admin_products', filtered)
    return true
  }

  // Orders
  getOrders(): Order[] {
    return this.getItem<Order[]>('admin_orders', [])
  }

  addOrder(order: Omit<Order, 'id' | 'createdAt'>): Order {
    const orders = this.getOrders()
    const newOrder: Order = {
      ...order,
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString()
    }
    orders.unshift(newOrder)
    this.setItem('admin_orders', orders)
    
    // Update customer data
    this.updateCustomerFromOrder(newOrder)
    
    return newOrder
  }

  updateOrderStatus(id: string, status: Order['status']): Order | null {
    const orders = this.getOrders()
    const index = orders.findIndex(o => o.id === id)
    if (index === -1) return null
    orders[index].status = status
    this.setItem('admin_orders', orders)
    return orders[index]
  }

  deleteOrder(id: string): boolean {
    const orders = this.getOrders()
    const filtered = orders.filter(o => o.id !== id)
    if (filtered.length === orders.length) return false
    this.setItem('admin_orders', filtered)
    return true
  }

  // Customers
  getCustomers(): Customer[] {
    return this.getItem<Customer[]>('admin_customers', [])
  }

  private updateCustomerFromOrder(order: Order): void {
    const customers = this.getCustomers()
    const existingIndex = customers.findIndex(c => c.email === order.customerEmail)
    
    if (existingIndex !== -1) {
      customers[existingIndex].ordersCount += 1
      customers[existingIndex].totalSpent += order.total
    } else {
      const newCustomer: Customer = {
        id: customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1,
        name: order.customerName,
        email: order.customerEmail,
        phone: order.customerPhone,
        ordersCount: 1,
        totalSpent: order.total,
        createdAt: new Date().toISOString()
      }
      customers.push(newCustomer)
    }
    
    this.setItem('admin_customers', customers)
  }

  addCustomer(customer: Omit<Customer, 'id' | 'createdAt' | 'ordersCount' | 'totalSpent'>): Customer {
    const customers = this.getCustomers()
    const newCustomer: Customer = {
      ...customer,
      id: customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1,
      ordersCount: 0,
      totalSpent: 0,
      createdAt: new Date().toISOString()
    }
    customers.push(newCustomer)
    this.setItem('admin_customers', customers)
    return newCustomer
  }

  deleteCustomer(id: number): boolean {
    const customers = this.getCustomers()
    const filtered = customers.filter(c => c.id !== id)
    if (filtered.length === customers.length) return false
    this.setItem('admin_customers', filtered)
    return true
  }

  // Messages
  getMessages(): Message[] {
    return this.getItem<Message[]>('admin_messages', [])
  }

  addMessage(message: Omit<Message, 'id' | 'createdAt' | 'read' | 'replied'>): Message {
    const messages = this.getMessages()
    const newMessage: Message = {
      ...message,
      id: messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1,
      read: false,
      replied: false,
      createdAt: new Date().toISOString()
    }
    messages.unshift(newMessage)
    this.setItem('admin_messages', messages)
    return newMessage
  }

  markMessageAsRead(id: number): Message | null {
    const messages = this.getMessages()
    const index = messages.findIndex(m => m.id === id)
    if (index === -1) return null
    messages[index].read = true
    this.setItem('admin_messages', messages)
    return messages[index]
  }

  markMessageAsReplied(id: number): Message | null {
    const messages = this.getMessages()
    const index = messages.findIndex(m => m.id === id)
    if (index === -1) return null
    messages[index].replied = true
    this.setItem('admin_messages', messages)
    return messages[index]
  }

  deleteMessage(id: number): boolean {
    const messages = this.getMessages()
    const filtered = messages.filter(m => m.id !== id)
    if (filtered.length === messages.length) return false
    this.setItem('admin_messages', filtered)
    return true
  }

  getUnreadMessagesCount(): number {
    return this.getMessages().filter(m => !m.read).length
  }

  // Settings
  getSettings(): SiteSettings {
    return this.getItem<SiteSettings>('admin_settings', defaultSettings)
  }

  updateSettings(settings: Partial<SiteSettings>): SiteSettings {
    const currentSettings = this.getSettings()
    const newSettings = { ...currentSettings, ...settings }
    this.setItem('admin_settings', newSettings)
    return newSettings
  }

  // Statistics
  getStats() {
    const orders = this.getOrders()
    const customers = this.getCustomers()
    const messages = this.getMessages()
    const products = this.getProducts()

    const totalSales = orders
      .filter(o => o.status === 'completed')
      .reduce((sum, o) => sum + o.total, 0)

    const newOrders = orders.filter(o => o.status === 'new').length
    const pendingOrders = orders.filter(o => o.status === 'processing').length
    const completedOrders = orders.filter(o => o.status === 'completed').length
    const unreadMessages = messages.filter(m => !m.read).length

    return {
      totalSales,
      totalOrders: orders.length,
      newOrders,
      pendingOrders,
      completedOrders,
      totalCustomers: customers.length,
      totalProducts: products.length,
      unreadMessages,
      totalMessages: messages.length
    }
  }

  // Reset Data
  resetToDefaults(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem('admin_products')
    localStorage.removeItem('admin_orders')
    localStorage.removeItem('admin_customers')
    localStorage.removeItem('admin_messages')
    localStorage.removeItem('admin_settings')
    localStorage.removeItem('admin_visits')
  }

  // Visit Log
  getVisits(): Visit[] {
    return this.getItem<Visit[]>('admin_visits', [])
  }

  addVisit(visit: Omit<Visit, 'id' | 'createdAt'>): Visit {
    const visits = this.getVisits()
    const newVisit: Visit = {
      ...visit,
      id: visits.length > 0 ? Math.max(...visits.map(v => v.id)) + 1 : 1,
      createdAt: new Date().toISOString()
    }
    visits.unshift(newVisit)
    // Keep only last 1000 visits
    if (visits.length > 1000) {
      visits.pop()
    }
    this.setItem('admin_visits', visits)
    return newVisit
  }

  updateVisitDuration(sessionId: string, duration: number): void {
    const visits = this.getVisits()
    const index = visits.findIndex(v => v.sessionId === sessionId)
    if (index !== -1) {
      visits[index].duration = duration
      this.setItem('admin_visits', visits)
    }
  }

  clearVisits(): void {
    this.setItem('admin_visits', [])
  }

  getVisitsStats() {
    const visits = this.getVisits()
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const todayVisits = visits.filter(v => new Date(v.createdAt) >= today)
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayVisits = visits.filter(v => {
      const date = new Date(v.createdAt)
      return date >= yesterday && date < today
    })
    
    const last7Days = new Date(today)
    last7Days.setDate(last7Days.getDate() - 7)
    const weekVisits = visits.filter(v => new Date(v.createdAt) >= last7Days)
    
    const last30Days = new Date(today)
    last30Days.setDate(last30Days.getDate() - 30)
    const monthVisits = visits.filter(v => new Date(v.createdAt) >= last30Days)

    // إحصائيات الأجهزة
    const deviceStats = {
      desktop: visits.filter(v => v.device === 'desktop').length,
      mobile: visits.filter(v => v.device === 'mobile').length,
      tablet: visits.filter(v => v.device === 'tablet').length
    }

    // إحصائيات الصفحات
    const pageStats = visits.reduce((acc, v) => {
      acc[v.page] = (acc[v.page] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // إحصائيات المتصفحات
    const browserStats = visits.reduce((acc, v) => {
      acc[v.browser] = (acc[v.browser] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // الزيارات حسب الساعة (آخر 24 ساعة)
    const last24Hours = new Date()
    last24Hours.setHours(last24Hours.getHours() - 24)
    const hourlyVisits = Array(24).fill(0)
    visits.filter(v => new Date(v.createdAt) >= last24Hours).forEach(v => {
      const hour = new Date(v.createdAt).getHours()
      hourlyVisits[hour]++
    })

    // الزيارات حسب اليوم (آخر 7 أيام)
    const dailyVisits = Array(7).fill(0).map((_, i) => {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dayStart = new Date(date)
      dayStart.setHours(0, 0, 0, 0)
      const dayEnd = new Date(date)
      dayEnd.setHours(23, 59, 59, 999)
      return {
        date: dayStart.toLocaleDateString('ar-IQ', { weekday: 'short', month: 'short', day: 'numeric' }),
        count: visits.filter(v => {
          const vDate = new Date(v.createdAt)
          return vDate >= dayStart && vDate <= dayEnd
        }).length
      }
    }).reverse()

    // عدد الجلسات الفريدة
    const uniqueSessions = new Set(visits.map(v => v.sessionId)).size

    return {
      total: visits.length,
      today: todayVisits.length,
      yesterday: yesterdayVisits.length,
      thisWeek: weekVisits.length,
      thisMonth: monthVisits.length,
      uniqueSessions,
      deviceStats,
      pageStats,
      browserStats,
      hourlyVisits,
      dailyVisits,
      avgDuration: visits.length > 0 
        ? Math.round(visits.reduce((sum, v) => sum + v.duration, 0) / visits.length)
        : 0
    }
  }
}

export const adminStore = new AdminStore()
