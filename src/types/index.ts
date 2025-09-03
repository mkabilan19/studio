import type { LucideIcon } from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: Category;
  suggestion?: {
    suggestedCategory: string;
    confidence: number;
  };
}

export interface Budget {
  id: string;
  category: Category;
  amount: number;
  spent: number;
}
