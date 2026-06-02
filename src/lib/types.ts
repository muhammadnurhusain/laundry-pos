export type MembershipTier = "Silver" | "Gold" | "Platinum";

export type OrderStatus =
  | "new"
  | "waiting_wash"
  | "washing"
  | "drying"
  | "ironing"
  | "packing"
  | "ready"
  | "delivery"
  | "completed";

export type ServiceType = "kiloan" | "satuan" | "express" | "karpet";

export type PaymentMethod = "cash" | "qris" | "transfer" | "ewallet";

export type ComplaintCategory =
  | "lost"
  | "swapped"
  | "damaged"
  | "late";

export type ComplaintStatus = "open" | "investigating" | "solved" | "closed";

export type CustomerSegment = "new" | "active" | "loyal" | "inactive";

export type EmployeeRole = "kasir" | "operator" | "kurir" | "owner";

export type DeliveryStatus =
  | "waiting_pickup"
  | "courier_enroute"
  | "received"
  | "delivering"
  | "done";

export interface Branch {
  id: string;
  name: string;
  address: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  totalTransactions: number;
  lifetimeValue: number;
  frequency: number;
  membership: MembershipTier;
  points: number;
  segment: CustomerSegment;
  joinDate: string;
  lastOrderDate: string;
  birthday?: string;
}

export interface OrderTimelineEvent {
  id: string;
  status: OrderStatus;
  label: string;
  timestamp: string;
  note?: string;
}

export interface Order {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  branchId: string;
  serviceType: ServiceType;
  status: OrderStatus;
  weight?: number;
  items?: string[];
  totalPrice: number;
  paymentMethod: PaymentMethod;
  paid: boolean;
  estimatedFinish: string;
  createdAt: string;
  notes?: string;
  photos?: { type: "item" | "scale"; url: string }[];
  timeline: OrderTimelineEvent[];
  express?: boolean;
}

export interface Complaint {
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  category: ComplaintCategory;
  status: ComplaintStatus;
  description: string;
  createdAt: string;
  activities: { id: string; action: string; by: string; at: string }[];
}

export interface Employee {
  id: string;
  name: string;
  role: EmployeeRole;
  branchId: string;
  ordersProcessed: number;
  productivity: number;
  hoursWorked: number;
  avatar?: string;
}

export interface Voucher {
  id: string;
  code: string;
  discount: number;
  expiresAt: string;
  active: boolean;
}

export interface FinancialRecord {
  id: string;
  type: "income" | "expense" | "salary" | "supplies";
  description: string;
  amount: number;
  date: string;
  category: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  type: "broadcast" | "promo" | "voucher" | "birthday" | "winback";
  status: "active" | "scheduled" | "completed";
  sent: number;
  opened: number;
  converted: number;
  scheduledAt?: string;
}

export interface AIInsight {
  id: string;
  type: "churn" | "busy_hour" | "completion" | "top_customer" | "inactive" | "popular_service" | "busy_day";
  title: string;
  description: string;
  value?: string;
  trend?: "up" | "down" | "neutral";
}

export interface DashboardKPI {
  todayRevenue: number;
  monthRevenue: number;
  todayOrders: number;
  completedToday: number;
  notPickedUp: number;
  activeCustomers: number;
  newCustomers: number;
  repeatRate: number;
}

export interface DeliveryRequest {
  id: string;
  orderId: string;
  customerName: string;
  type: "pickup" | "delivery";
  status: DeliveryStatus;
  address: string;
  scheduledAt: string;
}
