// Database API Service - للاتصال بـ API بدلاً من localStorage

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  badge?: string | null;
  rating: number;
  reviews: number;
  image?: string | null;
  createdAt: string;
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  total: number;
  status: string;
  notes?: string | null;
  items: OrderItem[];
  createdAt: string;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  ordersCount: number;
  totalSpent: number;
  createdAt: string;
}

export interface Message {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
  replied: boolean;
  createdAt: string;
}

export interface AgentRequest {
  id: number;
  email: string;
  region: string;
  fullName: string;
  phone: string;
  governorate?: string | null;
  district?: string | null;
  country?: string | null;
  companyName?: string | null;
  address: string;
  cvFileName?: string | null;
  notes?: string | null;
  status: string;
  read: boolean;
  createdAt: string;
}

export interface Visit {
  id: number;
  page: string;
  pageName: string;
  referrer: string;
  userAgent: string;
  device: string;
  browser: string;
  os: string;
  country: string;
  city: string;
  ip: string;
  sessionId: string;
  duration: number;
  createdAt: string;
}

export interface VisitsStats {
  totalVisits: number;
  uniqueSessions: number;
  todayVisits: number;
  avgDuration: number;
  deviceStats: Record<string, number>;
  browserStats: Record<string, number>;
  pageStats: Record<string, number>;
  dailyStats: Record<string, number>;
}

export interface SiteSettings {
  id: number;
  siteName: string;
  siteDescription: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  facebook: string;
  instagram: string;
  twitter: string;
  telegram: string;
}

// Base URL for API
const API_BASE = '/api';

// ======= Products API =======
export const ProductsAPI = {
  getAll: async (): Promise<Product[]> => {
    const res = await fetch(`${API_BASE}/products`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  getById: async (id: number): Promise<Product> => {
    const res = await fetch(`${API_BASE}/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product');
    return res.json();
  },

  create: async (product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> => {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error('Failed to create product');
    return res.json();
  },

  update: async (id: number, product: Partial<Product>): Promise<Product> => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error('Failed to update product');
    return res.json();
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/products/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete product');
  },
};

// ======= Orders API =======
export const OrdersAPI = {
  getAll: async (): Promise<Order[]> => {
    const res = await fetch(`${API_BASE}/orders`);
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  },

  getById: async (id: string): Promise<Order> => {
    const res = await fetch(`${API_BASE}/orders/${id}`);
    if (!res.ok) throw new Error('Failed to fetch order');
    return res.json();
  },

  create: async (order: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    total: number;
    items: { productId: number; productName: string; quantity: number; price: number }[];
    notes?: string;
  }): Promise<Order> => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    if (!res.ok) throw new Error('Failed to create order');
    return res.json();
  },

  update: async (id: string, data: { status?: string; notes?: string }): Promise<Order> => {
    const res = await fetch(`${API_BASE}/orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update order');
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/orders/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete order');
  },
};

// ======= Customers API =======
export const CustomersAPI = {
  getAll: async (): Promise<Customer[]> => {
    const res = await fetch(`${API_BASE}/customers`);
    if (!res.ok) throw new Error('Failed to fetch customers');
    return res.json();
  },

  getById: async (id: number): Promise<Customer> => {
    const res = await fetch(`${API_BASE}/customers/${id}`);
    if (!res.ok) throw new Error('Failed to fetch customer');
    return res.json();
  },

  create: async (customer: { name: string; email: string; phone: string }): Promise<Customer> => {
    const res = await fetch(`${API_BASE}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer),
    });
    if (!res.ok) throw new Error('Failed to create customer');
    return res.json();
  },

  update: async (id: number, customer: Partial<Customer>): Promise<Customer> => {
    const res = await fetch(`${API_BASE}/customers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer),
    });
    if (!res.ok) throw new Error('Failed to update customer');
    return res.json();
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/customers/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete customer');
  },
};

// ======= Messages API =======
export const MessagesAPI = {
  getAll: async (): Promise<Message[]> => {
    const res = await fetch(`${API_BASE}/messages`);
    if (!res.ok) throw new Error('Failed to fetch messages');
    return res.json();
  },

  getById: async (id: number): Promise<Message> => {
    const res = await fetch(`${API_BASE}/messages/${id}`);
    if (!res.ok) throw new Error('Failed to fetch message');
    return res.json();
  },

  create: async (message: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Promise<Message> => {
    const res = await fetch(`${API_BASE}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });
    if (!res.ok) throw new Error('Failed to create message');
    return res.json();
  },

  markAsRead: async (id: number): Promise<Message> => {
    const res = await fetch(`${API_BASE}/messages/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ read: true }),
    });
    if (!res.ok) throw new Error('Failed to update message');
    return res.json();
  },

  markAsReplied: async (id: number): Promise<Message> => {
    const res = await fetch(`${API_BASE}/messages/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ replied: true }),
    });
    if (!res.ok) throw new Error('Failed to update message');
    return res.json();
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/messages/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete message');
  },
};

// ======= Agent Requests API =======
export const AgentRequestsAPI = {
  getAll: async (): Promise<AgentRequest[]> => {
    const res = await fetch(`${API_BASE}/agent-requests`);
    if (!res.ok) throw new Error('Failed to fetch agent requests');
    return res.json();
  },

  getById: async (id: number): Promise<AgentRequest> => {
    const res = await fetch(`${API_BASE}/agent-requests/${id}`);
    if (!res.ok) throw new Error('Failed to fetch agent request');
    return res.json();
  },

  create: async (request: {
    email: string;
    region: string;
    fullName: string;
    phone: string;
    governorate?: string;
    district?: string;
    country?: string;
    companyName?: string;
    address: string;
    cvFileName?: string;
    notes?: string;
  }): Promise<AgentRequest> => {
    const res = await fetch(`${API_BASE}/agent-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!res.ok) throw new Error('Failed to create agent request');
    return res.json();
  },

  updateStatus: async (id: number, status: string): Promise<AgentRequest> => {
    const res = await fetch(`${API_BASE}/agent-requests/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Failed to update agent request');
    return res.json();
  },

  markAsRead: async (id: number): Promise<AgentRequest> => {
    const res = await fetch(`${API_BASE}/agent-requests/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ read: true }),
    });
    if (!res.ok) throw new Error('Failed to update agent request');
    return res.json();
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/agent-requests/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete agent request');
  },
};

// ======= Visits API =======
export const VisitsAPI = {
  getAll: async (): Promise<Visit[]> => {
    const res = await fetch(`${API_BASE}/visits`);
    if (!res.ok) throw new Error('Failed to fetch visits');
    return res.json();
  },

  getWithStats: async (): Promise<{ visits: Visit[]; stats: VisitsStats }> => {
    const res = await fetch(`${API_BASE}/visits?stats=true`);
    if (!res.ok) throw new Error('Failed to fetch visits');
    return res.json();
  },

  create: async (visit: {
    page: string;
    pageName: string;
    referrer?: string;
    userAgent?: string;
    device?: string;
    browser?: string;
    os?: string;
    country?: string;
    city?: string;
    ip?: string;
    sessionId: string;
    duration?: number;
  }): Promise<Visit> => {
    const res = await fetch(`${API_BASE}/visits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(visit),
    });
    if (!res.ok) throw new Error('Failed to create visit');
    return res.json();
  },

  updateDuration: async (id: number, duration: number): Promise<Visit> => {
    const res = await fetch(`${API_BASE}/visits/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ duration }),
    });
    if (!res.ok) throw new Error('Failed to update visit');
    return res.json();
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/visits/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete visit');
  },
};

// ======= Settings API =======
export const SettingsAPI = {
  get: async (): Promise<SiteSettings> => {
    const res = await fetch(`${API_BASE}/settings`);
    if (!res.ok) throw new Error('Failed to fetch settings');
    return res.json();
  },

  update: async (settings: Partial<SiteSettings>): Promise<SiteSettings> => {
    const res = await fetch(`${API_BASE}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error('Failed to update settings');
    return res.json();
  },
};

// Export all APIs
export const dbAPI = {
  products: ProductsAPI,
  orders: OrdersAPI,
  customers: CustomersAPI,
  messages: MessagesAPI,
  agentRequests: AgentRequestsAPI,
  visits: VisitsAPI,
  settings: SettingsAPI,
};

export default dbAPI;
