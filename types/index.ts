// Invoice Types
export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: InvoiceStatus;
  dueDate: string;
  createdAt: string;
  paidAt?: string;
  notes?: string;
  paymentMethod?: PaymentMethod;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

// Client Types
export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  address?: string;
  city?: string;
  country?: string;
  notes?: string;
  createdAt: string;
  totalRevenue: number;
  invoiceCount: number;
}

// Payment Types
export interface Payment {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  paidAt: string;
  notes?: string;
}

export type PaymentMethod = 'stripe' | 'paypal' | 'bank_transfer' | 'cash' | 'other';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

// Analytics Types
export interface AnalyticsData {
  totalRevenue: number;
  totalInvoices: number;
  totalClients: number;
  pendingAmount: number;
  paidAmount: number;
  overdueAmount: number;
  revenueByMonth: MonthlyRevenue[];
  invoicesByStatus: StatusCount[];
  topClients: TopClient[];
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  invoiceCount: number;
}

export interface StatusCount {
  status: InvoiceStatus;
  count: number;
  amount: number;
}

export interface TopClient {
  clientId: string;
  clientName: string;
  totalRevenue: number;
  invoiceCount: number;
}

// Settings Types
export interface UserSettings {
  businessName: string;
  businessEmail: string;
  businessPhone?: string;
  businessAddress?: string;
  currency: string;
  taxRate: number;
  invoicePrefix: string;
  paymentTerms: number;
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
}

// Navigation Types
export type RootTabParamList = {
  index: undefined;
  invoices: undefined;
  clients: undefined;
  payments: undefined;
  settings: undefined;
};

// Form Types
export interface InvoiceFormData {
  clientId: string;
  items: InvoiceItem[];
  dueDate: string;
  notes?: string;
  tax: number;
}

export interface ClientFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  address?: string;
  city?: string;
  country?: string;
  notes?: string;
}

// Filter Types
export interface InvoiceFilters {
  status?: InvoiceStatus;
  clientId?: string;
  dateFrom?: string;
  dateTo?: string;
  searchQuery?: string;
}

export interface PaymentFilters {
  method?: PaymentMethod;
  status?: PaymentStatus;
  clientId?: string;
  dateFrom?: string;
  dateTo?: string;
}
