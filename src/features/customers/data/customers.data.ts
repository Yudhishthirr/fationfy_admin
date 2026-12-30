
import type {
  Customer,
  CustomerStats,
} from "../types/customer.types";

export const customers: Customer[] = [
  {
    id: "CUS-001",
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 98765 43210",
    totalOrders: 12,
    totalSpent: 24999,
    status: "active",
    joinedAt: "2026-12-12",
  },
  {
    id: "CUS-002",
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "+91 98765 12345",
    totalOrders: 8,
    totalSpent: 18450,
    status: "active",
    joinedAt: "2026-12-10",
  },
  {
    id: "CUS-003",
    name: "Rahul Mehta",
    email: "rahul@gmail.com",
    phone: "+91 99887 66554",
    totalOrders: 3,
    totalSpent: 5999,
    status: "inactive",
    joinedAt: "2026-11-28",
  },
  {
    id: "CUS-004",
    name: "Sneha Gupta",
    email: "sneha@gmail.com",
    phone: "+91 98765 99887",
    totalOrders: 15,
    totalSpent: 32500,
    status: "active",
    joinedAt: "2026-11-20",
  },
  {
    id: "CUS-005",
    name: "Aditya Singh",
    email: "aditya@gmail.com",
    phone: "+91 91234 56789",
    totalOrders: 0,
    totalSpent: 0,
    status: "blocked",
    joinedAt: "2026-11-15",
  },
  {
    id: "CUS-006",
    name: "Ananya Kapoor",
    email: "ananya@gmail.com",
    phone: "+91 98765 77665",
    totalOrders: 6,
    totalSpent: 12499,
    status: "active",
    joinedAt: "2026-10-30",
  },
];

export const customerStats: CustomerStats = {
  totalCustomers: 1248,
  activeCustomers: 986,
  newCustomers: 86,
  totalRevenue: 845600,
};
