import type { UserRole, UserStatus, TransactionStatus, ServiceType, PaymentMethod, TicketStatus } from "@shared/schema";

export interface VTUUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  walletBalance: number;
  createdAt: string;
  lastLogin: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  service: ServiceType;
  amount: number;
  status: TransactionStatus;
  date: string;
  details: string;
}

export interface WalletFunding {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: PaymentMethod;
  status: "approved" | "pending" | "rejected";
  date: string;
}

export interface ServicePrice {
  id: string;
  service: ServiceType;
  plan: string;
  apiPrice: number;
  normalPrice: number;
  resellerPrice: number;
  apiUserPrice: number;
}

export interface Ticket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  message: string;
  status: TicketStatus;
  priority: "low" | "medium" | "high";
  createdAt: string;
  lastUpdated: string;
}

//todo: remove mock functionality
export const mockUsers: VTUUser[] = [
  { id: "1", name: "John Doe", email: "john@example.com", phone: "08012345678", role: "normal", status: "active", walletBalance: 5000, createdAt: "2024-01-15", lastLogin: "2025-09-30" },
  { id: "2", name: "Sarah Smith", email: "sarah@example.com", phone: "08087654321", role: "reseller", status: "active", walletBalance: 25000, createdAt: "2024-02-20", lastLogin: "2025-09-29" },
  { id: "3", name: "Mike Johnson", email: "mike@example.com", phone: "08034567890", role: "api", status: "active", walletBalance: 150000, createdAt: "2024-03-10", lastLogin: "2025-09-30" },
  { id: "4", name: "Emily Brown", email: "emily@example.com", phone: "08023456789", role: "normal", status: "suspended", walletBalance: 1200, createdAt: "2024-05-05", lastLogin: "2025-09-15" },
];

//todo: remove mock functionality
export const mockTransactions: Transaction[] = [
  { id: "TXN001", userId: "1", userName: "John Doe", service: "airtime", amount: 500, status: "success", date: "2025-09-30 14:30", details: "MTN 500 Airtime" },
  { id: "TXN002", userId: "2", userName: "Sarah Smith", service: "data", amount: 1500, status: "success", date: "2025-09-30 13:45", details: "MTN 2GB Data" },
  { id: "TXN003", userId: "3", userName: "Mike Johnson", service: "tv", amount: 5000, status: "pending", date: "2025-09-30 12:20", details: "DSTV Compact" },
  { id: "TXN004", userId: "1", userName: "John Doe", service: "electricity", amount: 3000, status: "failed", date: "2025-09-30 11:15", details: "IKEDC Token" },
];

//todo: remove mock functionality
export const mockFundings: WalletFunding[] = [
  { id: "FND001", userId: "1", userName: "John Doe", amount: 10000, method: "paystack", status: "approved", date: "2025-09-29 16:45" },
  { id: "FND002", userId: "2", userName: "Sarah Smith", amount: 50000, method: "flutterwave", status: "approved", date: "2025-09-29 14:30" },
  { id: "FND003", userId: "3", userName: "Mike Johnson", amount: 200000, method: "monnify", status: "pending", date: "2025-09-30 10:20" },
];

//todo: remove mock functionality
export const mockServicePrices: ServicePrice[] = [
  { id: "1", service: "airtime", plan: "MTN 100", apiPrice: 98, normalPrice: 100, resellerPrice: 99, apiUserPrice: 98.5 },
  { id: "2", service: "data", plan: "MTN 1GB", apiPrice: 250, normalPrice: 280, resellerPrice: 260, apiUserPrice: 255 },
  { id: "3", service: "tv", plan: "DSTV Compact", apiPrice: 9000, normalPrice: 9500, resellerPrice: 9200, apiUserPrice: 9100 },
  { id: "4", service: "electricity", plan: "IKEDC Token", apiPrice: 98, normalPrice: 100, resellerPrice: 99, apiUserPrice: 98.5 },
];

//todo: remove mock functionality
export const mockTickets: Ticket[] = [
  { id: "TCK001", userId: "1", userName: "John Doe", subject: "Failed Transaction", message: "My electricity payment failed but money was deducted", status: "open", priority: "high", createdAt: "2025-09-30 11:20", lastUpdated: "2025-09-30 11:20" },
  { id: "TCK002", userId: "2", userName: "Sarah Smith", subject: "API Access Request", message: "I need API documentation for integration", status: "in_progress", priority: "medium", createdAt: "2025-09-29 15:30", lastUpdated: "2025-09-30 09:00" },
];
