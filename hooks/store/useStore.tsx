import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  Invoice,
  Client,
  Payment,
  InvoiceItem,
  InvoiceStatus,
  PaymentMethod,
  UserSettings,
  AnalyticsData,
} from '@/types';

// Sample data generators
const generateSampleClients = (): Client[] => [
  {
    id: '1',
    name: 'Acme Corporation',
    email: 'contact@acme.com',
    phone: '+1 555-0101',
    company: 'Acme Corp',
    address: '123 Business Ave',
    city: 'New York',
    country: 'USA',
    createdAt: '2024-01-15',
    totalRevenue: 15000,
    invoiceCount: 5,
  },
  {
    id: '2',
    name: 'TechStart Inc',
    email: 'hello@techstart.io',
    phone: '+1 555-0202',
    company: 'TechStart',
    address: '456 Innovation Blvd',
    city: 'San Francisco',
    country: 'USA',
    createdAt: '2024-02-20',
    totalRevenue: 8500,
    invoiceCount: 3,
  },
  {
    id: '3',
    name: 'Global Design Studio',
    email: 'info@globaldesign.com',
    phone: '+44 20 7123 4567',
    company: 'Global Design',
    address: '789 Creative St',
    city: 'London',
    country: 'UK',
    createdAt: '2024-03-10',
    totalRevenue: 12000,
    invoiceCount: 4,
  },
  {
    id: '4',
    name: 'Startup Labs',
    email: 'team@startuplabs.co',
    phone: '+1 555-0303',
    company: 'Startup Labs LLC',
    address: '321 Launch Way',
    city: 'Austin',
    country: 'USA',
    createdAt: '2024-04-05',
    totalRevenue: 6500,
    invoiceCount: 2,
  },
];

const generateSampleInvoices = (): Invoice[] => [
  {
    id: '1',
    invoiceNumber: 'INV-001',
    clientId: '1',
    clientName: 'Acme Corporation',
    items: [
      { id: '1', description: 'Web Development Services', quantity: 40, rate: 150, amount: 6000 },
      { id: '2', description: 'UI/UX Design', quantity: 20, rate: 125, amount: 2500 },
    ],
    subtotal: 8500,
    tax: 850,
    total: 9350,
    status: 'paid',
    dueDate: '2024-02-15',
    createdAt: '2024-01-15',
    paidAt: '2024-02-10',
    paymentMethod: 'stripe',
  },
  {
    id: '2',
    invoiceNumber: 'INV-002',
    clientId: '2',
    clientName: 'TechStart Inc',
    items: [
      { id: '1', description: 'Mobile App Development', quantity: 60, rate: 175, amount: 10500 },
    ],
    subtotal: 10500,
    tax: 1050,
    total: 11550,
    status: 'sent',
    dueDate: '2024-03-20',
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    invoiceNumber: 'INV-003',
    clientId: '3',
    clientName: 'Global Design Studio',
    items: [
      { id: '1', description: 'Brand Identity Design', quantity: 1, rate: 5000, amount: 5000 },
      { id: '2', description: 'Logo Variations', quantity: 5, rate: 500, amount: 2500 },
    ],
    subtotal: 7500,
    tax: 750,
    total: 8250,
    status: 'overdue',
    dueDate: '2024-02-28',
    createdAt: '2024-01-28',
  },
  {
    id: '4',
    invoiceNumber: 'INV-004',
    clientId: '1',
    clientName: 'Acme Corporation',
    items: [
      { id: '1', description: 'Maintenance & Support', quantity: 10, rate: 100, amount: 1000 },
    ],
    subtotal: 1000,
    tax: 100,
    total: 1100,
    status: 'draft',
    dueDate: '2024-04-15',
    createdAt: '2024-03-15',
  },
  {
    id: '5',
    invoiceNumber: 'INV-005',
    clientId: '4',
    clientName: 'Startup Labs',
    items: [
      { id: '1', description: 'Consulting Services', quantity: 8, rate: 200, amount: 1600 },
      { id: '2', description: 'Technical Documentation', quantity: 1, rate: 800, amount: 800 },
    ],
    subtotal: 2400,
    tax: 240,
    total: 2640,
    status: 'paid',
    dueDate: '2024-03-30',
    createdAt: '2024-03-01',
    paidAt: '2024-03-25',
    paymentMethod: 'paypal',
  },
];

const generateSamplePayments = (): Payment[] => [
  {
    id: '1',
    invoiceId: '1',
    invoiceNumber: 'INV-001',
    clientId: '1',
    clientName: 'Acme Corporation',
    amount: 9350,
    method: 'stripe',
    status: 'completed',
    transactionId: 'ch_1abc123',
    paidAt: '2024-02-10',
  },
  {
    id: '2',
    invoiceId: '5',
    invoiceNumber: 'INV-005',
    clientId: '4',
    clientName: 'Startup Labs',
    amount: 2640,
    method: 'paypal',
    status: 'completed',
    transactionId: 'PAY-xyz789',
    paidAt: '2024-03-25',
  },
];

interface StoreContextType {
  // Data
  invoices: Invoice[];
  clients: Client[];
  payments: Payment[];
  settings: UserSettings;
  
  // Invoice actions
  addInvoice: (invoice: Omit<Invoice, 'id' | 'invoiceNumber' | 'createdAt'>) => Invoice;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  markInvoiceAsPaid: (id: string, paymentMethod: PaymentMethod) => void;
  
  // Client actions
  addClient: (client: Omit<Client, 'id' | 'createdAt' | 'totalRevenue' | 'invoiceCount'>) => Client;
  updateClient: (id: string, updates: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  
  // Payment actions
  addPayment: (payment: Omit<Payment, 'id'>) => Payment;
  
  // Settings actions
  updateSettings: (updates: Partial<UserSettings>) => void;
  
  // Analytics
  getAnalytics: () => AnalyticsData;
  
  // Utility
  getNextInvoiceNumber: () => string;
  getClientById: (id: string) => Client | undefined;
  getInvoiceById: (id: string) => Invoice | undefined;
}

const defaultSettings: UserSettings = {
  businessName: 'My Freelance Business',
  businessEmail: 'hello@mybusiness.com',
  businessPhone: '+1 555-0000',
  businessAddress: '123 Main Street',
  currency: 'USD',
  taxRate: 10,
  invoicePrefix: 'INV',
  paymentTerms: 30,
  theme: 'system',
  notifications: true,
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [invoices, setInvoices] = useState<Invoice[]>(generateSampleInvoices);
  const [clients, setClients] = useState<Client[]>(generateSampleClients);
  const [payments, setPayments] = useState<Payment[]>(generateSamplePayments);
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);

  const getNextInvoiceNumber = useCallback(() => {
    const maxNum = invoices.reduce((max, inv) => {
      const num = parseInt(inv.invoiceNumber.replace(`${settings.invoicePrefix}-`, ''), 10);
      return num > max ? num : max;
    }, 0);
    return `${settings.invoicePrefix}-${String(maxNum + 1).padStart(3, '0')}`;
  }, [invoices, settings.invoicePrefix]);

  const addInvoice = useCallback((invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'createdAt'>) => {
    const newInvoice: Invoice = {
      ...invoiceData,
      id: uuidv4(),
      invoiceNumber: getNextInvoiceNumber(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setInvoices(prev => [...prev, newInvoice]);
    return newInvoice;
  }, [getNextInvoiceNumber]);

  const updateInvoice = useCallback((id: string, updates: Partial<Invoice>) => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, ...updates } : inv));
  }, []);

  const deleteInvoice = useCallback((id: string) => {
    setInvoices(prev => prev.filter(inv => inv.id !== id));
  }, []);

  const markInvoiceAsPaid = useCallback((id: string, paymentMethod: PaymentMethod) => {
    const invoice = invoices.find(inv => inv.id === id);
    if (!invoice) return;

    const paidAt = new Date().toISOString().split('T')[0];
    
    setInvoices(prev => prev.map(inv => 
      inv.id === id 
        ? { ...inv, status: 'paid' as InvoiceStatus, paidAt, paymentMethod }
        : inv
    ));

    const newPayment: Payment = {
      id: uuidv4(),
      invoiceId: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      clientId: invoice.clientId,
      clientName: invoice.clientName,
      amount: invoice.total,
      method: paymentMethod,
      status: 'completed',
      paidAt,
    };
    setPayments(prev => [...prev, newPayment]);

    setClients(prev => prev.map(client => 
      client.id === invoice.clientId
        ? { ...client, totalRevenue: client.totalRevenue + invoice.total }
        : client
    ));
  }, [invoices]);

  const addClient = useCallback((clientData: Omit<Client, 'id' | 'createdAt' | 'totalRevenue' | 'invoiceCount'>) => {
    const newClient: Client = {
      ...clientData,
      id: uuidv4(),
      createdAt: new Date().toISOString().split('T')[0],
      totalRevenue: 0,
      invoiceCount: 0,
    };
    setClients(prev => [...prev, newClient]);
    return newClient;
  }, []);

  const updateClient = useCallback((id: string, updates: Partial<Client>) => {
    setClients(prev => prev.map(client => client.id === id ? { ...client, ...updates } : client));
  }, []);

  const deleteClient = useCallback((id: string) => {
    setClients(prev => prev.filter(client => client.id !== id));
  }, []);

  const addPayment = useCallback((paymentData: Omit<Payment, 'id'>) => {
    const newPayment: Payment = {
      ...paymentData,
      id: uuidv4(),
    };
    setPayments(prev => [...prev, newPayment]);
    return newPayment;
  }, []);

  const updateSettings = useCallback((updates: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  const getAnalytics = useCallback((): AnalyticsData => {
    const paidInvoices = invoices.filter(inv => inv.status === 'paid');
    const pendingInvoices = invoices.filter(inv => inv.status === 'sent');
    const overdueInvoices = invoices.filter(inv => inv.status === 'overdue');

    const totalRevenue = paidInvoices.reduce((sum, inv) => sum + inv.total, 0);
    const pendingAmount = pendingInvoices.reduce((sum, inv) => sum + inv.total, 0);
    const overdueAmount = overdueInvoices.reduce((sum, inv) => sum + inv.total, 0);
    const paidAmount = totalRevenue;

    // Revenue by month (last 6 months)
    const revenueByMonth: { month: string; revenue: number; invoiceCount: number }[] = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthName = months[date.getMonth()];
      const year = date.getFullYear();
      const monthKey = `${year}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      const monthInvoices = paidInvoices.filter(inv => inv.paidAt?.startsWith(monthKey));
      revenueByMonth.push({
        month: monthName,
        revenue: monthInvoices.reduce((sum, inv) => sum + inv.total, 0),
        invoiceCount: monthInvoices.length,
      });
    }

    // Invoices by status
    const invoicesByStatus: { status: InvoiceStatus; count: number; amount: number }[] = [
      { status: 'draft', count: invoices.filter(i => i.status === 'draft').length, amount: invoices.filter(i => i.status === 'draft').reduce((s, i) => s + i.total, 0) },
      { status: 'sent', count: pendingInvoices.length, amount: pendingAmount },
      { status: 'paid', count: paidInvoices.length, amount: paidAmount },
      { status: 'overdue', count: overdueInvoices.length, amount: overdueAmount },
    ];

    // Top clients by revenue
    const topClients = clients
      .map(client => ({
        clientId: client.id,
        clientName: client.name,
        totalRevenue: client.totalRevenue,
        invoiceCount: client.invoiceCount,
      }))
      .sort((a, b) => b.totalRevenue - a.totalRevenue)
      .slice(0, 5);

    return {
      totalRevenue,
      totalInvoices: invoices.length,
      totalClients: clients.length,
      pendingAmount,
      paidAmount,
      overdueAmount,
      revenueByMonth,
      invoicesByStatus,
      topClients,
    };
  }, [invoices, clients]);

  const getClientById = useCallback((id: string) => {
    return clients.find(client => client.id === id);
  }, [clients]);

  const getInvoiceById = useCallback((id: string) => {
    return invoices.find(invoice => invoice.id === id);
  }, [invoices]);

  return (
    <StoreContext.Provider
      value={{
        invoices,
        clients,
        payments,
        settings,
        addInvoice,
        updateInvoice,
        deleteInvoice,
        markInvoiceAsPaid,
        addClient,
        updateClient,
        deleteClient,
        addPayment,
        updateSettings,
        getAnalytics,
        getNextInvoiceNumber,
        getClientById,
        getInvoiceById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = (): StoreContextType => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
