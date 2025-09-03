import type { Category, Transaction, Budget } from '@/types';
import {
  Utensils,
  Car,
  Receipt,
  Ticket,
  ShoppingCart,
  HeartPulse,
  Package,
  Wifi,
  LucideIcon,
} from 'lucide-react';

export const categories: Category[] = [
  { id: 'cat-1', name: 'Food', icon: Utensils, color: 'hsl(var(--chart-1))' },
  { id: 'cat-2', name: 'Transport', icon: Car, color: 'hsl(var(--chart-2))' },
  { id: 'cat-3', name: 'Bills', icon: Receipt, color: 'hsl(var(--chart-3))' },
  { id: 'cat-4', name: 'Entertainment', icon: Ticket, color: 'hsl(var(--chart-4))' },
  { id: 'cat-5', name: 'Shopping', icon: ShoppingCart, color: 'hsl(var(--chart-5))' },
  { id: 'cat-6', name: 'Health', icon: HeartPulse, color: 'hsl(var(--chart-1))' },
  { id: 'cat-7', name: 'Other', icon: Package, color: 'hsl(var(--chart-2))' },
  { id: 'cat-8', name: 'Internet', icon: Wifi, color: 'hsl(var(--chart-3))' },
];

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
const threeDaysAgo = new Date(today);
threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

export const transactions: Transaction[] = [
  {
    id: 'txn-1',
    description: 'Morning Coffee',
    amount: 4.5,
    date: today.toISOString().split('T')[0],
    category: categories[0], // Food
  },
  {
    id: 'txn-2',
    description: 'Uber to work',
    amount: 15.75,
    date: today.toISOString().split('T')[0],
    category: categories[1], // Transport
  },
  {
    id: 'txn-3',
    description: 'Netflix Subscription',
    amount: 15.99,
    date: yesterday.toISOString().split('T')[0],
    category: categories[2], // Bills
    suggestion: {
        suggestedCategory: 'Entertainment',
        confidence: 0.85
    }
  },
  {
    id: 'txn-4',
    description: 'Movie Night',
    amount: 35.0,
    date: yesterday.toISOString().split('T')[0],
    category: categories[3], // Entertainment
  },
  {
    id: 'txn-5',
    description: 'Grocery Shopping at Whole Foods',
    amount: 85.2,
    date: twoDaysAgo.toISOString().split('T')[0],
    category: categories[0], // Food
  },
  {
    id: 'txn-6',
    description: 'New sneakers',
    amount: 120.0,
    date: twoDaysAgo.toISOString().split('T')[0],
    category: categories[4], // Shopping
  },
    {
    id: 'txn-7',
    description: 'Pharmacy',
    amount: 25.5,
    date: twoDaysAgo.toISOString().split('T')[0],
    category: categories[5], // Health
  },
  {
    id: 'txn-8',
    description: 'Internet Bill',
    amount: 90.0,
    date: threeDaysAgo.toISOString().split('T')[0],
    category: categories[7], // Internet
  },
];

export const budgets: Budget[] = [
    { id: 'bud-1', category: categories[0], amount: 500, spent: 250.75 },
    { id: 'bud-2', category: categories[1], amount: 150, spent: 75.20 },
    { id: 'bud-3', category: categories[4], amount: 400, spent: 380.50 },
    { id: 'bud-4', category: categories[3], amount: 100, spent: 110.00 },
    { id: 'bud-5', category: categories[7], amount: 75, spent: 90.00 },
];
