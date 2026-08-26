export type ClientStatus = 'Active' | 'Lead' | 'Inactive';

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: ClientStatus;
  avatar?: string;
  notes?: string;
  address?: string;
  website?: string;
  createdAt: string;
}

export type ProjectStatus = 'Planning' | 'In Progress' | 'Completed' | 'On Hold';

export interface Project {
  id: string;
  name: string;
  clientId: string;
  description: string;
  budget: number;
  startDate: string;
  deadline: string;
  status: ProjectStatus;
  progress: number; // 0 to 100
  createdAt: string;
}

export type TaskPriority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'Todo' | 'In Progress' | 'Done';

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId?: string;
  clientId?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  createdAt: string;
  completedAt?: string;
}

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  projectId?: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  items?: InvoiceItem[];
  notes?: string;
  paidAt?: string;
  createdAt: string;
}

export type CurrencyCode = 'USD' | 'EUR' | 'DZD';
export type ThemeMode = 'light' | 'dark';

export interface Settings {
  businessName: string;
  businessEmail: string;
  businessPhone: string;
  businessAddress: string;
  businessTaxId?: string;
  currency: CurrencyCode;
  theme: ThemeMode;
  emailNotifications: boolean;
  taskReminders: boolean;
  invoiceAlerts: boolean;
}

export interface Activity {
  id: string;
  type: 'client' | 'project' | 'task' | 'invoice' | 'system';
  action: 'created' | 'updated' | 'deleted' | 'status_changed' | 'paid' | 'completed';
  entityName: string;
  description: string;
  timestamp: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

export type NavigationTab = 
  | 'dashboard'
  | 'clients'
  | 'projects'
  | 'tasks'
  | 'invoices'
  | 'analytics'
  | 'settings';

